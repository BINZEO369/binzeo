import React from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { contentRepo } from '../repositories/contentRepository';
import { ArrowUpRight } from 'lucide-react';

interface CommunityViewProps {
  onNavigate: (href: string) => void;
}

export const CommunityView: React.FC<CommunityViewProps> = ({ onNavigate }) => {
  const members = contentRepo.getMembers();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'Community' }]} onNavigate={onNavigate} />

      {/* Header */}
      <div className="space-y-6 max-w-4xl">
        <SectionHeading
          number="13"
          category="Global Builder Network"
          title="Community & Creators"
          description="Architects, embedded firmware engineers, industrial designers, and agricultural scientists building the next physical computing paradigm together."
        />
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {members.map(member => (
          <div
            key={member.id}
            onClick={() => onNavigate(`/member/${member.username}`)}
            className="group p-6 sm:p-8 rounded-[28px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] hover:border-black/15 dark:hover:border-white/20 transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col justify-between h-84 cursor-pointer"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-12 h-12 rounded-full object-cover grayscale"
                  />
                  <div>
                    <h3 className="text-base font-normal text-black dark:text-white group-hover:text-neutral-500 transition-colors">
                      {member.name}
                    </h3>
                    <div className="text-xs font-mono text-neutral-400">
                      @{member.username} • {member.role}
                    </div>
                  </div>
                </div>

                <div className="w-7 h-7 rounded-full bg-black/[0.03] dark:bg-white/[0.05] flex items-center justify-center text-neutral-600 dark:text-neutral-300 group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all">
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed line-clamp-3">
                {member.bio}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-black/[0.04] dark:border-white/[0.05] text-xs font-mono">
              <div className="flex flex-wrap gap-1.5">
                {member.badges.map(b => (
                  <span key={b} className="text-[10px] px-2.5 py-1 rounded-full bg-black/[0.02] dark:bg-white/[0.04] text-neutral-600 dark:text-neutral-400 border border-black/[0.04] dark:border-white/[0.06]">
                    {b}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-neutral-400">
                <span>{member.projectsCount} projects</span>
                <span className="text-black dark:text-white">View Profile →</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
