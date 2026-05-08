import React from 'react';

const Input = ({ icon: Icon, suffix: Suffix, className = '', ...props }) => (
  <div className="input-wrap" style={{ flex: 1 }}>
    {Icon && <span className="input-icon"><Icon size={16} /></span>}
    <input
      className={`input-field ${!Icon ? 'no-icon' : ''} ${!Suffix ? 'no-suffix' : ''} ${className}`}
      {...props}
    />
    {Suffix && <span className="input-suffix">{Suffix}</span>}
  </div>
);

export default Input;
