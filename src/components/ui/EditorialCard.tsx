import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface EditorialCardProps {
  category?: string;
  title: string;
  description?: string;
  image?: string;
  href?: string;
  onClick?: () => void;
  date?: string;
  readTime?: string;
  author?: string;
  id?: string;
  className?: string;
}

export const EditorialCard: React.FC<EditorialCardProps> = ({
  category,
  title,
  description,
  image,
  onClick,
  date,
  readTime,
  id,
  className = ''
}) => {
  return (
    <div
      id={id}
      onClick={onClick}
      className={`group relative flex flex-col rounded-[28px] overflow-hidden bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] transition-all duration-500 hover:border-black/15 dark:hover:border-white/20 shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.05)] cursor-pointer ${className}`}
    >
      {image && (
        <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
          
          {category && (
            <div className="absolute top-4 left-4 z-10">
              <span className="px-3 py-1 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md text-[11px] font-mono uppercase tracking-wider text-neutral-800 dark:text-neutral-200 border border-black/[0.04] dark:border-white/[0.08]">
                {category}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col flex-1 p-6 sm:p-8 justify-between">
        <div className="space-y-3">
          {!image && category && (
            <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
              {category}
            </span>
          )}

          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl sm:text-2xl font-normal text-black dark:text-white tracking-tight leading-snug group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
              {title}
            </h3>
            <div className="shrink-0 w-8 h-8 rounded-full bg-black/[0.03] dark:bg-white/[0.05] flex items-center justify-center text-neutral-600 dark:text-neutral-300 group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all">
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>

          {description && (
            <p className="text-sm text-neutral-500 dark:text-neutral-400 font-sans leading-relaxed line-clamp-2">
              {description}
            </p>
          )}
        </div>

        {(date || readTime) && (
          <div className="flex items-center gap-3 pt-6 mt-4 border-t border-black/[0.04] dark:border-white/[0.05] text-xs font-mono text-neutral-400 dark:text-neutral-500">
            {date && <span>{date}</span>}
            {date && readTime && <span>•</span>}
            {readTime && <span>{readTime}</span>}
          </div>
        )}
      </div>
    </div>
  );
};
