import React from 'react';
import '../styles/AIPage.css'; // Import the CSS file

function AIPage() {
  return (
    <div className="ai-page-container">
      <h1>AI Page</h1>

      {/* AI Insight Section */}
      <section className="ai-section">
        <h2>AI Insight</h2>
        <div className="ai-cards-container">
          <div className="ai-card">
            <h3>AI Assistant</h3>
            <p>Get intelligent assistance.</p>
          </div>
          <div className="ai-card">
            <h3>Predictive</h3>
            <p>Forecast future trends.</p>
          </div>
          <div className="ai-card">
            <h3>Anomaly</h3>
            <p>Detect unusual patterns.</p>
          </div>
        </div>
      </section>

      {/* AI Tools Section */}
      <section className="ai-section">
        <h2>AI Tools</h2>
        <div className="ai-cards-container">
          <div className="ai-card">
            <h3>Data Analysis</h3>
            <p>Analyze and visualize data.</p>
          </div>
          <div className="ai-card">
            <h3>Chatbot</h3>
            <p>Automate customer interactions.</p>
          </div>
          <div className="ai-card">
            <h3>Forecasting Model Training</h3>
            <p>Train models for future predictions.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AIPage;