import React from 'react';

const Card = ({ children, className = '', ...props }) => (
  <div className={`rounded-2xl shadow-lg bg-white/10 p-6 ${className}`} {...props}>
    {children}
  </div>
);

export default Card;
