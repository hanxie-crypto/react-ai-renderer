import React from 'react';

interface BaseProps {
  [key: string]: any;
}

interface InputProps extends BaseProps {
  label?: string;
  placeholder?: string;
  type?: string;
}

export const Input: React.FC<InputProps> = ({ label, placeholder, type = 'text', ...props }) => (
  <div style={{ marginBottom: '15px' }}>
    {label && <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>{label}</label>}
    <input 
      type={type}
      placeholder={placeholder}
      style={{
        width: '100%',
        padding: '8px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        boxSizing: 'border-box'
      }}
      {...props}
    />
  </div>
);

interface TextareaProps extends BaseProps {
  label?: string;
  placeholder?: string;
}

export const Textarea: React.FC<TextareaProps> = ({ label, placeholder, ...props }) => (
  <div style={{ marginBottom: '15px' }}>
    {label && <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>{label}</label>}
    <textarea
      placeholder={placeholder}
      style={{
        width: '100%',
        padding: '8px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        boxSizing: 'border-box',
        minHeight: '80px',
        fontFamily: 'inherit'
      }}
      {...props}
    />
  </div>
);

interface ButtonProps extends BaseProps {
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
}

export const Button: React.FC<ButtonProps> = ({ children, type = 'button', ...props }) => {
  const isDisabled = props.disabled;
  return (
    <button
      type={type}
      style={{
        backgroundColor: isDisabled ? '#6c757d' : '#007bff',
        color: 'white',
        border: 'none',
        padding: '10px 15px',
        borderRadius: '4px',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        marginRight: '10px',
        opacity: isDisabled ? 0.6 : 1
      }}
    >
      {children}
    </button>
  );
};

interface CheckboxProps extends BaseProps {
  label?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, ...props }) => (
  <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
    <input type="checkbox" {...props} />
    <span style={{ marginLeft: '8px' }}>{label}</span>
  </label>
);

interface RadioProps extends BaseProps {
  label?: string;
  name: string;
  value: string;
}

export const Radio: React.FC<RadioProps> = ({ label, ...props }) => (
  <label style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
    <input type="radio" {...props} />
    <span style={{ marginLeft: '8px' }}>{label}</span>
  </label>
);

interface SelectProps extends BaseProps {
  label?: string;
  children: React.ReactNode;
}

export const Select: React.FC<SelectProps> = ({ label, children, ...props }) => (
  <div style={{ marginBottom: '15px' }}>
    {label && <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>{label}</label>}
    <select
      style={{
        width: '100%',
        padding: '8px',
        border: '1px solid #ddd',
        borderRadius: '4px',
        boxSizing: 'border-box',
        backgroundColor: 'white'
      }}
      {...props}
    >
      {children}
    </select>
  </div>
);