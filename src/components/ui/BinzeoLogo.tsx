import React from 'react';

interface BinzeoLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
  onClick?: () => void;
}

export const BinzeoLogo: React.FC<BinzeoLogoProps> = ({
  size = 'md',
  showTagline = false,
  className = '',
  onClick
}) => {
  const sizeClasses = {
    sm: 'text-base tracking-[0.25em]',
    md: 'text-lg tracking-[0.3em]',
    lg: 'text-2xl tracking-[0.35em]',
    xl: 'text-4xl md:text-5xl tracking-[0.4em]'
  };

  return (
    <div 
      id="binzeo-logo"
      onClick={onClick}
      className={`inline-flex flex-col select-none cursor-pointer group ${className}`}
    >
      <div className="flex items-center gap-2.5">
        {/* Subtle geometric monogram icon */}
        <div className="relative w-5 h-5 flex items-center justify-center">
          <div className="absolute inset-0 border border-current opacity-40 rounded-sm group-hover:rotate-45 transition-transform duration-500" />
          <div className="w-1.5 h-1.5 bg-current rounded-full" />
        </div>
        
        <span className={`font-display font-extrabold uppercase transition-opacity duration-300 group-hover:opacity-80 ${sizeClasses[size]}`}>
          BINZEO
        </span>
      </div>

      {showTagline && (
        <span className="text-[9px] uppercase tracking-[0.28em] text-neutral-500 font-mono mt-1">
          BUILD WITH BINZEO
        </span>
      )}
    </div>
  );
};
