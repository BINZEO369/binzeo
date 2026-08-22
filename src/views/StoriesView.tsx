import React, { useState } from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { EditorialCard } from '../components/ui/EditorialCard';
import { GlassTabs } from '../components/glass/GlassTabs';
import { contentRepo } from '../repositories/contentRepository';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface StoriesViewProps {
  onNavigate: (href: string) => void;
}

export const StoriesView: React.FC<StoriesViewProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const articles = contentRepo.getArticles();

  const categories = [
    { id: 'All', label: 'All Articles', count: articles.length },
    { id: 'Engineering', label: 'Engineering' },
    { id: 'Philosophy', label: 'Philosophy' },
    { id: 'Architecture', label: 'Architecture' }
  ];

  const filtered = activeCategory === 'All'
    ? articles
    : articles.filter(a => a.category === activeCategory);

  const featured = articles.find(a => a.featured) || articles[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'Stories' }]} onNavigate={onNavigate} />

      {/* Header */}
      <div className="space-y-6 max-w-4xl">
        <SectionHeading
          number="10"
          category="Journal & Dispatches"
          title="Editorial Stories"
          description="In-depth architectural investigations, engineering post-mortems, design manifestos, and research papers from BINZEO creators."
        />
      </div>

      {/* Featured Editorial Story */}
      {featured && (
        <div
          onClick={() => onNavigate(`/stories/${featured.slug}`)}
          className="group rounded-[32px] overflow-hidden bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] hover:border-black/15 dark:hover:border-white/20 transition-all duration-500 shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] grid grid-cols-1 lg:grid-cols-12 cursor-pointer"
        >
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-neutral-100 dark:bg-neutral-800">
            <img
              src={featured.coverImage}
              alt={featured.title}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4">
              <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md text-neutral-800 dark:text-neutral-200 border border-black/[0.04] dark:border-white/[0.08]">
                Featured Journal
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                <span>{featured.publishedAt}</span>
                <span>•</span>
                <span>{featured.readingTime}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-normal text-black dark:text-white tracking-tight leading-snug group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                {featured.title}
              </h2>

              <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed line-clamp-3">
                {featured.excerpt}
              </p>
            </div>

            <div className="pt-6 border-t border-black/[0.04] dark:border-white/[0.05] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={featured.author.avatar}
                  alt={featured.author.name}
                  className="w-8 h-8 rounded-full object-cover grayscale"
                />
                <div className="text-xs font-mono">
                  <div className="text-black dark:text-white font-medium">{featured.author.name}</div>
                  <div className="text-neutral-400 text-[10px]">{featured.author.role}</div>
                </div>
              </div>

              <div className="w-8 h-8 rounded-full bg-black/[0.03] dark:bg-white/[0.05] flex items-center justify-center text-neutral-600 dark:text-neutral-300 group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex justify-start">
        <GlassTabs
          tabs={categories}
          activeTab={activeCategory}
          onChange={setActiveCategory}
        />
      </div>

      {/* Grid of Stories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filtered.map(art => (
          <EditorialCard
            key={art.id}
            title={art.title}
            category={art.category}
            date={art.publishedAt}
            readingTime={art.readingTime}
            excerpt={art.excerpt}
            coverImage={art.coverImage}
            author={art.author}
            onClick={() => onNavigate(`/stories/${art.slug}`)}
          />
        ))}
      </div>
    </div>
  );
};
