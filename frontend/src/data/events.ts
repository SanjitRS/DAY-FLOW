import type { CSSProperties } from 'react';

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

// Real event records only — no invented numbers or winners
export const POLAROIDS: PolaroidItem[] = [
  {
    id: 'p1',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDZthQyWQkcHd2UIZIBehP6_f6yfyU7dvspfUG9jxGfenJcLrPU3GfmXkAKcLetDsMJnOPUlKVO4OwpSVV_KsiwRtcED2gBjn2nYlmtF6LblS_IkgzU1eLWOBLC6LNuglGZnpK6FnBtpdOcePbegbJBJHe2TxhxwN_2iVLPAMkLd2uqrjQ4WVJwoylyRF9ORBVjLr0n0cG5_yUgdZuMqZE7on30Nd4KdSdvo80ygMXxYMRH9CpUMnVgG_A',
    alt: 'Packed NMIT auditorium during ODOO × NMIT',
    caption: 'ODOO × NMIT',
    rotate: -6,
    desktopStyle: { top: '16px', left: '16px' },
  },
  {
    id: 'p2',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCr9Zc7ZrO8bdIuLExydBqp-d-z7C8tGEs_mHyhK59vhwabRZROegjTJCPFHoWp5Q7_uDU7ABzNeKY8lTVXNquFyIAcH9jyDhiqHgK8iKWqaNwz9JZKxbhv8irEvan6TKyNCy900Mob-08D9SBvmM__Tnqzkvm3XqbaMBoqIqG4losaPGI8EgPvOawc8GUhX2vBP8Ld5qeFfNqIU0cxb63RlUXqqlnywq0doWsN_Iw1SVY1qQWy0_ycoSQ',
    alt: 'Campus flashmob crowd at NMIT Bengaluru',
    caption: 'Flashmob',
    rotate: 5,
    desktopStyle: { top: '12px', right: '16px' },
  },
  {
    id: 'p3',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBwAmh-5r71Kt3JOh89d2O-oI72HjxGkmNPf1BoXjpjfiTtwtenc_AEn5FIpFPR7BPCjfYOJ-T5t9HOkX1kEuOjxH51-fVUthkNiddayDCNm6A5KompZqU4_bXrSytOWI2dp5ta1emO8-3CfkFJOG6tjcpGzaEIS6HQDsIEXK6lhetI3674EIDqVLqeztk4P8ChyHiCfOWhD1SA96WGq8X17RGw6mFzMVE7qM3_cVeiX5nm',
    alt: 'Wizalyse live data pitch at NMIT',
    caption: 'Wizalyse',
    rotate: -4,
    desktopStyle: { bottom: '16px', left: '32px' },
  },
  {
    id: 'p4',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrAvETh-y0FATjTIiHgvZTGKAHF4p0Nf3mRMypbl9oEYpreb-zLWqNW_h7A180ipgQHUPypVZdCZUo376toYI2MOb3Ns7VvEca-wAxgK0gNztdp9p6ycb-eKkj0grXUmnKbU01-Z_udvhlUiWoWraC7vDKKVJTrJOI8R8saM5olCejC-Upovq9l3fceYJJT4iDUWaZ_F-tiJjurS-95IsLDxGMs4rFMtjFAcCOcu7ESQ4Y2gG8Zi_O3VI7d06hTP',
    alt: 'DataWiz Recruitment 2.0 campus booth',
    caption: 'Recruitment 2.0',
    rotate: 7,
    desktopStyle: { bottom: '12px', right: '32px' },
  },
];

