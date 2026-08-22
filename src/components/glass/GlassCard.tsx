import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
  id?: string;
  variant?: 'white' | 'glass' | 'dark' | 'outline';
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  onClick,
  id,
  variant = 'white'
}) => {
  const variantStyles = {
    white: 'bg-white dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.03)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)]',
    glass: 'bg-white/70 dark:bg-neutral-900/70 backdrop-blur-2xl border border-black/[0.08] dark:border-white/[0.1] shadow-[0_10px_40px_rgba(0,0,0,0.04)]',
    dark: 'bg-neutral-950 text-white border border-white/[0.08] shadow-2xl',
    outline: 'bg-transparent border border-black/[0.1] dark:border-white/[0.12]'
  };

  return (
    <div
      id={id}
      onClick={onClick}
      className={`relative rounded-3xl p-6 sm:p-8 md:p-10 transition-all duration-400 ease-out ${variantStyles[variant]} ${
        hoverEffect ? 'hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] dark:hover:border-white/20' : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: 'light' | 'dark' | 'glass';
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
  children,
  className = '',
  id,
  variant = 'light'
}) => {
  const variantStyles = {
    light: 'bg-[#f7f7f5] dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08]',
    glass: 'bg-white/70 dark:bg-neutral-900/70 backdrop-blur-3xl border border-black/[0.08] dark:border-white/[0.1]',
    dark: 'bg-neutral-950 text-white border border-white/[0.08]'
  };

  return (
    <div
      id={id}
      className={`rounded-3xl sm:rounded-[36px] p-8 sm:p-12 md:p-16 transition-all duration-400 ${variantStyles[variant]} ${className}`}
    >
      {children}
    </div>
  );
};
