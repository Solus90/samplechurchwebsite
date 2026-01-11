'use client';

import Link from 'next/link';

interface StyledButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  type?: 'button' | 'submit';
}

export default function StyledButton({
  href,
  onClick,
  children,
  variant = 'primary',
  className = '',
  type = 'button',
}: StyledButtonProps) {
  const buttonStyle = variant === 'primary'
    ? {
        backgroundColor: 'var(--color-primary-button)',
        color: 'white',
      }
    : {
        borderColor: 'var(--color-text-primary)',
        color: 'var(--color-text-primary)',
      };

  const baseClasses = variant === 'primary'
    ? 'rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90'
    : 'rounded-lg border-2 px-4 py-2 text-sm font-medium transition-colors hover:opacity-80';

  const combinedClasses = `${baseClasses} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={combinedClasses}
        style={buttonStyle}
        onMouseEnter={(e) => {
          if (variant === 'primary') {
            e.currentTarget.style.backgroundColor = 'var(--color-primary-button-hover)';
          }
        }}
        onMouseLeave={(e) => {
          if (variant === 'primary') {
            e.currentTarget.style.backgroundColor = 'var(--color-primary-button)';
          }
        }}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={combinedClasses}
      style={buttonStyle}
      onMouseEnter={(e) => {
        if (variant === 'primary') {
          e.currentTarget.style.backgroundColor = 'var(--color-primary-button-hover)';
        }
      }}
      onMouseLeave={(e) => {
        if (variant === 'primary') {
          e.currentTarget.style.backgroundColor = 'var(--color-primary-button)';
        }
      }}
    >
      {children}
    </button>
  );
}
