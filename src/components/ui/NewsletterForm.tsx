import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { GlassButton } from '../glass/GlassButton';

interface NewsletterFormProps {
  className?: string;
  variant?: 'minimal' | 'compact' | 'full';
}

export const NewsletterForm: React.FC<NewsletterFormProps> = ({
  className = '',
  variant = 'full'
}) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    // Simulate high-speed resilient subscriber registration
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 700);
  };

  return (
    <div className={`relative ${className}`}>
      {status === 'success' ? (
        <div className="p-6 rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/[0.08] text-black dark:text-white flex items-center gap-3.5 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          <div>
            <div className="font-semibold text-sm">Welcome to the BINZEO Dispatch</div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 font-sans">
              You are now subscribed to ecosystem engineering dispatches, silicon teardowns, and architecture updates.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {variant === 'full' && (
            <div className="space-y-2 mb-4">
              <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-500 font-semibold">
                DISPATCH &amp; INTELLIGENCE
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black dark:text-white">
                Stay close to what comes next.
              </h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Quarterly engineering journals, silicon teardowns, and architecture updates.
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2 max-w-md">
            <div className="relative flex-1">
              <input
                id="newsletter-email-input"
                type="email"
                placeholder="developer@ecosystem.io"
                value={email}
                onChange={e => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                disabled={status === 'loading'}
                className="w-full px-4 py-2.5 rounded-full bg-neutral-100 dark:bg-neutral-850 border border-black/[0.06] dark:border-white/[0.08] text-sm text-black dark:text-white placeholder-neutral-400 focus:outline-none focus:border-black dark:focus:border-white transition-all font-sans"
              />
            </div>
            <GlassButton
              type="submit"
              variant="primary"
              size="md"
              disabled={status === 'loading'}
              icon={status === 'loading' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ArrowRight className="w-3.5 h-3.5" />}
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
            </GlassButton>
          </div>

          {status === 'error' && (
            <div className="flex items-center gap-1.5 text-xs text-rose-500 font-mono">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="text-[10px] text-neutral-400 font-mono">
            Zero spam. Cryptographically protected subscription.
          </div>
        </form>
      )}
    </div>
  );
};
