import React from 'react';

interface SectionHeadingProps {
  number?: string;
  category?: string;
  title: string | React.ReactNode;
  description?: string | React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
  id?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  number,
  category,
  title,
  description,
  align = 'left',
  className = '',
  id
}) => {
  const isCentered = align === 'center';

  return (
    <div id={id} className={`space-y-3 ${isCentered ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'} ${className}`}>
      {(number || category) && (
        <div className={`flex items-center gap-2 text-[11px] font-mono tracking-widest text-neutral-400 dark:text-neutral-500 uppercase ${isCentered ? 'justify-center' : ''}`}>
          {number && <span>{number}</span>}
          {number && category && <span>/</span>}
          {category && <span>{category}</span>}
        </div>
      )}

      <h2 className="clamp-section font-normal tracking-tight text-black dark:text-white uppercase leading-none">
        {title}
      </h2>

      {description && (
        <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 font-sans font-normal leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
