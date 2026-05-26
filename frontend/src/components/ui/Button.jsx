import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = "relative inline-flex items-center justify-center px-6 py-3 overflow-hidden font-medium rounded-lg transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "text-white bg-gradient-primary hover:shadow-lg hover:shadow-primary/30 focus:ring-primary",
    secondary: "text-text-main bg-surface-light border border-border hover:border-primary/50 hover:bg-surface focus:ring-primary/50",
    danger: "text-white bg-red-600 hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/30 focus:ring-red-500",
    ghost: "text-text-muted hover:text-text-main hover:bg-border/50 focus:ring-primary/50"
  };

  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {/* Glossy overlay effect */}
      <span className="absolute top-0 right-0 w-full h-full bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-10 pointer-events-none rounded-lg"></span>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};

export default Button;
