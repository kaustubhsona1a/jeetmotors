import React from 'react';
import { Link } from 'react-router-dom';

interface CyberButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  target?: string;
  rel?: string;
  id?: string;
}

export const CyberButton: React.FC<CyberButtonProps> = ({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  fullWidth = false,
  target,
  rel,
  id,
}) => {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-[10px]',
    md: 'px-4.5 py-2 text-[11px]',
    lg: 'px-5.5 py-2.5 text-xs',
  }[size];

  const variantClass = variant === 'primary' ? 'cyber-button' : 'cyber-button-secondary';
  const innerVariantClass = variant === 'primary' ? 'cyber-button-inner' : 'cyber-button-secondary-inner';
  const widthClass = fullWidth ? 'w-full' : '';

  const combinedClass = `${variantClass} ${sizeClasses} ${widthClass} ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''} ${className}`;

  if (to && !disabled) {
    return (
      <Link to={to} className={combinedClass} onClick={onClick} id={id}>
        <span className={innerVariantClass}>{children}</span>
      </Link>
    );
  }

  if (href && !disabled) {
    return (
      <a href={href} className={combinedClass} onClick={onClick} target={target} rel={rel} id={id}>
        <span className={innerVariantClass}>{children}</span>
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={combinedClass} id={id}>
      <span className={innerVariantClass}>{children}</span>
    </button>
  );
};

export default CyberButton;
