import React from 'react';
import { Link } from 'react-router-dom';

export interface MultiStoreLogoProps {
  variant?: 'default' | 'compact' | 'mark';
  theme?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
  isLink?: boolean;
}

export const MultiStoreMark: React.FC<{ sizeClass?: string; className?: string }> = ({
  sizeClass = 'w-9 h-9',
  className = ''
}) => {
  return (
    <div
      className={`${sizeClass} rounded-2xl bg-gradient-to-br from-[#6D28D9] via-[#8B5CF6] to-[#FB7185] p-0.5 flex items-center justify-center shadow-md shadow-purple-950/20 shrink-0 select-none ${className}`}
      style={{
        background: 'linear-gradient(135deg, #6D28D9 0%, #8B5CF6 38%, #EC4899 75%, #FB7185 100%)'
      }}
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full p-1.5"
      >
        {/* Shopping Bag Handle */}
        <path
          d="M24 21 C24 16.2 27.6 13 32 13 C36.4 13 40 16.2 40 21"
          stroke="#FFFFFF"
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Shopping Bag Body */}
        <path
          d="M17 22 H47 C48.8 22 50.2 23.6 49.9 25.4 L46.6 46.4 C46.3 48.2 44.8 49.5 43 49.5 H21 C19.2 49.5 17.7 48.2 17.4 46.4 L14.1 25.4 C13.8 23.6 15.2 22 17 22 Z"
          fill="#FFFFFF"
          fillOpacity="0.2"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Storefront Awning / Canopy */}
        <path
          d="M16.5 26.5 H47.5 L46.2 32 C45 33.3 42.8 33.3 41.5 32 C40.2 30.8 38.2 30.8 37 32 C35.7 33.3 33.5 33.3 32.2 32 C31 30.8 29 30.8 27.8 32 C26.5 33.3 24.3 33.3 23 32 C21.8 30.8 19.8 30.8 18.5 32 L17.2 26.5 Z"
          fill="#FFFFFF"
        />

        {/* Storefront Arched Entrance / Doorway */}
        <path
          d="M27.5 49.5 V38.5 C27.5 36 29.5 34 32 34 C34.5 34 36.5 36 36.5 38.5 V49.5"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Storefront Display Windows */}
        <rect x="20" y="36.5" width="4.5" height="6.5" rx="1.5" fill="#FFFFFF" />
        <rect x="39.5" y="36.5" width="4.5" height="6.5" rx="1.5" fill="#FFFFFF" />
      </svg>
    </div>
  );
};

export const MultiStoreLogo: React.FC<MultiStoreLogoProps> = ({
  variant = 'default',
  theme = 'light',
  size = 'md',
  showTagline = false,
  className = '',
  isLink = true
}) => {
  const sizeConfig = {
    sm: { icon: 'w-7 h-7', text: 'text-lg', tagline: 'text-[9px]', gap: 'gap-2' },
    md: { icon: 'w-9 h-9', text: 'text-xl sm:text-2xl', tagline: 'text-[10px]', gap: 'gap-2.5' },
    lg: { icon: 'w-11 h-11', text: 'text-2xl sm:text-3xl', tagline: 'text-[11px]', gap: 'gap-3' },
    xl: { icon: 'w-14 h-14', text: 'text-3xl sm:text-4xl', tagline: 'text-xs', gap: 'gap-3.5' }
  };

  const currentSize = sizeConfig[size];
  const isDark = theme === 'dark';

  if (variant === 'mark') {
    const markContent = (
      <div className={`inline-flex items-center ${className}`}>
        <MultiStoreMark sizeClass={currentSize.icon} />
      </div>
    );
    if (isLink) {
      return (
        <Link to="/" className="group focus:outline-none flex shrink-0" aria-label="MultiStore home">
          {markContent}
        </Link>
      );
    }
    return markContent;
  }

  const logoContent = (
    <div className={`inline-flex items-center ${currentSize.gap} select-none ${className}`}>
      {/* 1. Shopping Bag + Storefront Mark */}
      <MultiStoreMark
        sizeClass={`${currentSize.icon} transform transition-transform group-hover:scale-105`}
      />

      {/* 2. Wordmark: Multi + Store */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center leading-none">
          <span
            className={`font-black tracking-tight font-['Outfit'] ${currentSize.text}`}
          >
            <span className={isDark ? 'text-white' : 'text-[#1E1B4B]'}>Multi</span>
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, #7C3AED 0%, #9333EA 25%, #EC4899 65%, #FB7185 100%)'
              }}
            >
              Store
            </span>
          </span>
        </div>

        {/* 3. Optional Tagline (NEVER in navbar) */}
        {showTagline && (
          <span
            className={`font-bold tracking-wider uppercase font-mono mt-1 ${currentSize.tagline} ${
              isDark ? 'text-purple-200/70' : 'text-slate-500'
            }`}
          >
            ONE PLATFORM. ALL STORES.
          </span>
        )}
      </div>
    </div>
  );

  if (isLink) {
    return (
      <Link to="/" className="group focus:outline-none flex shrink-0 items-center" aria-label="MultiStore home">
        {logoContent}
      </Link>
    );
  }

  return logoContent;
};
