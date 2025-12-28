import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProductPage from './ProductPage';

describe('ProductPage', () => {
  test('renders Product Page heading', () => {
    render(<ProductPage />);
    expect(screen.getByText(/Product Page/i)).toBeInTheDocument();
  });

  test('renders Product Ratings section with heading', () => {
    render(<ProductPage />);
    expect(screen.getByRole('heading', { name: /Product Ratings/i })).toBeInTheDocument();
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText(/Product A/i)).toBeInTheDocument();
    expect(screen.getByText(/Electronics/i)).toBeInTheDocument();
    expect(screen.getByText(/Active/i)).toBeInTheDocument();
    expect(screen.getByText(/4.5 ★/i)).toBeInTheDocument();
  });

  test('renders Product Management section with heading and buttons', () => {
    render(<ProductPage />);
    expect(screen.getByRole('heading', { name: /Product Management/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Add\/Product/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Category/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Inventory/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Settings/i })).toBeInTheDocument();
  });

  test('renders correct number of product rows in the table', () => {
    render(<ProductPage />);
    // The table has a header row and 3 product rows
    const tableRows = screen.getAllByRole('row');
    expect(tableRows).toHaveLength(4); // 1 header row + 3 data rows
  });

  test('product status displays correctly', () => {
    render(<ProductPage />);
    expect(screen.getByText(/Active/i)).toHaveClass('status-active');
    expect(screen.getByText(/Inactive/i)).toHaveClass('status-inactive');
  });
});