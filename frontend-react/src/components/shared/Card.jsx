import React from 'react';

// Simple Card wrapper — uses .card CSS class
const Card = ({ children, title, icon: Icon, style, className = '' }) => (
  <div className={`card ${className}`} style={style}>
    {title && (
      <div className="card-title">
        {Icon && <Icon size={16} style={{ color: 'var(--primary)' }} />}
        {title}
      </div>
    )}
    {children}
  </div>
);

export default Card;
