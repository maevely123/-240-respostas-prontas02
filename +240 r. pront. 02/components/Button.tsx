import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  fullWidth = false, 
  children, 
  className = '',
  ...props 
}) => {
  const baseStyles = "font-bold py-4 px-8 rounded-lg transition-all duration-200 shadow-md transform active:scale-95 text-lg leading-tight";
  
  const variants = {
    primary: "bg-brand-success hover:bg-brand-successHover text-white shadow-green-900/20",
    secondary: "bg-white text-brand-primary border-2 border-brand-primary hover:bg-gray-50",
    outline: "bg-transparent border-2 border-white text-white hover:bg-white/10"
  };

  const widthClass = fullWidth ? "w-full" : "w-auto";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};