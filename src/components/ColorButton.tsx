'use client';

import Link from 'next/link';

interface ColorButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
}

export default function ColorButton({
  href,
  onClick,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
}: ColorButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const baseClasses = `rounded-lg font-semibold text-white transition-colors ${sizeClasses[size]} ${className}`;

  const buttonStyle: React.CSSProperties = variant === 'primary'
    ? {
        backgroundColor: 'var(--color-primary-button)',
        color: 'white',
      }
    : {
        borderColor: 'var(--color-text-primary)',
        color: 'var(--color-text-primary)',
        borderWidth: '2px',
        backgroundColor: 'transparent',
      };

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    if (variant === 'primary') {
      e.currentTarget.style.backgroundColor = 'var(--color-primary-button-hover)';
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    if (variant === 'primary') {
      e.currentTarget.style.backgroundColor = 'var(--color-primary-button)';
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
