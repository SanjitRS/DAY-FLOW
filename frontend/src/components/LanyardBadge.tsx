import { useState, type KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlipHorizontal2, X } from 'lucide-react';
import type { LanyardEvent } from '../data/events';

interface LanyardBadgeProps {
  event: LanyardEvent;
  index: number;
  isMobile: boolean;
  shouldReduceMotion: boolean;
  onOpenEvent: (targetId: string) => void;
}

export function LanyardBadge({
  event,
  index,
  isMobile,
  shouldReduceMotion,
  onOpenEvent,
}: LanyardBadgeProps) {
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => setFlipped((f) => !f);
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleFlip();
    }
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 180,
        damping: 16,
        delay: shouldReduceMotion ? 0 : index * 0.08,
      }}
      whileHover={shouldReduceMotion || isMobile ? {} : { rotate: index % 2 === 0 ? 3 : -3 }}
      style={{ transformOrigin: 'top center' }}
      className="snap-center shrink-0 w-72 md:w-full flex flex-col items-center"
    >
      {/* Lanyard strap & metal clip */}
      <div
        className={`w-6 h-12 ${event.lanyardClass} border-x-2 border-t-2`}
        aria-hidden="true"
      />
      <div className="w-10 h-4 bg-white rounded-sm border-2 border-white -mt-1 z-10 shadow-[0_2px_8px_rgba(147,51,234,0.45)]" aria-hidden="true" />

      {/* Flip Card Container */}
      <div className="w-full perspective-1000 -mt-1">
        <AnimatePresence mode="wait" initial={false}>
          {!flipped ? (
            <motion.div
              key="front"
              initial={shouldReduceMotion ? { opacity: 1 } : { rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { rotateY: 90, opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              role="button"
              tabIndex={0}
              aria-pressed={flipped}
              aria-label={`${event.name} pass. Press to flip for details.`}
              onClick={handleFlip}
              onKeyDown={handleKeyDown}
              className={`min-h-[280px] ${event.colorClass} rounded-lg border-2 p-gutter-lg flex flex-col justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white`}
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className={`inline-flex items-center px-gutter-md py-gutter-xs rounded-full border-2 font-body font-bold uppercase whitespace-nowrap ${event.tagClass}`}>
                  <span className="text-label-sm">{event.tag}</span>
                </span>
                <FlipHorizontal2 className="w-5 h-5 text-current shrink-0" aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-lg-mobile md:text-headline-md uppercase">
                  {event.name}
                </h3>
                <p className="font-body text-label-sm uppercase opacity-90">Tap pass to flip</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="back"
              initial={shouldReduceMotion ? { opacity: 1 } : { rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { rotateY: -90, opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              onClick={handleFlip}
              className="min-h-[280px] bg-gradient-to-br from-white via-[#faf5ff] to-[#f3e8ff] text-[#15101f] rounded-lg border-2 border-white shadow-[0_14px_34px_rgba(147,51,234,0.32)] p-gutter-lg flex flex-col justify-between cursor-pointer"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-label-sm text-[#5818a8] uppercase">
                    {event.date}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFlip();
                    }}
                    aria-label={`Flip ${event.name} pass back`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full border-2 border-[#5818a8] text-[#5818a8] transition-transform duration-button-press ease-button-press hover:bg-[#f3e8ff] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#9333ea]"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="font-body text-label-sm text-[#15101f] font-bold">
                  {event.venue}
                </p>
                <p className="font-body text-body-md text-[#15101f]/85">{event.highlights}</p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenEvent(event.targetId);
                }}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-[#9333ea] text-white border-2 border-[#5818a8] font-body font-bold transition-transform duration-button-press ease-button-press hover:-translate-y-0.5 hover:bg-[#5818a8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#9333ea] cursor-pointer"
              >
                <span className="text-label-lg whitespace-nowrap">Open event</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