export const LANYARD_EVENTS: LanyardEvent[] = [
  {
    id: 'odoo-nmit',
    name: 'ODOO × NMIT',
    tag: 'Flagship',
    colorClass: 'bg-acid-lime text-on-acid-lime',
    lanyardClass: 'bg-hot-coral',
    date: 'NMIT Archive',
    venue: 'NMIT Auditorium, Bengaluru',
    highlights: 'Full-house kickoff, live build sprint, crew stage.',
    targetId: 'spotlight-odoo',
  },
  {
    id: 'wizalyse',
    name: 'Wizalyse',
    tag: 'Data Fest',
    colorClass: 'bg-hot-coral text-on-hot-coral',
    lanyardClass: 'bg-acid-lime',
    date: 'NMIT Archive',
    venue: 'NMIT Campus, Bengaluru',
    highlights: 'Live analytics dashboards and stage pitches.',
    targetId: 'spotlight-wizalyse',
  },
  {
    id: 'flashmob',
    name: 'ODOO Flashmob',
    tag: 'Pop-Up',
    colorClass: 'bg-surface text-on-surface',
    lanyardClass: 'bg-acid-lime',
    date: 'NMIT Archive',
    venue: 'NMIT Courtyard, Bengaluru',
    highlights: 'Surprise campus music drop and crowd takeover.',
    targetId: 'opening-stage',
  },
  {
    id: 'recruitment',
    name: 'Recruitment 2.0',
    tag: 'Crew Call',
    colorClass: 'bg-acid-lime text-on-acid-lime',
    lanyardClass: 'bg-surface',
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
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrDZthQyWQkcHd2UIZIBehP6_f6yfyU7dvspfUG9jxGfenJcLrPU3GfmXkAKcLetDsMJnOPUlKVO4OwpSVV_KsiwRtcED2gBjn2nYlmtF6LblS_IkgzU1eLWOBLC6LNuglGZnpK6FnBtpdOcePbegbJBJHe2TxhxwN_2iVLPAMkLd2uqrjQ4WVJwoylyRF9ORBVjLr0n0cG5_yUgdZuMqZE7on30Nd4KdSdvo80ygMXxYMRH9CpUMnVgG_A',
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
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrBiTA-McK5bPh1V5eWJH-moUSHQrq8e5CXkNUWJgGjUxqvlGZArMkELIrdOB79SFi9vI2LR7U6oFBHsKov5cbw3Jws9_j_dSDtwW5KfFXulLN5EUGN1RM3bPGJqv6px5fwI5GC76KsuQ5nGEE5NXfrXruCcCDiBXxt1w_qxURQqOdd1K7ZfFmXFkZOc7IVOA3bCvYZv9CFeRoTNzz6Pm0AGrTp3hTBn-lcKCrPwOdTcoyM7x06IhrK9upU',
        alt: 'Hackathon teams building on laptops at NMIT (IMG_6687)',
        caption: 'The Build — Hackathon teams',
        code: 'IMG_6687',
      },
      {
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrCfwjTDZXIS-U4jQyd7cQyrOyreR4b75uP5_iGTgia7dUcYoITYIt52hjleIABl_lWqZwdD2M-O94fTIxfk9LGzFTiO7ZUA46GDCrNn5ZI2CDTYYZsTHnJzTeOhsKYhX8U9OXVlfkwYhCab6AsR6wNyYao4at2Zm5wpnXalyHK8ItJitrV0kzvsNxKDluv5PNTmIWUsVUyZUicg6wOkkDLi7-9ZxooPrZ3FAcj-8DmhrkO4Os-IT3k7tDs',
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
        src: 'https://lh3.googleusercontent.com/aida/ALJJyrAdotaM9HSGj7nsoJIt68xvwx-3ixgFFSLGjlUxsxXkYB4UZ2AAybGLGudtkhddzf4fK4V2mWx-LbOmIWBFLt25K6yxyHuwYXRfPN86OwspvwMEKDaEPTs-FUqA-_2o0LY4hQRqPj-2uRfo_3lph7rMHYnrEF-NDNVgGN_2Lm6se8YAq4sglw6Q0BuNuX4MA6IliPzYCr0TKRQ2UE7TsSVatWaw2D3X_G9477RY_qbDKgVCj5gyRhlZoQ',
        alt: 'DataWiz × NITTE Odoo organizing crew (IMG_6973)',
        caption: 'The Crew — DataWiz × NITTE',
        code: 'IMG_6973',
      },
    ],
  },
];

export const WIZALYSE_PHOTOS: WizalysePhoto[] = [
  {
    id: 'w1',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBwAmh-5r71Kt3JOh89d2O-oI72HjxGkmNPf1BoXjpjfiTtwtenc_AEn5FIpFPR7BPCjfYOJ-T5t9HOkX1kEuOjxH51-fVUthkNiddayDCNm6A5KompZqU4_bXrSytOWI2dp5ta1emO8-3CfkFJOG6tjcpGzaEIS6HQDsIEXK6lhetI3674EIDqVLqeztk4P8ChyHiCfOWhD1SA96WGq8X17RGw6mFzMVE7qM3_cVeiX5nm',
    alt: 'Students presenting live analytics at Wizalyse',
    caption: 'Live stage pitch',
  },
  {
    id: 'w2',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBXpDzVwRnrGbT1goPHcNyjRD10cMDkdV6edGKtLNYzXqZ4aE3OernvdaRcVS0ckg2QlxZE9IoWxXWrY_thefWqoRrPLzpM9UhtxkEJJ1ruLvmjx4wlPe55JvRnZ4sTJWsN7uW3AqSCCt4-ryxq3eS_XGsGN_k0n2fGdp4sTrytm84xVPz5r3cTXGT02JjwCmmV-4UsB8pyuZN7MmgbzOajyNGJq7jmbWMuHUlh_On-E8DYXA',
    alt: 'Builders celebrating a data breakthrough at Wizalyse',
    caption: 'Dashboard sprint',
  },
  {
    id: 'w3',
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDV0UXhyPocODPv7nlOLdKplGDITCW4WDaFxgKIH93Zd7pudeW2WQC4wG56AEDaiI5-Qpg6y-b358UbK4Hr8YNg4MqzwwFDQWkvvitFUuaGZLHZafN5OQyvln9zLL1uuoWRjQHEVa3G3AthpeuuH4KiuLoNMiR4rGyFRKlJGFl6JS26Jfx2PC7Aqf0Uurqztz7k5ieGEICE61mINWNfdq9cEL6w5bk8yDDno1kXyBz0sEw2',
    alt: 'NMIT crowd watching Wizalyse finals',
    caption: 'Full hall energy',
  },
];

// Real results only: leave empty until verified results are provided
export const REAL_RESULTS: ResultItem[] = [];
