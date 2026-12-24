import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Zap } from 'lucide-react';

export interface ClaimedPass {
  name: string;
  usn: string;
  track: string;
  passCode: string;
  claimedAt: string;
}

const TRACKS = ['Data & Analytics', 'Build & Dev', 'Design & Media', 'Event Crew'];

interface JoinPassModalProps {
  isOpen: boolean;
  onClose: () => void;
  claimedPass: ClaimedPass | null;
  onClaimPass: (pass: ClaimedPass) => void;
  onResetPass: () => void;
  shouldReduceMotion: boolean;
}

export function JoinPassModal({
  isOpen,
  onClose,
  claimedPass,
  onClaimPass,
  onResetPass,
  shouldReduceMotion,
}: JoinPassModalProps) {
  const [name, setName] = useState(claimedPass?.name ?? '');
  const [usn, setUsn] = useState(claimedPass?.usn ?? '');
  const [track, setTrack] = useState(claimedPass?.track ?? TRACKS[0]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError('Enter your name to reserve a pass.');
      return;
    }
    setError('');
    const suffix = Math.floor(1000 + Math.random() * 9000);
    onClaimPass({
      name: trimmedName,
      usn: usn.trim().toUpperCase(),
      track,
      passCode: `DWZ-${suffix}`,
      claimedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="join-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
          className="fixed inset-0 z-50 bg-ink/85 flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-label="Claim your DataWiz NMIT pass"
          onClick={onClose}
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-surface text-on-surface rounded-xl border-4 border-ink p-gutter-lg flex flex-col gap-gutter-lg"
          >
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-1">
                <span className="font-body text-label-sm uppercase text-electric-violet">
                  DataWiz • NMIT
                </span>
                <h3 className="font-headline text-headline-md uppercase">
                  {claimedPass ? 'Your Event Pass' : 'Claim Your Pass'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close pass modal"
                className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full border-2 border-ink text-on-surface hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-electric-violet cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {claimedPass ? (
              <div className="flex flex-col gap-gutter-md">
                <div className="bg-acid-lime text-on-acid-lime rounded-lg border-2 border-ink p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-body text-label-sm uppercase">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Reserved
                    </span>
                    <span className="font-body text-label-sm tabular-nums uppercase">
                      {claimedPass.passCode}
                    </span>
                  </div>
                  <p className="font-headline text-headline-lg-mobile uppercase break-words">
                    {claimedPass.name}
                  </p>
                  <p className="font-body text-body-md">
                    {claimedPass.track}
                    {claimedPass.usn ? ` · ${claimedPass.usn}` : ''}
                  </p>
                  <p className="font-body text-label-sm uppercase pt-gutter-xs border-t-2 border-ink/20">
                    Saved locally · {claimedPass.claimedAt}
                  </p>
                </div>

                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-full bg-ink text-on-ink border-2 border-ink font-body text-label-lg cursor-pointer hover:-translate-y-0.5 transition-transform duration-button-press"
                  >
                    Done
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetPass();
                      setName('');
                      setUsn('');
                    }}
                    className="inline-flex items-center justify-center px-gutter-md py-gutter-md rounded-full bg-surface text-on-surface border-2 border-ink font-body text-label-sm uppercase cursor-pointer hover:bg-surface-muted transition-colors"
                  >
                    Reset
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="dw-name" className="font-body text-label-sm uppercase">
                    Full Name
                  </label>
                  <input
                    id="dw-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Your name"
                    className="w-full px-gutter-md py-gutter-sm rounded-md border-2 border-ink bg-surface text-on-surface font-body text-body-md focus:outline-none focus:ring-4 focus:ring-electric-violet/40"
                  />
                  {error && (
                    <p className="font-body text-label-sm text-hot-coral">{error}</p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="dw-usn" className="font-body text-label-sm uppercase">
                    NMIT USN (Optional)
                  </label>
                  <input
                    id="dw-usn"
                    type="text"
                    value={usn}
                    onChange={(e) => setUsn(e.target.value)}
                    placeholder="1NT23..."
                    className="w-full px-gutter-md py-gutter-sm rounded-md border-2 border-ink bg-surface text-on-surface font-body text-body-md uppercase focus:outline-none focus:ring-4 focus:ring-electric-violet/40"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="font-body text-label-sm uppercase">Track</span>
                  <div className="grid grid-cols-2 gap-gutter-sm">
                    {TRACKS.map((option) => {
                      const active = track === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setTrack(option)}
                          className={`px-gutter-sm py-gutter-sm rounded-md border-2 border-ink font-body text-label-sm text-center whitespace-nowrap truncate transition-colors cursor-pointer ${
                            active
                              ? 'bg-electric-violet text-on-electric-violet'
                              : 'bg-surface-muted text-on-surface-muted hover:bg-acid-lime hover:text-on-acid-lime'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-ink text-on-ink border-2 border-ink font-body text-label-lg transition-transform duration-button-press ease-button-press hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-electric-violet cursor-pointer"
                >
                  <Zap className="w-4 h-4" aria-hidden="true" />
                  <span>Claim Pass</span>
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
