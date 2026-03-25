import React from 'react';

const TextInput = ({ className = '', ...props }) => (
  <input
    className={`bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 ${className}`}
    {...props}
  />
);

export default TextInput;
