import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (href: string) => void;
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  onNavigate,
  className = ''
}) => {
  return (
    <nav aria-label="Breadcrumb" className={`flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-sans overflow-x-auto no-scrollbar py-2 ${className}`}>
      <button
        onClick={() => onNavigate('/')}
        className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1 cursor-pointer font-medium"
      >
        <Home className="w-3.5 h-3.5 text-slate-400" />
        <span>BINZEO</span>
      </button>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
            {item.href && !isLast ? (
              <button
                onClick={() => onNavigate(item.href!)}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap cursor-pointer font-medium"
              >
                {item.label}
              </button>
            ) : (
              <span className={`whitespace-nowrap ${isLast ? 'text-slate-900 dark:text-white font-semibold' : ''}`}>
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
