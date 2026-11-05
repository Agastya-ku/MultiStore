import React from 'react';
import { MultiStoreLogo } from '../common/MultiStoreLogo';

export interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
  isLink?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = false,
  className = '',
  isLink = true
}) => {
  // Map legacy 'variant' ('light' = light text on dark background, 'dark' = dark text on light background)
  const theme = variant === 'light' ? 'dark' : 'light';

  return (
    <MultiStoreLogo
      variant="default"
      theme={theme}
      size={size}
      showTagline={showTagline}
      className={className}
      isLink={isLink}
    />
  );
};

