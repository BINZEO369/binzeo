import React from 'react';

interface MinimalCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
  id?: string;
  bg?: 'white' | 'soft' | 'transparent';
}

export const MinimalCard: React.FC<MinimalCardProps> = ({
  children,
  className = '',
  onClick,
  hoverEffect = true,
  id,
  bg = 'white'
}) => {
  const bgStyles = {
    white: 'bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06]',
    soft: 'bg-[#f8f8f7] dark:bg-[#151515] border border-black/[0.04] dark:border-white/[0.05]',
    transparent: 'bg-transparent border border-black/[0.06] dark:border-white/[0.08]'
  };

  return (
    <div
      id={id}
      onClick={onClick}
      className={`rounded-[28px] p-6 sm:p-8 transition-all duration-500 ease-out shadow-[0_4px_24px_rgba(0,0,0,0.02)] ${bgStyles[bg]} ${
        hoverEffect ? 'hover:border-black/15 dark:hover:border-white/15 hover:shadow-[0_10px_35px_rgba(0,0,0,0.04)]' : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
