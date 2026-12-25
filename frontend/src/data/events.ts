import type { CSSProperties } from 'react';

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/+$/, '');

export interface PolaroidItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  rotate: number;
  desktopStyle: CSSProperties;
}

export interface LanyardEvent {
  id: string;
  name: string;
  tag: string;
  colorClass: string;
  lanyardClass: string;
  tagClass: string;
  date: string;
  venue: string;
  highlights: string;
  targetId: string;
}

export interface EventImage {
  src: string;
  alt: string;
  caption?: string;
  code?: string;
}

export interface OdooScene {
  id: string;
  label: string;
  code: string;
  line: string;
  images: EventImage[];
}

export interface WizalysePhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface ResultItem {
  rank: string;
  team: string;
}

// Wired to the live local backend (/uploads/*) using only the 4 real uploaded photos.
export const POLAROIDS: PolaroidItem[] = [
  {
    id: 'p1',
    src: `${API_BASE}/uploads/odoo-crowd.jpg`,
    alt: 'Packed NMIT auditorium during ODOO × NMIT',
    caption: 'The Crowd',
    rotate: -6,
    desktopStyle: { top: '16px', left: '16px' },
  },
  {
    id: 'p2',
    src: `${API_BASE}/uploads/odoo-build.jpg`,
    alt: 'Hackathon teams coding together on laptops',
    caption: 'The Build',
    rotate: 5,
    desktopStyle: { top: '12px', right: '16px' },
  },
  {
    id: 'p3',
    src: `${API_BASE}/uploads/odoo-mentor.jpg`,
    alt: 'Odoo mentor reviewing work beside a team of builders',
    caption: 'Mentoring',
    rotate: -4,
    desktopStyle: { bottom: '16px', left: '32px' },
  },
  {
    id: 'p4',
    src: `${API_BASE}/uploads/odoo-crew.jpg`,
    alt: 'DataWiz × NITTE Odoo organising crew smiling together',
    caption: 'The Crew',
    rotate: 7,
    desktopStyle: { bottom: '12px', right: '32px' },
  },
];

export const LANYARD_EVENTS: LanyardEvent[] = [
  {
    id: 'odoo-nmit',
    name: 'ODOO × NMIT',
    tag: 'Flagship',
    colorClass:
      'bg-gradient-to-br from-[#9333ea] via-[#7c3aed] to-[#5818a8] text-white border-white shadow-[0_14px_34px_rgba(147,51,234,0.38)]',
    lanyardClass: 'bg-gradient-to-b from-white to-[#e9d5ff] border-white',
    tagClass: 'bg-white text-[#5818a8] border-white',
    date: 'NMIT Archive',
    venue: 'NMIT Auditorium, Bengaluru',
    highlights: 'Full-house kickoff, live build sprint, crew stage.',
    targetId: 'spotlight-odoo',
  },
  {
    id: 'wizalyse',
    name: 'Wizalyse',
    tag: 'Data Fest',
    colorClass:
      'bg-gradient-to-br from-white via-[#faf5ff] to-[#ede9fe] text-[#15101f] border-white shadow-[0_14px_34px_rgba(168,85,247,0.28)]',
    lanyardClass: 'bg-gradient-to-b from-[#a855f7] to-[#9333ea] border-white',
    tagClass: 'bg-[#2449db] text-white border-[#2449db]',
    date: 'NMIT Archive',
    venue: 'NMIT Campus, Bengaluru',
    highlights: 'Live analytics dashboards and stage pitches.',
    targetId: 'spotlight-wizalyse',
  },
  {
    id: 'flashmob',
    name: 'ODOO Flashmob',
    tag: 'Pop-Up',
    colorClass:
      'bg-gradient-to-br from-[#2449db] via-[#4f46e5] to-[#6d28d9] text-white border-white shadow-[0_14px_34px_rgba(36,73,219,0.40)]',
    lanyardClass: 'bg-gradient-to-b from-[#38bdf8] to-[#2449db] border-white',
    tagClass: 'bg-white text-[#2449db] border-white',
    date: 'NMIT Archive',
    venue: 'NMIT Courtyard, Bengaluru',
    highlights: 'Surprise campus music drop and crowd takeover.',
    targetId: 'opening-stage',
  },
  {
    id: 'recruitment',
    name: 'Recruitment 2.0',
    tag: 'Crew Call',
    colorClass:
      'bg-gradient-to-br from-[#1f1235] via-[#2e1065] to-[#5818a8] text-white border-white shadow-[0_14px_34px_rgba(168,85,247,0.35)]',
    lanyardClass: 'bg-gradient-to-b from-[#c084fc] to-[#5818a8] border-white',
    tagClass: 'bg-[#38bdf8] text-[#09090f] border-[#38bdf8]',
    date: 'NMIT Archive',
    venue: 'NMIT Bengaluru',
    highlights: 'Open club intake for builders and designers.',
    targetId: 'join-stage',
  },
];

export const ODOO_SCENES: OdooScene[] = [
  {
    id: 'crowd',
    label: 'The Crowd',
    code: 'IMG_7034',
    line: 'One packed NMIT auditorium before kickoff.',
    images: [
      {
        src: `${API_BASE}/uploads/odoo-crowd.jpg`,
        alt: 'ODOO × NMIT packed auditorium crowd (IMG_7034)',
        caption: 'The Crowd — ODOO × NMIT',
        code: 'IMG_7034',
      },
    ],
  },
  {
    id: 'build',
    label: 'The Build',
    code: 'IMG_6687 • IMG_6817',
    line: 'Laptops open, ideas moving fast.',
    images: [
      {
        src: `${API_BASE}/uploads/odoo-build.jpg`,
        alt: 'Hackathon teams building on laptops at NMIT (IMG_6687)',
        caption: 'The Build — Hackathon teams',
        code: 'IMG_6687',
      },
      {
        src: `${API_BASE}/uploads/odoo-mentor.jpg`,
        alt: 'Odoo mentor and students collaborating at a laptop (IMG_6817)',
        caption: 'The Build — Mentor session',
        code: 'IMG_6817',
      },
    ],
  },
  {
    id: 'crew',
    label: 'The Crew',
    code: 'IMG_6973',
    line: 'The DataWiz crew behind every stage.',
    images: [
      {
        src: `${API_BASE}/uploads/odoo-crew.jpg`,
        alt: 'DataWiz × NITTE Odoo organizing crew (IMG_6973)',
        caption: 'The Crew — DataWiz × NITTE',
        code: 'IMG_6973',
      },
    ],
  },
];

// No Wizalyse photos uploaded yet — stack hides cleanly instead of showing broken links.
export const WIZALYSE_PHOTOS: WizalysePhoto[] = [];

// Real results only: leave empty until verified results are provided
export const REAL_RESULTS: ResultItem[] = [];
