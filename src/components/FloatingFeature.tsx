import React from 'react';

interface FloatingFeatureProps {
  icon?: React.ReactNode;
  emoji?: string;
  title: string;
  subtitle?: string;
  className?: string;
  badge?: string;
  badgeColor?: string;
  onClick?: () => void;
  animationClass?: string;
}

export const FloatingFeature: React.FC<FloatingFeatureProps> = ({
  icon,
  emoji,
  title,
  subtitle,
  className = '',
  badge,
  badgeColor = 'bg-purple-100 text-purple-900',
  onClick,
  animationClass = 'animate-float'
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white/95 backdrop-blur-md rounded-2xl px-3.5 py-2.5 flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-default select-none border border-purple-100/90 shadow-md ${animationClass} ${className}`}
    >
      {emoji && (
        <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center text-base shadow-2xs border border-purple-100 shrink-0">
          {emoji}
        </div>
      )}
      {icon && !emoji && (
        <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shadow-2xs border border-purple-100 shrink-0">
          {icon}
        </div>
      )}
      <div className="flex flex-col text-left">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-bold text-slate-900 tracking-tight leading-tight">
            {title}
          </span>
          {badge && (
            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider ${badgeColor}`}>
              {badge}
            </span>
          )}
        </div>
        {subtitle && (
          <span className="text-[10px] font-medium text-slate-500 leading-tight mt-0.5">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};
