import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Layers, Cpu, Code2, BookOpen, Sparkles, User, Box } from 'lucide-react';
import { searchService, SearchResultItem } from '../../services/searchService';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate
}) => {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setResults(searchService.search(query, filterType));
      setSelectedIndex(0);
    } else {
      setQuery('');
      setFilterType('All');
    }
  }, [isOpen]);

  useEffect(() => {
    setResults(searchService.search(query, filterType));
    setSelectedIndex(0);
  }, [query, filterType]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : results.length - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (results[selectedIndex]) {
          onNavigate(results[selectedIndex].url);
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex, onNavigate, onClose]);

  if (!isOpen) return null;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Hardware': return <Cpu className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />;
      case 'Software': return <Code2 className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />;
      case 'Story': return <BookOpen className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />;
      case 'Project': return <Layers className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />;
      case 'Doc': return <Sparkles className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />;
      case 'Member': return <User className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />;
      default: return <Box className="w-4 h-4 text-neutral-500" />;
    }
  };

  const categories = ['All', 'Hardware', 'Software', 'Story', 'Project', 'Doc', 'Member'];

  return (
    <div 
      id="command-palette-backdrop"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/40 dark:bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        id="command-palette-modal"
        onClick={e => e.stopPropagation()}
        className="w-full max-w-2xl bg-white/95 dark:bg-neutral-900/95 text-black dark:text-white border border-black/[0.08] dark:border-white/[0.1] rounded-[28px] shadow-2xl overflow-hidden backdrop-blur-3xl flex flex-col max-h-[80vh]"
      >
        {/* Search Bar Header */}
        <div className="flex items-center px-6 py-4 border-b border-black/[0.06] dark:border-white/[0.08] gap-3">
          <Search className="w-5 h-5 text-neutral-400 shrink-0" />
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            placeholder="Search BINZEO universe... (products, hardware, stories, docs, projects)"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full bg-transparent text-base sm:text-lg text-black dark:text-white placeholder-neutral-400 focus:outline-none font-sans"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-neutral-400 hover:text-black dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-neutral-400 bg-black/[0.04] dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.1] rounded-full">
            ESC
          </span>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 px-6 py-2.5 border-b border-black/[0.06] dark:border-white/[0.08] overflow-x-auto no-scrollbar bg-neutral-50/50 dark:bg-neutral-950/50">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilterType(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                filterType === cat
                  ? 'bg-black text-white dark:bg-white dark:text-black font-semibold shadow-xs'
                  : 'text-neutral-500 hover:text-black dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.08]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-3 space-y-1 flex-1 max-h-[420px]">
          {results.length === 0 ? (
            <div className="py-12 text-center text-neutral-400 text-sm font-sans">
              No results found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            results.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  id={`cmd-result-${item.id}`}
                  onClick={() => {
                    onNavigate(item.url);
                    onClose();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between p-3 rounded-2xl cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-black/[0.05] dark:bg-white/[0.1] text-black dark:text-white'
                      : 'hover:bg-black/[0.02] dark:hover:bg-white/[0.04] text-neutral-700 dark:text-neutral-300'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="p-2 rounded-xl bg-black/[0.03] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] shrink-0">
                      {getTypeIcon(item.type)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm truncate text-black dark:text-white">
                          {item.title}
                        </span>
                        {item.badge && (
                          <span className="text-[10px] px-2 py-0.2 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-neutral-500 font-mono shrink-0">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-neutral-400 shrink-0 ml-3">
                    <span className="text-[10px] uppercase tracking-wider font-mono">{item.category}</span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'translate-x-1 text-black dark:text-white' : ''}`} />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-6 py-3 bg-neutral-50 dark:bg-neutral-950 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-[11px] text-neutral-400 font-mono">
          <div className="flex items-center gap-3">
            <span>Use ↑↓ to navigate</span>
            <span>↵ to select</span>
          </div>
          <span>BINZEO Universe v3.4</span>
        </div>
      </div>
    </div>
  );
};
