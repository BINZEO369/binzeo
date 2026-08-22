import React from 'react';

interface GlassBadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'neutral' | 'success' | 'dark' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

export const GlassBadge: React.FC<GlassBadgeProps> = ({
  children,
  variant = 'default',
  size = 'sm',
  className = '',
  dot = false
}) => {
  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-[10px] sm:text-[11px]',
    md: 'px-3 py-1 text-xs'
  };

  const variantStyles = {
    default: 'bg-black/[0.04] dark:bg-white/[0.08] text-neutral-800 dark:text-neutral-200 border border-black/[0.08] dark:border-white/[0.12] backdrop-blur-md',
    neutral: 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700',
    success: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 backdrop-blur-md',
    dark: 'bg-black text-white dark:bg-white dark:text-black border border-transparent shadow-xs',
    outline: 'bg-transparent text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-mono font-medium tracking-wider uppercase select-none transition-all ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80 animate-pulse" />
      )}
      <span>{children}</span>
    </span>
  );
};
