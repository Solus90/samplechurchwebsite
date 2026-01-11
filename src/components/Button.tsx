import Link from 'next/link';
import { getSiteSettings, type ColorOverrides } from '@/lib/site-settings';

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  colorOverrides?: {
    buttonColor?: string;
    buttonHoverColor?: string;
    buttonTextColor?: string;
  };
}

export default async function Button({
  href,
  onClick,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  colorOverrides,
}: ButtonProps) {
  const settings = await getSiteSettings();
  
  // Use overrides if provided, otherwise use site defaults
  const buttonColor = colorOverrides?.buttonColor || settings.colors.primaryButton;
  const buttonHoverColor = colorOverrides?.buttonHoverColor || settings.colors.primaryButtonHover;
  const textColor = colorOverrides?.buttonTextColor || '#ffffff';

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const baseClasses = `rounded-lg font-semibold transition-colors ${sizeClasses[size]} ${className}`;

  const buttonStyle: React.CSSProperties = variant === 'primary'
    ? {
        backgroundColor: buttonColor,
        color: textColor,
      }
    : {
        borderColor: settings.colors.textPrimary,
        color: settings.colors.textPrimary,
        borderWidth: '2px',
        backgroundColor: 'transparent',
      };

  if (href) {
    return (
      <Link
        href={href}
        className={`give-button ${baseClasses}`}
        style={buttonStyle}
        data-button-color={buttonColor}
        data-hover-color={buttonHoverColor}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`give-button ${baseClasses}`}
      style={buttonStyle}
      data-button-color={buttonColor}
      data-hover-color={buttonHoverColor}
    >
      {children}
    </button>
  );
}
