import React from 'react';

export interface ThinkProps {
  title?: string;
  children: React.ReactNode;
}

export const Think: React.FC<ThinkProps> = ({ title = '💭 AI思考过程', children }) => (
  <div style={{
    border: '2px solid #4A90E2',
    borderRadius: '12px',
    margin: '16px 0',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.15)',
    backgroundColor: '#ffffff'
  }}>
    <div style={{
      background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
      color: 'white',
      padding: '12px 16px',
      fontWeight: 'bold',
      fontSize: '1.1em',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    }}>
      <span style={{ fontSize: '1.2em' }}>🧠</span>
      {title}
    </div>
    <div style={{ 
      padding: '20px',
      backgroundColor: '#f8fbff',
      fontStyle: 'italic',
      lineHeight: '1.6',
      color: '#2c3e50'
    }}>
      {children}
    </div>
  </div>
);

