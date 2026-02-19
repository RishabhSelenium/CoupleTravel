
import React from 'react';

interface GlowButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
}

export const GlowButton: React.FC<GlowButtonProps> = ({ children, onClick, className = '', type = 'button' }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`relative group px-10 py-5 font-heading text-xl uppercase tracking-tighter transition-all duration-300 transform hover:scale-105 active:scale-95 ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#FF0080] via-[#FF8C00] to-[#7928CA] rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#FF0080] via-[#FF8C00] to-[#7928CA] rounded-full"></div>
      <span className="relative z-10 text-white flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};
