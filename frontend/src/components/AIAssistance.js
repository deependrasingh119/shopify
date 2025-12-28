import React, { useState } from 'react';
import { AgentMessageRenderer, RenderUserMessage } from './AIAgentUI'; // Import new components

function AIAssistance() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]); // Use an array for conversational history
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const userMessage = question;
    setMessages(prevMessages => [...prevMessages, { type: 'user', content: userMessage }]);
    setQuestion(''); // Clear input

    // Simulate API call to AI service and diverse agent responses
    setTimeout(() => {
      const simulatedResponses = [
        { type: 'text', content: `Processing your request: "${userMessage}"` },
        { type: 'step_execution', content: { tool: 'shopify_ql_processor', action: 'convert', query: userMessage } },
        { type: 'plan', content: ['Step 1: Fetch data', 'Step 2: Analyze trends', 'Step 3: Generate report'] },
        { type: 'final_answer', content: 'Based on your query, here is a preliminary insight: Product sales increased by 10% last month.' },
      ];

      // Simulate a sequence of messages
      let delay = 0;
      simulatedResponses.forEach((res, index) => {
        setTimeout(() => {
          setMessages(prevMessages => [...prevMessages, { type: 'agent', content: res }]);
          if (index === simulatedResponses.length - 1) {
            setLoading(false);
          }
        }, delay);
        delay += 1000; // Delay each message for a better simulation effect
      });

    }, 1000); // Initial delay before agent starts responding
  };

  return (
    <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginTop: '2rem' }}>
      <h3>AI Assistance</h3>
      <div style={{ maxHeight: '400px', overflowY: 'auto', border: '1px solid #e0e0e0', borderRadius: '4px', padding: '10px', marginBottom: '1rem' }}>
        {messages.map((msg, index) => (
          msg.type === 'user' ? (
            <RenderUserMessage key={index} message={msg.content} />
          ) : (
            <AgentMessageRenderer key={index} message={msg.content} />
          )
        ))}
      </div>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="question" style={{ display: 'block', marginBottom: '0.5rem' }}>Ask a question:</label>
          <textarea
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Enter your question about Shopify..."
            required
            style={{ width: '100%', padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px', minHeight: '80px' }}
          />
        </div>
        <button type="submit" disabled={loading || !question.trim()} style={{ padding: '0.75rem 1.5rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: loading ? 'not-allowed' : 'pointer' }}>
          {loading ? 'Thinking...' : 'Ask AI'}
        </button>
      </form>
    </div>
  );
}

export default AIAssistance;