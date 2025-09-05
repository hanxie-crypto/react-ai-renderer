import React from 'react';

export interface FunQDebugProps {
  type: string;
  staging?: string;
  children?: React.ReactNode;
}

export const FunQDebug: React.FC<FunQDebugProps> = ({ type, staging, children }) => {
  return (
    <div style={{
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      margin: '16px 0',
      overflow: 'hidden',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    }}>
      <div style={{
        backgroundColor: '#f5f5f5',
        padding: '12px 16px',
        borderBottom: '1px solid #e0e0e0',
        fontWeight: 'bold',
        fontSize: '1.1em'
      }}>
        {type}{staging ? ` - ${staging}` : ''}
      </div>
      {children && (
        <div style={{ padding: '16px' }}>
          {children}
        </div>
      )}
    </div>
  );
};