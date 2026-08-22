import React, { useState } from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { GlassButton } from '../components/glass/GlassButton';
import { contentRepo } from '../repositories/contentRepository';
import { ChevronDown, ChevronUp, Send, CheckCircle2, MessageSquare } from 'lucide-react';

interface SupportViewProps {
  onNavigate: (href: string) => void;
}

export const SupportView: React.FC<SupportViewProps> = ({ onNavigate }) => {
  const faqs = contentRepo.getFaqs();
  const [openFaq, setOpenFaq] = useState<string | null>(faqs[0]?.id || null);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ticketSubject && ticketMessage) {
      setSubmitted(true);
      setTimeout(() => {
        setTicketSubject('');
        setTicketMessage('');
      }, 1000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'Support' }]} onNavigate={onNavigate} />

      {/* Header */}
      <div className="space-y-6">
        <SectionHeading
          number="14"
          category="Engineering Support"
          title="Support Center"
          description="Access diagnostic guides, troubleshooting workflows, and open direct technical support requests with BINZEO hardware engineers."
        />
      </div>

      {/* FAQs Accordion */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            FREQUENTLY ANSWERED INQUIRIES
          </span>
        </div>

        <div className="space-y-3">
          {faqs.map(faq => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-[20px] border border-black/[0.05] dark:border-white/[0.06] bg-white dark:bg-[#121212] overflow-hidden transition-all shadow-[0_4px_24px_rgba(0,0,0,0.02)]"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between font-normal text-sm sm:text-base text-black dark:text-white cursor-pointer"
                >
                  <span>{faq.question}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-neutral-400" /> : <ChevronDown className="w-4 h-4 text-neutral-400" />}
                </button>

                {isOpen && (
                  <div className="p-5 pt-0 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed border-t border-black/[0.04] dark:border-white/[0.05]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Direct Ticket Dispatch Form */}
      <div className="p-8 sm:p-10 rounded-[32px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-3 pb-3 border-b border-black/[0.04] dark:border-white/[0.05]">
          <MessageSquare className="w-4 h-4 text-black dark:text-white" />
          <h3 className="text-lg font-normal text-black dark:text-white uppercase tracking-tight">
            Submit Hardware Diagnostic Ticket
          </h3>
        </div>

        {submitted ? (
          <div className="p-6 rounded-[20px] bg-[#f8f8f7] dark:bg-neutral-900 border border-black/[0.04] dark:border-white/[0.05] text-black dark:text-white space-y-2 text-center">
            <CheckCircle2 className="w-6 h-6 text-black dark:text-white mx-auto" />
            <div className="font-medium text-sm">Engineering Ticket Dispatched</div>
            <p className="text-xs text-neutral-500 font-mono">
              A BINZEO field engineer will review your telemetry logs and reply within 4 business hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-neutral-400 uppercase mb-1.5">
                Subject / Hardware Serial
              </label>
              <input
                type="text"
                required
                value={ticketSubject}
                onChange={(e) => setTicketSubject(e.target.value)}
                placeholder="e.g. Core Controller CX-1 CAN bus parity timeout"
                className="w-full px-4 py-2.5 rounded-[14px] bg-[#f8f8f7] dark:bg-neutral-900 border border-black/[0.04] dark:border-white/[0.05] text-xs font-mono text-black dark:text-white placeholder:text-neutral-400 outline-none focus:border-black/20 dark:focus:border-white/20"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-neutral-400 uppercase mb-1.5">
                Diagnostic Description &amp; Telemetry
              </label>
              <textarea
                required
                rows={4}
                value={ticketMessage}
                onChange={(e) => setTicketMessage(e.target.value)}
                placeholder="Describe your wiring topology, firmware version, and observed behavior..."
                className="w-full px-4 py-2.5 rounded-[14px] bg-[#f8f8f7] dark:bg-neutral-900 border border-black/[0.04] dark:border-white/[0.05] text-xs font-mono text-black dark:text-white placeholder:text-neutral-400 outline-none focus:border-black/20 dark:focus:border-white/20"
              />
            </div>

            <GlassButton
              type="submit"
              variant="primary"
              size="md"
              icon={<Send className="w-4 h-4" />}
            >
              Dispatch Diagnostic Request
            </GlassButton>
          </form>
        )}
      </div>
    </div>
  );
};
