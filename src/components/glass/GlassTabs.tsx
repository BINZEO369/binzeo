import React from 'react';

interface TabItem {
  id: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

interface GlassTabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export const GlassTabs: React.FC<GlassTabsProps> = ({
  tabs,
  activeTab,
  onChange,
  className = ''
}) => {
  return (
    <div className={`inline-flex p-1 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08] gap-1 overflow-x-auto max-w-full no-scrollbar ${className}`}>
      {tabs.map(tab => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap cursor-pointer select-none ${
              isActive
                ? 'bg-white dark:bg-neutral-800 text-black dark:text-white shadow-xs font-semibold'
                : 'text-neutral-500 hover:text-black dark:hover:text-white hover:bg-white/50 dark:hover:bg-neutral-800/40'
            }`}
          >
            {tab.icon && <span className="shrink-0">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                isActive ? 'bg-neutral-100 dark:bg-neutral-700 text-black dark:text-white' : 'bg-neutral-200/60 dark:bg-neutral-800 text-neutral-400'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
