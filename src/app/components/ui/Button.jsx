import React from 'react';

const Button = ({ children, variant = 'primary', className = '', onClick, type = 'button' }) => {
    const baseStyle = "relative px-8 py-4 rounded-xl font-bold transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2 overflow-hidden group";

    const variants = {
        primary: "bg-white text-slate-950 hover:bg-cyan-50 shadow-[0_0_20px_-5px_rgba(255,255,255,0.5)] hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.6)] border-white/50",
        secondary: "bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/30 backdrop-blur-md shadow-lg shadow-black/20",
        accent: "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/50 border border-cyan-400/20 hover:brightness-110",
        ghost: "text-slate-400 hover:text-white hover:bg-white/5"
    };

    return (
        <button
            type={type}
            className={`${baseStyle} ${variants[variant]} ${className}`}
            onClick={onClick}
        >
            <span className="relative z-10 flex items-center gap-2">{children}</span>
            {variant === 'primary' && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>}
        </button>
    );
};

export default Button;
