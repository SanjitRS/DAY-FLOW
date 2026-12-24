/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, RotateCcw, Zap } from 'lucide-react';
import {
  POLAROIDS,
  LANYARD_EVENTS,
  ODOO_SCENES,
  WIZALYSE_PHOTOS,
  REAL_RESULTS,
} from './data/events';
import { ChunkyBurst } from './components/ChunkyBurst';
import { LanyardBadge } from './components/LanyardBadge';
import { WinnersStage } from './components/WinnersStage';
import { ResilientImage } from './components/ResilientImage';
import { PhotoLightbox, type LightboxPhoto } from './components/PhotoLightbox';
import { JoinPassModal, type ClaimedPass } from './components/JoinPassModal';

const PASS_STORAGE_KEY = 'datawiz_nmit_claimed_pass_v1';

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return isMobile;
}

function loadClaimedPass(): ClaimedPass | null {
  try {
    const raw = localStorage.getItem(PASS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ClaimedPass>;
    if (parsed && typeof parsed.name === 'string' && typeof parsed.passCode === 'string') {
      return {
        name: parsed.name,
        usn: typeof parsed.usn === 'string' ? parsed.usn : '',
        track: typeof parsed.track === 'string' ? parsed.track : 'Data & Analytics',
        passCode: parsed.passCode,
        claimedAt: typeof parsed.claimedAt === 'string' ? parsed.claimedAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const isMobile = useIsMobile();
  const shouldReduceMotion = Boolean(useReducedMotion());

  const [activeScene, setActiveScene] = useState(0);
  const [stackIndex, setStackIndex] = useState(0);
  const [polaroidOrder, setPolaroidOrder] = useState<string[]>(() =>
    POLAROIDS.map((p) => p.id),
  );
  const [hasDraggedPolaroid, setHasDraggedPolaroid] = useState(false);
  const [polaroidResetKey, setPolaroidResetKey] = useState(0);

  const [lightboxState, setLightboxState] = useState<{
    photos: LightboxPhoto[];
    index: number;
  } | null>(null);

  const [claimedPass, setClaimedPass] = useState<ClaimedPass | null>(() => loadClaimedPass());
  const [joinModalOpen, setJoinModalOpen] = useState(false);

  const heroRef = useRef<HTMLElement>(null);

  const scrollToSection = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    },
    [shouldReduceMotion],
  );

  const nextPhoto = () => setStackIndex((i) => (i + 1) % WIZALYSE_PHOTOS.length);
  const prevPhoto = () =>
    setStackIndex((i) => (i - 1 + WIZALYSE_PHOTOS.length) % WIZALYSE_PHOTOS.length);

  const bringPolaroidToFront = (id: string) => {
    setPolaroidOrder((prev) => [...prev.filter((item) => item !== id), id]);
  };

  const resetPolaroids = () => {
    setPolaroidOrder(POLAROIDS.map((p) => p.id));
    setHasDraggedPolaroid(false);
    setPolaroidResetKey((k) => k + 1);
  };

  const handleClaimPass = (pass: ClaimedPass) => {
    setClaimedPass(pass);
    try {
      localStorage.setItem(PASS_STORAGE_KEY, JSON.stringify(pass));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  };

  const handleResetPass = () => {
    setClaimedPass(null);
    try {
      localStorage.removeItem(PASS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const openLightbox = (photos: LightboxPhoto[], index: number) => {
    setLightboxState({ photos, index });
  };

  const currentOdooScene = ODOO_SCENES[activeScene];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        {/* Compact Festival Top Bar */}
        <header className="bg-electric-violet text-on-electric-violet border-b-4 border-ink px-page-margin py-gutter-md">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-gutter-md">
            <button
              type="button"
              onClick={() => scrollToSection('opening-stage')}
              className="font-headline text-headline-md uppercase tracking-tight whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-surface rounded-sm"
            >
              DATAWIZ • NMIT
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('lanyard-wall')}
              className="inline-flex items-center shrink-0 px-gutter-md py-gutter-xs rounded-full bg-acid-lime text-on-acid-lime border-2 border-ink font-body font-bold uppercase whitespace-nowrap cursor-pointer transition-transform duration-button-press ease-button-press hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-surface"
            >
              <span className="text-label-sm">Events Pass</span>
            </button>
          </div>
        </header>

        <main className="flex-1 flex flex-col">
          {/* 1. OPENING: Electric Violet + "WE WERE THERE." + Draggable Polaroids */}
          <section
            id="opening-stage"
            ref={heroRef}
            className="relative bg-electric-violet text-on-electric-violet py-section px-page-margin overflow-hidden border-b-4 border-ink"
          >
            <div className="max-w-7xl mx-auto relative min-h-[520px] md:min-h-[640px] flex flex-col justify-center items-center gap-gutter-xl">
              <ChunkyBurst className="w-16 h-16 text-acid-lime self-start" />

              <h1 className="font-headline text-display-xl-mobile md:text-display-xl uppercase text-center text-balance z-10 w-full">
                WE WERE THERE.
              </h1>

              <div className="flex flex-col items-center gap-gutter-sm z-10">
                <p className="font-body text-body-lg text-center max-w-md">
                  <span className="hidden md:inline">
                    DataWiz NMIT moments. Drag the polaroids around.
                  </span>
                  <span className="md:hidden">DataWiz NMIT moments. Swipe the polaroids.</span>
                </p>
                {hasDraggedPolaroid && !isMobile && (
                  <button
                    type="button"
                    onClick={resetPolaroids}
                    className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-surface text-on-surface border-2 border-ink font-body text-label-sm uppercase cursor-pointer transition-transform duration-button-press ease-button-press hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-acid-lime"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset Polaroids</span>
                  </button>
                )}
              </div>

              {/* Desktop: scattered draggable polaroids | Mobile: horizontal swipeable carousel, drag off */}
              <div
                key={polaroidResetKey}
                className="w-full flex md:block gap-gutter-md overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-gutter-sm z-20"
              >
                {POLAROIDS.map((item) => {
                  const zIndex = 20 + polaroidOrder.indexOf(item.id);
                  return (
                    <motion.figure
                      key={item.id}
                      drag={!isMobile && !shouldReduceMotion}
                      dragConstraints={heroRef}
                      dragElastic={0.15}
                      onPointerDown={() => bringPolaroidToFront(item.id)}
                      onDragStart={() => {
                        bringPolaroidToFront(item.id);
                        setHasDraggedPolaroid(true);
                      }}
                      whileDrag={{ scale: 1.05, zIndex: 40 }}
                      initial={shouldReduceMotion ? { rotate: 0 } : { rotate: item.rotate }}
                      style={
                        !isMobile
                          ? { position: 'absolute', zIndex, ...item.desktopStyle }
                          : undefined
                      }
                      onDoubleClick={() =>
                        openLightbox(
                          POLAROIDS.map((p) => ({
                            src: p.src,
                            alt: p.alt,
                            caption: p.caption,
                          })),
                          POLAROIDS.findIndex((p) => p.id === item.id),
                        )
                      }
                      className={`snap-center shrink-0 w-52 md:w-56 bg-surface text-on-surface rounded-md border-2 border-ink p-gutter-sm flex flex-col gap-gutter-xs ${
                        !isMobile ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                      }`}
                    >
                      <ResilientImage
                        src={item.src}
                        alt={item.alt}
                        fallbackLabel={item.caption}
                        draggable={false}
                        className="w-full h-40 object-cover rounded-sm border border-ink pointer-events-none"
                      />
                      <figcaption className="font-body text-label-sm text-on-surface uppercase">
                        {item.caption}
                      </figcaption>
                    </motion.figure>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 2. LANYARD WALL: Drop-in, hover sway, click to flip */}
          <section
            id="lanyard-wall"
            className="bg-electric-violet text-on-electric-violet py-section px-page-margin border-b-4 border-ink"
          >
            <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
                <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-balance">
                  All-Access Wall
                </h2>
                <p className="font-body text-body-lg max-w-sm">
                  Flip any lanyard pass for venue and highlights.
                </p>
              </div>

              {/* Mobile: horizontal swipeable carousel | Desktop: 4-col grid */}
              <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-gutter-md">
                {LANYARD_EVENTS.map((ev, idx) => (
                  <LanyardBadge
                    key={ev.id}
                    event={ev}
                    index={idx}
                    isMobile={isMobile}
                    shouldReduceMotion={shouldReduceMotion}
                    onOpenEvent={scrollToSection}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* 3. ODOO × NMIT SPOTLIGHT: Full-screen auditorium + 3 scroll/interactive scenes */}
          <section
            id="spotlight-odoo"
            className="bg-ink text-on-ink py-section px-page-margin border-b-4 border-ink"
          >
            <div className="max-w-7xl mx-auto flex flex-col gap-gutter-xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
                <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase">
                  ODOO × NMIT
                </h2>

                <div
                  className="flex flex-wrap items-center gap-gutter-sm"
                  role="tablist"
                  aria-label="ODOO × NMIT scenes"
                >
                  {ODOO_SCENES.map((scene, idx) => {
                    const isActive = activeScene === idx;
                    return (
                      <button
                        key={scene.id}
                        role="tab"
                        aria-selected={isActive}
                        type="button"
                        onClick={() => setActiveScene(idx)}
                        className={`px-gutter-md py-gutter-sm rounded-full border-2 border-ink font-body font-bold transition-transform duration-button-press ease-button-press cursor-pointer hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-acid-lime whitespace-nowrap ${
                          isActive
                            ? 'bg-acid-lime text-on-acid-lime'
                            : 'bg-surface text-on-surface'
                        }`}
                      >
                        <span className="text-label-sm">{scene.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Scene Stage */}
              <div className="bg-electric-violet text-on-electric-violet rounded-xl border-4 border-acid-lime p-gutter-lg flex flex-col gap-gutter-lg">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentOdooScene.id}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                    className="flex flex-col gap-gutter-lg"
                  >
                    <div
                      className={`grid gap-gutter-md ${
                        currentOdooScene.images.length > 1
                          ? 'grid-cols-1 md:grid-cols-2'
                          : 'grid-cols-1'
                      }`}
                    >
                      {currentOdooScene.images.map((img, imgIdx) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => openLightbox(currentOdooScene.images, imgIdx)}
                          aria-label={`Inspect ${img.alt}`}
                          className="group block w-full rounded-lg overflow-hidden border-2 border-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-acid-lime cursor-pointer"
                        >
                          <ResilientImage
                            src={img.src}
                            alt={img.alt}
                            fallbackLabel={img.caption || currentOdooScene.label}
                            className="w-full h-72 md:h-96 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
                      <p className="font-headline text-headline-md text-pretty">
                        {currentOdooScene.line}
                      </p>
                      <span className="inline-flex items-center self-start px-gutter-md py-gutter-xs rounded-full bg-ink text-on-ink border-2 border-ink font-body font-bold uppercase whitespace-nowrap">
                        <span className="text-label-sm">{currentOdooScene.code}</span>
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* 4. WIZALYSE SPOTLIGHT: Hot coral block + giant type + swipeable photo stack */}
          <section
            id="spotlight-wizalyse"
            className="bg-hot-coral text-on-hot-coral py-section px-page-margin border-b-4 border-ink"
          >
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
                <span className="inline-flex items-center self-start px-gutter-md py-gutter-xs rounded-full bg-ink text-on-ink border-2 border-ink font-body font-bold uppercase whitespace-nowrap">
                  <span className="text-label-sm">NMIT Spotlight</span>
                </span>

                <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-hot-coral">
                  WIZALYSE
                </h2>

                <p className="font-body text-body-lg text-on-hot-coral max-w-sm">
                  Data stories pitched live on stage. Swipe the stack.
                </p>

                <div className="flex items-center gap-gutter-md">
                  <button
                    type="button"
                    onClick={prevPhoto}
                    aria-label="Previous Wizalyse photo"
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface text-on-surface border-2 border-ink transition-transform duration-button-press ease-button-press hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink cursor-pointer"
                  >
                    <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={nextPhoto}
                    aria-label="Next Wizalyse photo"
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface text-on-surface border-2 border-ink transition-transform duration-button-press ease-button-press hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink cursor-pointer"
                  >
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <span className="font-body text-label-lg text-on-hot-coral tabular-nums">
                    {stackIndex + 1} / {WIZALYSE_PHOTOS.length}
                  </span>
                </div>
              </div>

              {/* Swipeable Photo Stack */}
              <div className="lg:col-span-6 flex justify-center">
                <div className="relative w-full max-w-sm h-[420px]">
                  <AnimatePresence mode="popLayout">
                    {WIZALYSE_PHOTOS.map((photo, idx) => {
                      const offset =
                        (idx - stackIndex + WIZALYSE_PHOTOS.length) % WIZALYSE_PHOTOS.length;
                      if (offset > 2) return null;
                      const isTop = offset === 0;
                      return (
                        <motion.figure
                          key={photo.id}
                          style={{ zIndex: 30 - offset * 10 }}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { scale: 0.94, y: 16, opacity: 0.8 }
                          }
                          animate={{
                            scale: 1 - offset * 0.05,
                            y: offset * 14,
                            rotate: offset === 0 ? 0 : offset === 1 ? 3 : -3,
                            opacity: 1,
                          }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { x: 220, opacity: 0, rotate: 8 }
                          }
                          drag={isTop && !shouldReduceMotion ? 'x' : false}
                          dragConstraints={{ left: 0, right: 0 }}
                          onDragEnd={(_e, info) => {
                            if (Math.abs(info.offset.x) > 70) {
                              if (info.offset.x > 0) nextPhoto();
                              else prevPhoto();
                            }
                          }}
                          onClick={isTop ? nextPhoto : undefined}
                          className={`absolute inset-0 bg-surface text-on-surface rounded-lg border-2 border-ink p-gutter-md flex flex-col justify-between gap-gutter-sm ${
                            isTop ? 'cursor-grab active:cursor-grabbing' : ''
                          }`}
                        >
                          <ResilientImage
                            src={photo.src}
                            alt={photo.alt}
                            fallbackLabel={photo.caption}
                            draggable={false}
                            className="w-full h-80 object-cover rounded-md border border-ink pointer-events-none"
                          />
                          <figcaption className="font-body text-label-lg text-on-surface uppercase">
                            {photo.caption}
                          </figcaption>
                        </motion.figure>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>

          {/* 5. WINNERS' STAGE: Rendered only when real results are provided */}
          <WinnersStage results={REAL_RESULTS} shouldReduceMotion={shouldReduceMotion} />

          {/* 6. ENDING: Acid lime block, "Next one's on us. Join DataWiz.", big button */}
          <section
            id="join-stage"
            className="bg-acid-lime text-on-acid-lime py-section px-page-margin"
          >
            <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-gutter-xl">
              <ChunkyBurst className="w-16 h-16 text-hot-coral" />

              <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-balance text-on-acid-lime">
                Next one&apos;s on us. Join DataWiz.
              </h2>

              <button
                type="button"
                onClick={() => setJoinModalOpen(true)}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-lg rounded-full bg-ink text-on-ink border-2 border-ink font-body font-bold transition-transform duration-button-press ease-button-press hover:-translate-y-0.5 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-electric-violet cursor-pointer"
              >
                <Zap className="w-6 h-6 shrink-0" aria-hidden="true" />
                <span className="font-headline text-headline-md">
                  {claimedPass ? 'Pass Claimed • See You at NMIT' : 'Join DataWiz'}
                </span>
              </button>
            </div>
          </section>
        </main>

        {/* Fullscreen Photo Lightbox */}
        <PhotoLightbox
          photos={lightboxState?.photos ?? []}
          currentIndex={lightboxState?.index ?? null}
          onClose={() => setLightboxState(null)}
          onSelectIndex={(index) =>
            setLightboxState((prev) => (prev ? { ...prev, index } : null))
          }
          shouldReduceMotion={shouldReduceMotion}
        />

        {/* Pass Claim Modal */}
        <JoinPassModal
          isOpen={joinModalOpen}
          onClose={() => setJoinModalOpen(false)}
          claimedPass={claimedPass}
          onClaimPass={handleClaimPass}
          onResetPass={handleResetPass}
          shouldReduceMotion={shouldReduceMotion}
        />
      </div>
    </MotionConfig>
  );
}
