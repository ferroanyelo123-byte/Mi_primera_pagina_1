
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  isLoading,
  leftIcon,
  className = '',
  ...props
}) => {
  const baseStyles = "px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-gradient-to-r from-indigo-600 to-rose-500 hover:from-indigo-500 hover:to-rose-400 text-white shadow-lg hover:shadow-indigo-500/25",
    secondary: "bg-white text-slate-900 hover:bg-slate-100",
    outline: "border-2 border-indigo-500/50 hover:border-indigo-500 text-indigo-400 hover:text-indigo-300",
    danger: "bg-rose-500 text-white hover:bg-rose-600 shadow-lg hover:shadow-rose-500/25"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <i className="fas fa-circle-notch fa-spin"></i>
      ) : (
        <>
          {leftIcon}
          {children}
        </>
      )}
    </button>
  );
};
