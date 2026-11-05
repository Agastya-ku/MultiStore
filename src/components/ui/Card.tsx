import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'white' | 'warm' | 'glass' | 'dark' | 'emerald';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  isHoverable?: boolean;
  bordered?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'white',
  padding = 'md',
  isHoverable = false,
  bordered = true,
  className = '',
  ...props
}) => {
  const baseStyles = 'rounded-3xl transition-all duration-200 relative';

  const paddingStyles = {
    none: 'p-0',
    sm: 'p-3.5 sm:p-4',
    md: 'p-5 sm:p-6',
    lg: 'p-6 sm:p-8'
  };

  const variantStyles = {
    white: 'bg-white text-slate-900 shadow-xs',
    warm: 'bg-[#FAF9F5] text-slate-900 shadow-xs',
    glass: 'glass-panel text-slate-900 shadow-sm',
    dark: 'bg-slate-950 text-white shadow-xl',
    emerald: 'bg-gradient-to-br from-emerald-800 via-teal-900 to-slate-950 text-white shadow-xl'
  };

  const borderStyles = bordered
    ? variant === 'dark' || variant === 'emerald'
      ? 'border border-slate-800'
      : 'border border-slate-200'
    : '';

  const hoverStyles = isHoverable
    ? 'hover:-translate-y-1 hover:shadow-lg hover:border-emerald-300/80 cursor-pointer'
    : '';

  return (
    <div
      className={`${baseStyles} ${paddingStyles[padding]} ${variantStyles[variant]} ${borderStyles} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
