import React from 'react';

export const Table: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <table style={{
    width: '100%',
    borderCollapse: 'collapse',
    marginBottom: '20px'
  }}>
    {children}
  </table>
);

export const TableHeader: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <thead>
    <tr style={{ backgroundColor: '#f8f9fa' }}>
      {children}
    </tr>
  </thead>
);

export const TableRow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <tr>{children}</tr>
);

interface TableCellProps {
  children: React.ReactNode;
  header?: boolean;
  [key: string]: any;
}

export const TableCell: React.FC<TableCellProps> = ({ children, header = false, ...props }) => (
  header ? 
    <th 
      style={{
        padding: '12px',
        textAlign: 'left',
        borderBottom: '1px solid #ddd',
        fontWeight: 'bold'
      }} 
      {...props}
    >
      {children}
    </th> :
    <td 
      style={{
        padding: '12px',
        borderBottom: '1px solid #eee'
      }} 
      {...props}
    >
      {children}
    </td>
);