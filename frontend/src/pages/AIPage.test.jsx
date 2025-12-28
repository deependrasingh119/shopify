import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import AIPage from './AIPage';

describe('AIPage', () => {
  test('renders AI Page heading', () => {
    render(<AIPage />);
    expect(screen.getByText(/AI Page/i)).toBeInTheDocument();
  });

  test('renders AI Insight section with sub-sections', () => {
    render(<AIPage />);
    expect(screen.getByRole('heading', { name: /AI Insight/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /AI Assistant/i })).toBeInTheDocument();
    expect(screen.getByText(/Get intelligent assistance./i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Predictive/i })).toBeInTheDocument();
    expect(screen.getByText(/Forecast future trends./i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Anomaly/i })).toBeInTheDocument();
    expect(screen.getByText(/Detect unusual patterns./i)).toBeInTheDocument();
  });

  test('renders AI Tools section with sub-sections', () => {
    render(<AIPage />);
    expect(screen.getByRole('heading', { name: /AI Tools/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Data Analysis/i })).toBeInTheDocument();
    expect(screen.getByText(/Analyze and visualize data./i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Chatbot/i })).toBeInTheDocument();
    expect(screen.getByText(/Automate customer interactions./i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Forecasting Model Training/i })).toBeInTheDocument();
    expect(screen.getByText(/Train models for future predictions./i)).toBeInTheDocument();
  });

  test('renders the correct number of AI Insight cards', () => {
    render(<AIPage />);
    const aiInsightCards = screen.getAllByText(/AI Assistant|Predictive|Anomaly/i).filter(
      (element) => element.tagName === 'H3' // Ensure we only count the H3 elements for the cards
    );
    expect(aiInsightCards).toHaveLength(3);
  });

  test('renders the correct number of AI Tools cards', () => {
    render(<AIPage />);
    const aiToolsCards = screen.getAllByText(/Data Analysis|Chatbot|Forecasting Model Training/i).filter(
      (element) => element.tagName === 'H3' // Ensure we only count the H3 elements for the cards
    );
    expect(aiToolsCards).toHaveLength(3);
  });
});