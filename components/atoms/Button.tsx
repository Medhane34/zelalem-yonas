// components/atoms/Button.tsx - FIXED WITH isLoading
"use client"
import Link from 'next/link';
import { cn } from '@/utils/cn';

type ButtonVariant = 'brand' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  disabled?: boolean;
  isLoading?: boolean; // ← ADD THIS
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

interface ButtonProps extends BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  color?: 'brand' | 'accent';
}

const getVariantClasses = (variant: ButtonVariant, color: 'brand' | 'accent') => {
  const base = 'inline-flex items-center justify-center rounded-lg font-semibold transition-all';
  const size = 'px-6 py-3 text-base';

  if (variant === 'brand') {
    return cn(
      base,
      size,
      color === 'brand'
        ? 'bg-brand-600 text-white hover:bg-brand-700'
        : 'bg-accent-600 text-white hover:bg-accent-700'
    );
  }
  if (variant === 'outline') {
    return cn(
      base,
      size,
      'border-2',
      color === 'brand'
        ? 'border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white'
        : 'border-accent-600 text-accent-600 hover:bg-accent-600 hover:text-white'
    );
  }
  return cn(base, size, 'text-gray-700 hover:bg-gray-100');
};

export const SolidButton = ({
  children,
  href,
  className,
  disabled,
  isLoading = false, // ← ADD DEFAULT VALUE
  onClick,
  type = 'button',
  variant = 'brand',
  color = 'brand',
}: ButtonProps) => {
  const isDisabled = disabled || isLoading;
  
  const classes = cn(
    getVariantClasses(variant, color), 
    className, 
    isDisabled && 'opacity-50 cursor-not-allowed',
    isLoading && 'cursor-wait' // Optional: change cursor when loading
  );

  // Loading state content
  const content = isLoading ? (
    <span className="flex items-center gap-2">
      {/* Loading spinner */}
      <svg className="animate-spin h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Loading...
    </span>
  ) : children;

  if (href && !isDisabled) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button 
      type={type} 
      className={classes} 
      disabled={isDisabled} 
      onClick={onClick}
    >
      {content}
    </button>
  );
};

export const OutlineButton = ({
  children,
  href,
  className,
  disabled,
  isLoading = false, // ← ADD HERE TOO
  onClick,
  type,
  color = 'brand',
}: Omit<ButtonProps, 'variant'>) => {
  return (
    <SolidButton
      variant="outline"
      color={color}
      href={href}
      className={className}
      disabled={disabled}
      isLoading={isLoading}
      onClick={onClick}
      type={type}
    >
      {children}
    </SolidButton>
  );
};