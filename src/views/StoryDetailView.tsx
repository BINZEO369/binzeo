import React, { useState, useEffect } from 'react';
import { Article } from '../types';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { contentRepo } from '../repositories/contentRepository';
import { Share2, ArrowRight, ArrowUpRight } from 'lucide-react';

interface StoryDetailViewProps {
  article: Article;
  onNavigate: (href: string) => void;
}

export const StoryDetailView: React.FC<StoryDetailViewProps> = ({
  article,
  onNavigate
}) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const related = contentRepo.getArticles().filter(a => a.id !== article.id).slice(0, 2);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-12">
      {/* Fixed Minimal Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-0.5 z-50 bg-black/[0.04] dark:bg-white/[0.05]">
        <div 
          className="h-full bg-black dark:bg-white transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <Breadcrumbs
        items={[
          { label: 'Stories', href: '/stories' },
          { label: article.title }
        ]}
        onNavigate={onNavigate}
      />

      {/* Article Header */}
      <div className="space-y-6">
        <div className="flex items-center gap-2.5">
          <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-black/[0.03] dark:bg-white/[0.05] text-neutral-600 dark:text-neutral-300 border border-black/[0.04] dark:border-white/[0.06]">
            {article.category}
          </span>
          <span className="text-xs font-mono text-neutral-400">
            {article.publishedAt} • {article.readingTime}
          </span>
        </div>

        <h1 className="clamp-section font-normal tracking-tight text-black dark:text-white uppercase leading-none">
          {article.title}
        </h1>

        <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 font-sans font-normal leading-relaxed">
          {article.excerpt}
        </p>

        {/* Author Bio Bar */}
        <div className="p-4 rounded-[20px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] flex items-center justify-between shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-3.5">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-10 h-10 rounded-full object-cover grayscale"
            />
            <div>
              <div className="font-medium text-sm text-black dark:text-white">
                {article.author.name}
              </div>
              <div className="text-xs text-neutral-400 font-mono">
                {article.author.role}
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigator.clipboard.writeText(window.location.href)}
            className="p-2 rounded-full bg-black/[0.03] dark:bg-white/[0.05] text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
            title="Copy link"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hero Cover Image */}
      <div className="relative aspect-[16/9] rounded-[28px] overflow-hidden bg-neutral-100 dark:bg-neutral-800 border border-black/[0.05] dark:border-white/[0.06]">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Pull Quote Editorial Callout */}
      {article.pullQuote && (
        <div className="my-10 p-8 sm:p-10 rounded-[24px] bg-[#f8f8f7] dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-2">
          <div className="text-xl sm:text-2xl font-editorial italic font-normal leading-relaxed text-black dark:text-white">
            "{article.pullQuote}"
          </div>
        </div>
      )}

      {/* Article Markdown/Rich Body */}
      <div className="space-y-6 text-base sm:text-lg leading-relaxed font-sans text-neutral-700 dark:text-neutral-300">
        {article.content.split('\n\n').map((paragraph, idx) => {
          if (paragraph.startsWith('## ')) {
            return (
              <h2 key={idx} className="text-2xl sm:text-3xl font-normal text-black dark:text-white pt-6 tracking-tight">
                {paragraph.replace('## ', '')}
              </h2>
            );
          }
          if (paragraph.startsWith('```')) {
            return (
              <pre key={idx} className="p-4 sm:p-6 rounded-[20px] bg-neutral-950 text-neutral-200 font-mono text-xs overflow-x-auto">
                <code>{paragraph.replace(/```/g, '')}</code>
              </pre>
            );
          }
          return <p key={idx}>{paragraph}</p>;
        })}
      </div>

      {/* Tags */}
      <div className="pt-8 border-t border-black/[0.04] dark:border-white/[0.05] flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-neutral-400 mr-2 uppercase">Topics:</span>
        {article.tags.map(tag => (
          <span key={tag} className="text-xs font-mono px-3 py-1 rounded-full bg-black/[0.02] dark:bg-white/[0.04] border border-black/[0.04] dark:border-white/[0.06] text-neutral-600 dark:text-neutral-300">
            #{tag}
          </span>
        ))}
      </div>

      {/* Related Articles */}
      <div className="space-y-6 pt-10 border-t border-black/[0.04] dark:border-white/[0.05]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            RELATED DISPATCHES
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {related.map(rel => (
            <div
              key={rel.id}
              onClick={() => onNavigate(`/stories/${rel.slug}`)}
              className="group p-6 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] hover:border-black/15 dark:hover:border-white/20 transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.02)] cursor-pointer flex flex-col justify-between h-44"
            >
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono text-neutral-400">{rel.category}</span>
                <h4 className="font-normal text-base text-black dark:text-white group-hover:text-neutral-500 transition-colors line-clamp-2">
                  {rel.title}
                </h4>
              </div>
              <div className="flex items-center justify-between text-xs font-mono text-black dark:text-white">
                <span>Read Story</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
