import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import ReportCreator from './ReportCreator';
import { BrowserRouter as Router } from 'react-router-dom';
import { AppProvider } from '@shopify/polaris';
import en from '@shopify/polaris/locales/en.json';

// Mock the fetch API
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({ message: 'Report created successfully' }),
  })
);

describe('ReportCreator', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  it('renders the form fields correctly', () => {
    render(
      <AppProvider i18n={en}>
        <Router>
          <ReportCreator />
        </Router>
      </AppProvider>
    );

    expect(screen.getByLabelText(/Report Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Report Type/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Schedule/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Recipients/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Create Report/i })).toBeInTheDocument();
  });

  it('allows entering values into the fields', () => {
    render(
      <AppProvider i18n={en}>
        <Router>
          <ReportCreator />
        </Router>
      </AppProvider>
    );

    fireEvent.change(screen.getByLabelText(/Report Name/i), { target: { value: 'My New Report' } });
    fireEvent.change(screen.getByLabelText(/Recipients/i), { target: { value: 'a@example.com' } });

    expect(screen.getByLabelText(/Report Name/i)).toHaveValue('My New Report');
    expect(screen.getByLabelText(/Recipients/i)).toHaveValue('a@example.com');
  });

  it('submits the form with correct data', async () => {
    render(
      <AppProvider i18n={en}>
        <Router>
          <ReportCreator />
        </Router>
      </AppProvider>
    );

    fireEvent.change(screen.getByLabelText(/Report Name/i), { target: { value: 'Monthly Sales' } });
    fireEvent.change(screen.getByLabelText(/Report Type/i), { target: { value: 'Sales' } });
    fireEvent.change(screen.getByLabelText(/Schedule/i), { target: { value: 'Monthly' } });
    fireEvent.change(screen.getByLabelText(/Recipients/i), { target: { value: 'sales@example.com' } });

    fireEvent.click(screen.getByRole('button', { name: /Create Report/i }));

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledTimes(1);
      expect(fetch).toHaveBeenCalledWith('/api/v1/better_reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          report: {
            name: 'Monthly Sales',
            report_type: 'Sales',
            schedule: 'Monthly',
            recipients: 'sales@example.com',
          },
        }),
      });
    });
  });

  it('shows an error alert on failed submission', async () => {
    global.fetch.mockImplementationOnce(() =>
      Promise.resolve({
        ok: false,
        json: () => Promise.resolve({ error: 'Validation failed' }),
      })
    );

    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});

    render(
      <AppProvider i18n={en}>
        <Router>
          <ReportCreator />
        </Router>
      </AppProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Create Report/i }));

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith(expect.stringContaining('Validation failed'));
    });

    alertSpy.mockRestore();
  });
});
