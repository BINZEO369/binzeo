import React from 'react';
import { MemberProfile } from '../types';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { MapPin, Calendar, ArrowLeft } from 'lucide-react';

interface MemberDetailViewProps {
  member: MemberProfile;
  onNavigate: (href: string) => void;
}

export const MemberDetailView: React.FC<MemberDetailViewProps> = ({
  member,
  onNavigate
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-12">
      <Breadcrumbs
        items={[
          { label: 'Community', href: '/members' },
          { label: member.name }
        ]}
        onNavigate={onNavigate}
      />

      {/* Member Profile Header Card */}
      <div className="p-8 sm:p-12 rounded-[32px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <img
            src={member.avatar}
            alt={member.name}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover grayscale"
          />

          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-4xl font-normal text-black dark:text-white uppercase tracking-tight">
                {member.name}
              </h1>
              <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-black/[0.03] dark:bg-white/[0.05] text-neutral-700 dark:text-neutral-300 border border-black/[0.04] dark:border-white/[0.06]">
                {member.role}
              </span>
            </div>

            <div className="text-xs sm:text-sm font-mono text-neutral-400 flex flex-wrap items-center gap-4">
              <span>@{member.username}</span>
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {member.location}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Joined {member.joinedDate}</span>
            </div>
          </div>
        </div>

        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed pt-2">
          {member.bio}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {member.badges.map(b => (
            <span key={b} className="text-xs font-mono px-3 py-1 rounded-full bg-black/[0.02] dark:bg-white/[0.04] text-neutral-700 dark:text-neutral-300 border border-black/[0.04] dark:border-white/[0.06]">
              {b}
            </span>
          ))}
        </div>
      </div>

      {/* Stats Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
        <div className="p-6 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] text-center space-y-1 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="text-[11px] font-mono text-neutral-400 uppercase">Ecosystem Projects</div>
          <div className="text-3xl font-tech text-black dark:text-white mt-1">
            {member.projectsCount}
          </div>
        </div>

        <div className="p-6 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] text-center space-y-1 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="text-[11px] font-mono text-neutral-400 uppercase">Code Contributions</div>
          <div className="text-3xl font-tech text-black dark:text-white mt-1">
            {member.contributions}
          </div>
        </div>

        <div className="p-6 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] text-center space-y-1 col-span-2 sm:col-span-1 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="text-[11px] font-mono text-neutral-400 uppercase">Reputation Tier</div>
          <div className="text-xl font-tech text-black dark:text-white mt-1">
            Core Architect
          </div>
        </div>
      </div>
    </div>
  );
};
