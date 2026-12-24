import { motion } from 'framer-motion';
import type { ResultItem } from '../data/events';

interface WinnersStageProps {
  results: ResultItem[];
  shouldReduceMotion: boolean;
}

export function WinnersStage({ results, shouldReduceMotion }: WinnersStageProps) {
  // Show only when real results are provided
  if (!results || results.length === 0) return null;

  return (
    <section
      aria-label="Winners stage"
      className="bg-electric-violet text-on-electric-violet py-section px-page-margin border-t-4 border-ink"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-gutter-xl">
        <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-center">
          Winners&apos; Stage
        </h2>
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg w-full items-end"
        >
          {results.map((item) => (
            <div
              key={item.rank}
              className="bg-surface text-on-surface rounded-lg border-2 border-ink p-gutter-lg flex flex-col gap-gutter-xs"
            >
              <span className="font-body text-label-sm uppercase">{item.rank}</span>
              <h3 className="font-headline text-headline-md">{item.team}</h3>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
