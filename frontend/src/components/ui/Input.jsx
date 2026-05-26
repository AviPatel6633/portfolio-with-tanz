import React from 'react';

const Input = React.forwardRef(({ label, id, error, className = '', ...props }, ref) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-text-muted mb-2 transition-colors focus-within:text-primary">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          id={id}
          className={`w-full px-4 py-3 bg-surface border rounded-lg text-text-main placeholder-text-muted transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary ${
            error ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500' : 'border-border hover:border-primary/50'
          }`}
          {...props}
        />
        {/* Glow effect under input */}
        <div className="absolute inset-0 -z-10 bg-primary/20 blur-xl rounded-lg opacity-0 transition-opacity duration-300 peer-focus:opacity-100"></div>
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-500 animate-pulse">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
