import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 transform hover:-translate-y-0.5 active:translate-y-0";

  const variants = {
    primary: "bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent text-white hover:shadow-xl hover:shadow-brand-primary/40 shadow-lg shadow-brand-primary/25 hover:brightness-110",
    secondary: "bg-white text-brand-dark hover:bg-gray-100 hover:shadow-lg",
    outline: "border-2 border-brand-primary text-brand-primary hover:bg-brand-primary/10 hover:border-brand-accent hover:text-brand-accent",
    ghost: "text-gray-400 hover:text-white hover:bg-white/5"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg font-bold"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};