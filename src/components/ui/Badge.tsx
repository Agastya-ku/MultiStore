import React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'emerald' | 'amber' | 'rose' | 'slate' | 'blue' | 'outline';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'emerald',
  size = 'md',
  icon,
  className = '',
  ...props
}) => {
  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5 rounded-md gap-1',
    md: 'text-xs px-2.5 py-1 rounded-lg gap-1.5'
  };

  const variantStyles = {
    emerald: 'bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-bold',
    amber: 'bg-amber-50 text-amber-900 border border-amber-200/80 font-bold',
    rose: 'bg-rose-50 text-rose-800 border border-rose-200/80 font-bold',
    slate: 'bg-slate-100 text-slate-700 border border-slate-200 font-semibold',
    blue: 'bg-blue-50 text-blue-800 border border-blue-200/80 font-bold',
    outline: 'bg-transparent text-slate-600 border border-slate-300 font-medium'
  };

  return (
    <span
      className={`inline-flex items-center select-none ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
