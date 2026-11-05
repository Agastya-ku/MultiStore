import React from 'react';
import { Link } from 'react-router-dom';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'amber' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  to?: string;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  to,
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-extrabold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-[0.98] select-none cursor-pointer disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 rounded-xl gap-1.5',
    md: 'text-xs sm:text-sm px-5 py-2.5 rounded-xl gap-2 shadow-xs',
    lg: 'text-sm sm:text-base px-6 py-3.5 rounded-2xl gap-2.5 shadow-md'
  };

  const variantStyles = {
    primary:
      'bg-purple-700 hover:bg-purple-800 text-white shadow-purple-950/15 focus:ring-purple-600 hover:shadow-lg hover:shadow-purple-900/25 hover:-translate-y-0.5',
    secondary:
      'bg-white text-slate-900 border border-purple-100 hover:bg-purple-50/50 hover:border-purple-200 focus:ring-purple-400 hover:shadow-sm',
    outline:
      'bg-transparent text-purple-900 border border-purple-600 hover:bg-purple-50/70 focus:ring-purple-600',
    ghost:
      'bg-transparent text-slate-600 hover:text-slate-950 hover:bg-purple-50/50 focus:ring-purple-400',
    amber:
      'bg-amber-400 hover:bg-amber-500 text-slate-950 shadow-amber-900/15 focus:ring-amber-500 hover:shadow-lg hover:-translate-y-0.5',
    danger:
      'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-900/15 focus:ring-rose-500'
  };

  const widthClass = fullWidth ? 'w-full' : '';
  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthClass} ${className}`;

  const content = (
    <>
      {isLoading && (
        <svg
          className="animate-spin h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      )}
      {!isLoading && leftIcon}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedClasses} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <button className={combinedClasses} disabled={disabled || isLoading} {...props}>
      {content}
    </button>
  );
};
