import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface LightboxPhoto {
  src: string;
  alt: string;
  caption?: string;
  code?: string;
}

interface PhotoLightboxProps {
  photos: LightboxPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
  shouldReduceMotion: boolean;
}

export function PhotoLightbox({
  photos,
  currentIndex,
  onClose,
  onSelectIndex,
  shouldReduceMotion,
}: PhotoLightboxProps) {
  const isOpen = currentIndex !== null && photos.length > 0;
  const activePhoto = isOpen ? photos[currentIndex] : null;
  const canNavigate = photos.length > 1;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && canNavigate) {
        onSelectIndex((currentIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft' && canNavigate) {
        onSelectIndex((currentIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, currentIndex, canNavigate, photos.length, onClose, onSelectIndex]);

  return (
    <AnimatePresence>
      {isOpen && activePhoto && currentIndex !== null && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
          className="fixed inset-0 z-50 bg-ink/95 flex items-center justify-center p-gutter-md md:p-gutter-xl"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption || activePhoto.alt}
          onClick={onClose}
        >
          <motion.div
            key={activePhoto.src}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-surface text-on-surface rounded-xl border-4 border-acid-lime p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm min-w-0">
                {activePhoto.code && (
                  <span className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-ink text-on-ink font-body text-label-sm uppercase whitespace-nowrap">
                    {activePhoto.code}
                  </span>
                )}
                <span className="font-headline text-label-lg md:text-headline-md text-on-surface truncate">
                  {activePhoto.caption || activePhoto.alt}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo viewer"
                className="inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-full bg-ink text-on-ink border-2 border-ink transition-transform duration-button-press ease-button-press hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-electric-violet cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-ink rounded-lg border-2 border-ink overflow-hidden flex items-center justify-center max-h-[70vh]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.caption || activePhoto.alt}
                className="w-full max-h-[70vh] object-contain"
              />
            </div>

            {canNavigate && (
              <div className="flex items-center justify-between gap-gutter-md">
                <button
                  type="button"
                  onClick={() => onSelectIndex((currentIndex - 1 + photos.length) % photos.length)}
                  className="inline-flex items-center gap-2 px-gutter-md py-gutter-sm rounded-full bg-acid-lime text-on-acid-lime border-2 border-ink font-body text-label-sm uppercase transition-transform duration-button-press ease-button-press hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-electric-violet cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <span className="font-body text-label-lg text-on-surface tabular-nums">
                  {currentIndex + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectIndex((currentIndex + 1) % photos.length)}
                  className="inline-flex items-center gap-2 px-gutter-md py-gutter-sm rounded-full bg-acid-lime text-on-acid-lime border-2 border-ink font-body text-label-sm uppercase transition-transform duration-button-press ease-button-press hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-electric-violet cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
