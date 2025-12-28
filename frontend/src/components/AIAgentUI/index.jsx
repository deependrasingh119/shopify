import React from 'react';

// Renders a user's message with a distinct style
export const RenderUserMessage = ({ message }) => (
  <div style={{ textAlign: 'right', margin: '10px 0' }}>
    <span style={{ backgroundColor: '#007bff', color: 'white', padding: '10px', borderRadius: '10px' }}>
      {message}
    </span>
  </div>
);

// Renders different types of messages from the AI agent
export const AgentMessageRenderer = ({ message }) => {
  if (!message) return null;

  switch (message.type) {
    case 'text':
      return <p>{message.content}</p>;
    case 'step_execution':
      return (
        <div style={{ fontStyle: 'italic', color: '#555', border: '1px solid #ddd', padding: '5px', borderRadius: '5px' }}>
          Executing: {message.content.tool} - {message.content.action}
        </div>
      );
    case 'plan':
      return (
        <div>
          <strong>Plan:</strong>
          <ul style={{ paddingLeft: '20px' }}>
            {message.content.map((step, index) => <li key={index}>{step}</li>)}
          </ul>
        </div>
      );
    case 'final_answer':
      return (
        <div style={{ fontWeight: 'bold', color: '#28a745' }}>
          {message.content}
        </div>
      );
    default:
      return <p>Unsupported message format.</p>;
  }
};