'use client';

import Link from 'next/link';
import { extractHexColor } from '@/lib/color-utils';

interface ButtonWithColorsProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'text';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  colorOverrides?: {
    buttonColor?: any; // Can be string or {hex: string}
    buttonHoverColor?: any;
    buttonTextColor?: any;
  };
  defaultColor?: string;
  defaultHoverColor?: string;
  defaultTextColor?: string;
}

export default function ButtonWithColors({
  href,
  onClick,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  colorOverrides,
  defaultColor = '#b8860b',
  defaultHoverColor = '#9a7209',
  defaultTextColor = '#ffffff',
}: ButtonWithColorsProps) {
  const buttonColor = extractHexColor(colorOverrides?.buttonColor) || defaultColor;
  const buttonHoverColor = extractHexColor(colorOverrides?.buttonHoverColor) || defaultHoverColor;
  const textColor = extractHexColor(colorOverrides?.buttonTextColor) || defaultTextColor;

  const sizeClasses = {
    sm: variant === 'text' ? 'text-sm' : 'px-4 py-2 text-sm',
    md: variant === 'text' ? 'text-base' : 'px-6 py-3 text-base',
    lg: variant === 'text' ? 'text-lg' : 'px-8 py-4 text-lg',
  };

  let baseClasses = '';
  let buttonStyle: React.CSSProperties = {};

  if (variant === 'text') {
    baseClasses = `inline-block font-medium transition-colors hover:opacity-80 underline ${sizeClasses[size]} ${className}`;
    buttonStyle = {
      color: buttonColor,
    };
  } else if (variant === 'secondary') {
    baseClasses = `inline-block rounded-lg border-2 font-semibold transition-colors hover:opacity-80 ${sizeClasses[size]} ${className}`;
    buttonStyle = {
      borderColor: buttonColor,
      color: buttonColor,
      backgroundColor: 'transparent',
    };
  } else {
    baseClasses = `inline-block rounded-lg font-semibold text-white transition-colors hover:opacity-90 ${sizeClasses[size]} ${className}`;
    buttonStyle = {
      backgroundColor: buttonColor,
      color: textColor,
    };
  }

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    if (variant === 'primary') {
      e.currentTarget.style.backgroundColor = buttonHoverColor;
    } else if (variant === 'text') {
      e.currentTarget.style.color = buttonHoverColor;
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    if (variant === 'primary') {
      e.currentTarget.style.backgroundColor = buttonColor;
    } else if (variant === 'text') {
      e.currentTarget.style.color = buttonColor;
    }
  };

  if (href) {
    return (
      <Link
        href={href}
        className={baseClasses}
        style={buttonStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={baseClasses}
      style={buttonStyle}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  );
}
