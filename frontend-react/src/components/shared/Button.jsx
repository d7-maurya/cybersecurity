import React from 'react';

// variant: 'primary' | 'ghost' | 'danger' | 'success'
const Button = ({ children, onClick, variant = 'primary', loading = false, disabled = false, className = '', type = 'button', style }) => {
  const cls = `btn btn-${variant} ${className}`;
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled || loading} style={style}>
      {loading
        ? <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Processing...</>
        : children}
    </button>
  );
};

export default Button;
