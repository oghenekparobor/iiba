import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  className,
  children,
  ...props 
}: ButtonProps) {
  const baseStyles = "font-semibold rounded-lg transition-all duration-200 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: `
      bg-gradient-cta text-white
      hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]
      hover:scale-105
      active:scale-100
    `,
    secondary: `
      bg-bg-card border-2 border-primary-purple text-white
      hover:bg-primary-purple/20 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]
      hover:scale-105
      active:scale-100
    `,
    outline: `
      border-2 border-text-muted text-text-primary
      hover:border-primary-purple hover:text-primary-purple
      hover:shadow-[0_0_15px_rgba(139,92,246,0.2)]
    `,
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  
  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      
      {/* Glow effect on hover */}
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      )}
    </button>
  );
}

