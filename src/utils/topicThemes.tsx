import React from 'react';

export interface TopicTheme {
  id: string;
  accent: string;
  accent2: string;
  soft: string;
  glow: string;
  border: string;
  pageBg: string;
  sidebarBg: string;
  cardBg: string;
  dotColor: string;
}

const THEME_MAP: Record<string, TopicTheme> = {
  codes: {
    id: 'codes',
    accent: '#10b981',
    accent2: '#14b8a6',
    soft: 'rgba(16, 185, 129, 0.16)',
    glow: 'rgba(16, 185, 129, 0.30)',
    border: 'rgba(16, 185, 129, 0.42)',
    pageBg: '#030b09',
    sidebarBg: '#04100d',
    cardBg: 'rgba(7, 24, 20, 0.78)',
    dotColor: 'rgba(16, 185, 129, 0.12)',
  },
  exams: {
    id: 'exams',
    accent: '#38bdf8',
    accent2: '#f59e0b',
    soft: 'rgba(56, 189, 248, 0.16)',
    glow: 'rgba(245, 158, 11, 0.26)',
    border: 'rgba(56, 189, 248, 0.42)',
    pageBg: '#040814',
    sidebarBg: '#060c1c',
    cardBg: 'rgba(12, 20, 38, 0.80)',
    dotColor: 'rgba(56, 189, 248, 0.12)',
  },
  '01-asymptotic-arrays': {
    id: '01-asymptotic-arrays',
    accent: '#38bdf8',
    accent2: '#6366f1',
    soft: 'rgba(56, 189, 248, 0.16)',
    glow: 'rgba(56, 189, 248, 0.30)',
    border: 'rgba(56, 189, 248, 0.42)',
    pageBg: '#020617',
    sidebarBg: '#03091c',
    cardBg: 'rgba(13, 22, 42, 0.78)',
    dotColor: 'rgba(56, 189, 248, 0.12)',
  },
  '02-singly-linked-list': {
    id: '02-singly-linked-list',
    accent: '#06b6d4',
    accent2: '#2dd4bf',
    soft: 'rgba(6, 182, 212, 0.16)',
    glow: 'rgba(6, 182, 212, 0.30)',
    border: 'rgba(6, 182, 212, 0.42)',
    pageBg: '#020c10',
    sidebarBg: '#031218',
    cardBg: 'rgba(8, 25, 33, 0.78)',
    dotColor: 'rgba(6, 182, 212, 0.12)',
  },
  '03-doubly-circular-list': {
    id: '03-doubly-circular-list',
    accent: '#0ea5e9',
    accent2: '#8b5cf6',
    soft: 'rgba(14, 165, 233, 0.16)',
    glow: 'rgba(139, 92, 246, 0.30)',
    border: 'rgba(14, 165, 233, 0.42)',
    pageBg: '#040718',
    sidebarBg: '#060a20',
    cardBg: 'rgba(14, 20, 46, 0.78)',
    dotColor: 'rgba(139, 92, 246, 0.13)',
  },
  '04-stack': {
    id: '04-stack',
    accent: '#f59e0b',
    accent2: '#fb923c',
    soft: 'rgba(245, 158, 11, 0.15)',
    glow: 'rgba(245, 158, 11, 0.30)',
    border: 'rgba(245, 158, 11, 0.42)',
    pageBg: '#0f0903',
    sidebarBg: '#160d04',
    cardBg: 'rgba(32, 20, 9, 0.78)',
    dotColor: 'rgba(245, 158, 11, 0.12)',
  },
  '05-queue': {
    id: '05-queue',
    accent: '#eab308',
    accent2: '#84cc16',
    soft: 'rgba(234, 179, 8, 0.15)',
    glow: 'rgba(234, 179, 8, 0.28)',
    border: 'rgba(234, 179, 8, 0.40)',
    pageBg: '#0c0c03',
    sidebarBg: '#121205',
    cardBg: 'rgba(27, 27, 10, 0.78)',
    dotColor: 'rgba(234, 179, 8, 0.11)',
  },
  '06-hash': {
    id: '06-hash',
    accent: '#f43f5e',
    accent2: '#ec4899',
    soft: 'rgba(244, 63, 94, 0.16)',
    glow: 'rgba(244, 63, 94, 0.30)',
    border: 'rgba(244, 63, 94, 0.42)',
    pageBg: '#120409',
    sidebarBg: '#19060d',
    cardBg: 'rgba(36, 11, 21, 0.78)',
    dotColor: 'rgba(244, 63, 94, 0.12)',
  },
  '07-bst': {
    id: '07-bst',
    accent: '#22c55e',
    accent2: '#4ade80',
    soft: 'rgba(34, 197, 94, 0.15)',
    glow: 'rgba(34, 197, 94, 0.28)',
    border: 'rgba(34, 197, 94, 0.40)',
    pageBg: '#030d06',
    sidebarBg: '#051409',
    cardBg: 'rgba(9, 28, 15, 0.78)',
    dotColor: 'rgba(34, 197, 94, 0.12)',
  },
  '08-balanced-trees': {
    id: '08-balanced-trees',
    accent: '#14b8a6',
    accent2: '#34d399',
    soft: 'rgba(20, 184, 166, 0.16)',
    glow: 'rgba(20, 184, 166, 0.30)',
    border: 'rgba(20, 184, 166, 0.42)',
    pageBg: '#020d0c',
    sidebarBg: '#041413',
    cardBg: 'rgba(8, 28, 26, 0.78)',
    dotColor: 'rgba(20, 184, 166, 0.12)',
  },
  '09-heap': {
    id: '09-heap',
    accent: '#f97316',
    accent2: '#ef4444',
    soft: 'rgba(249, 115, 22, 0.16)',
    glow: 'rgba(249, 115, 22, 0.30)',
    border: 'rgba(249, 115, 22, 0.42)',
    pageBg: '#110703',
    sidebarBg: '#180a04',
    cardBg: 'rgba(35, 16, 8, 0.78)',
    dotColor: 'rgba(249, 115, 22, 0.12)',
  },
  '10-sorting': {
    id: '10-sorting',
    accent: '#a855f7',
    accent2: '#d946ef',
    soft: 'rgba(168, 85, 247, 0.16)',
    glow: 'rgba(168, 85, 247, 0.30)',
    border: 'rgba(168, 85, 247, 0.42)',
    pageBg: '#0a0414',
    sidebarBg: '#10061e',
    cardBg: 'rgba(24, 12, 42, 0.78)',
    dotColor: 'rgba(168, 85, 247, 0.13)',
  },
  '11-graphs': {
    id: '11-graphs',
    accent: '#6366f1',
    accent2: '#38bdf8',
    soft: 'rgba(99, 102, 241, 0.17)',
    glow: 'rgba(99, 102, 241, 0.32)',
    border: 'rgba(99, 102, 241, 0.44)',
    pageBg: '#040617',
    sidebarBg: '#070922',
    cardBg: 'rgba(14, 18, 46, 0.78)',
    dotColor: 'rgba(99, 102, 241, 0.14)',
  },
};

export function getTopicTheme(id: string): TopicTheme {
  return THEME_MAP[id] || THEME_MAP['01-asymptotic-arrays'];
}

export function getTopicCssVars(id: string): React.CSSProperties {
  const t = getTopicTheme(id);
  return {
    ['--accent' as string]: t.accent,
    ['--accent-2' as string]: t.accent2,
    ['--accent-soft' as string]: t.soft,
    ['--accent-glow' as string]: t.glow,
    ['--accent-border' as string]: t.border,
    ['--page-bg' as string]: t.pageBg,
    ['--sidebar-bg' as string]: t.sidebarBg,
    ['--card-bg' as string]: t.cardBg,
    ['--dot-color' as string]: t.dotColor,
  };
}

export const TopicMotif: React.FC<{ topicId: string }> = ({ topicId }) => {
  const common =
    'pointer-events-none select-none absolute right-2 top-1/2 -translate-y-1/2 h-28 w-44 opacity-[0.17] hidden sm:block';

  switch (topicId) {
    case 'codes':
      return (
        <svg viewBox="0 0 180 110" className={common} fill="none">
          <path d="M52 24 L26 55 L52 86" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M128 24 L154 55 L128 86" stroke="var(--accent-2)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M102 20 L78 90" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case '01-asymptotic-arrays':
      return (
        <svg viewBox="0 0 180 110" className={common} fill="none">
          <path d="M16 92 H164 M16 92 V16" stroke="var(--accent)" strokeWidth="2.2" />
          <path d="M20 88 Q75 84 115 54 T160 16" stroke="var(--accent-2)" strokeWidth="3.2" strokeLinecap="round" />
          <rect x="28" y="66" width="20" height="18" rx="3" stroke="var(--accent)" strokeWidth="2" />
          <rect x="52" y="66" width="20" height="18" rx="3" stroke="var(--accent)" strokeWidth="2" />
          <rect x="76" y="66" width="20" height="18" rx="3" stroke="var(--accent)" strokeWidth="2" />
        </svg>
      );
    case '02-singly-linked-list':
      return (
        <svg viewBox="0 0 180 110" className={common} fill="none">
          <rect x="10" y="40" width="36" height="28" rx="5" stroke="var(--accent)" strokeWidth="2.5" />
          <line x1="34" y1="40" x2="34" y2="68" stroke="var(--accent)" strokeWidth="2" />
          <path d="M46 54 H68 M62 48 L68 54 L62 60" stroke="var(--accent-2)" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="70" y="40" width="36" height="28" rx="5" stroke="var(--accent)" strokeWidth="2.5" />
          <line x1="94" y1="40" x2="94" y2="68" stroke="var(--accent)" strokeWidth="2" />
          <path d="M106 54 H128 M122 48 L128 54 L122 60" stroke="var(--accent-2)" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="130" y="40" width="36" height="28" rx="5" stroke="var(--accent)" strokeWidth="2.5" />
        </svg>
      );
    case '03-doubly-circular-list':
      return (
        <svg viewBox="0 0 180 110" className={common} fill="none">
          <circle cx="90" cy="55" r="38" stroke="var(--accent-2)" strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="90" cy="17" r="10" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2.5" />
          <circle cx="128" cy="55" r="10" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2.5" />
          <circle cx="90" cy="93" r="10" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2.5" />
          <circle cx="52" cy="55" r="10" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2.5" />
        </svg>
      );
    case '04-stack':
      return (
        <svg viewBox="0 0 180 110" className={common} fill="none">
          <path d="M46 22 V92 H134 V22" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="56" y="70" width="68" height="14" rx="3" stroke="var(--accent-2)" strokeWidth="2.2" />
          <rect x="56" y="50" width="68" height="14" rx="3" stroke="var(--accent)" strokeWidth="2.2" />
          <rect x="56" y="30" width="68" height="14" rx="3" stroke="var(--accent-2)" strokeWidth="2.2" />
          <path d="M90 6 V22 M84 16 L90 22 L96 16" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case '05-queue':
      return (
        <svg viewBox="0 0 180 110" className={common} fill="none">
          <line x1="28" y1="34" x2="152" y2="34" stroke="var(--accent)" strokeWidth="2.5" />
          <line x1="28" y1="76" x2="152" y2="76" stroke="var(--accent)" strokeWidth="2.5" />
          <rect x="38" y="42" width="24" height="26" rx="4" stroke="var(--accent-2)" strokeWidth="2.2" />
          <rect x="70" y="42" width="24" height="26" rx="4" stroke="var(--accent)" strokeWidth="2.2" />
          <rect x="102" y="42" width="24" height="26" rx="4" stroke="var(--accent-2)" strokeWidth="2.2" />
          <path d="M136 55 H166 M160 49 L166 55 L160 61" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case '06-hash':
      return (
        <svg viewBox="0 0 180 110" className={common} fill="none">
          <rect x="16" y="24" width="32" height="18" rx="4" stroke="var(--accent)" strokeWidth="2.2" />
          <rect x="16" y="68" width="32" height="18" rx="4" stroke="var(--accent-2)" strokeWidth="2.2" />
          <path d="M48 33 C82 33 82 72 114 72" stroke="var(--accent)" strokeWidth="2.2" />
          <path d="M48 77 C82 77 82 36 114 36" stroke="var(--accent-2)" strokeWidth="2.2" />
          <rect x="116" y="18" width="46" height="74" rx="5" stroke="var(--accent)" strokeWidth="2.2" />
          <line x1="116" y1="42" x2="162" y2="42" stroke="var(--accent)" strokeWidth="1.8" />
          <line x1="116" y1="66" x2="162" y2="66" stroke="var(--accent)" strokeWidth="1.8" />
        </svg>
      );
    case '07-bst':
      return (
        <svg viewBox="0 0 180 110" className={common} fill="none">
          <line x1="90" y1="22" x2="54" y2="54" stroke="var(--accent)" strokeWidth="2.4" />
          <line x1="90" y1="22" x2="126" y2="54" stroke="var(--accent)" strokeWidth="2.4" />
          <line x1="54" y1="54" x2="34" y2="86" stroke="var(--accent-2)" strokeWidth="2.2" />
          <line x1="54" y1="54" x2="74" y2="86" stroke="var(--accent-2)" strokeWidth="2.2" />
          <line x1="126" y1="54" x2="146" y2="86" stroke="var(--accent-2)" strokeWidth="2.2" />
          <circle cx="90" cy="22" r="10" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2.5" />
          <circle cx="54" cy="54" r="9" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2.5" />
          <circle cx="126" cy="54" r="9" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2.5" />
          <circle cx="34" cy="86" r="8" fill="var(--page-bg)" stroke="var(--accent-2)" strokeWidth="2.2" />
          <circle cx="74" cy="86" r="8" fill="var(--page-bg)" stroke="var(--accent-2)" strokeWidth="2.2" />
          <circle cx="146" cy="86" r="8" fill="var(--page-bg)" stroke="var(--accent-2)" strokeWidth="2.2" />
        </svg>
      );
    case '08-balanced-trees':
      return (
        <svg viewBox="0 0 180 110" className={common} fill="none">
          <path d="M52 34 A40 40 0 0 1 128 34" stroke="var(--accent-2)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M122 28 L129 35 L120 38" stroke="var(--accent-2)" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="90" y1="36" x2="54" y2="76" stroke="var(--accent)" strokeWidth="2.4" />
          <line x1="90" y1="36" x2="126" y2="76" stroke="var(--accent)" strokeWidth="2.4" />
          <circle cx="90" cy="36" r="11" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2.5" />
          <circle cx="54" cy="76" r="10" fill="var(--page-bg)" stroke="var(--accent-2)" strokeWidth="2.4" />
          <circle cx="126" cy="76" r="10" fill="var(--page-bg)" stroke="var(--accent-2)" strokeWidth="2.4" />
        </svg>
      );
    case '09-heap':
      return (
        <svg viewBox="0 0 180 110" className={common} fill="none">
          <polygon points="90,14 26,94 154,94" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="4 4" />
          <circle cx="90" cy="24" r="11" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2.8" />
          <circle cx="62" cy="58" r="9" fill="var(--page-bg)" stroke="var(--accent-2)" strokeWidth="2.4" />
          <circle cx="118" cy="58" r="9" fill="var(--page-bg)" stroke="var(--accent-2)" strokeWidth="2.4" />
          <circle cx="44" cy="90" r="8" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="80" cy="90" r="8" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="136" cy="90" r="8" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2" />
        </svg>
      );
    case '10-sorting':
      return (
        <svg viewBox="0 0 180 110" className={common} fill="none">
          <rect x="22" y="72" width="18" height="22" rx="3" stroke="var(--accent-2)" strokeWidth="2.4" />
          <rect x="48" y="58" width="18" height="36" rx="3" stroke="var(--accent)" strokeWidth="2.4" />
          <rect x="74" y="44" width="18" height="50" rx="3" stroke="var(--accent-2)" strokeWidth="2.4" />
          <rect x="100" y="30" width="18" height="64" rx="3" stroke="var(--accent)" strokeWidth="2.4" />
          <rect x="126" y="16" width="18" height="78" rx="3" stroke="var(--accent-2)" strokeWidth="2.4" />
        </svg>
      );
    case 'exams':
      return (
        <svg viewBox="0 0 180 110" className={common} fill="none">
          <circle cx="96" cy="55" r="34" stroke="var(--accent)" strokeWidth="2.4" strokeDasharray="72 142" />
          <circle cx="96" cy="55" r="34" stroke="var(--accent-2)" strokeWidth="2.4" strokeDasharray="52 162" strokeDashoffset="-78" />
          <circle cx="96" cy="55" r="18" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="4 4" />
          <rect x="20" y="24" width="32" height="62" rx="5" stroke="var(--accent)" strokeWidth="2" />
          <line x1="27" y1="38" x2="45" y2="38" stroke="var(--accent-2)" strokeWidth="2" strokeLinecap="round" />
          <line x1="27" y1="50" x2="45" y2="50" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          <line x1="27" y1="62" x2="41" y2="62" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case '11-graphs':
    default:
      return (
        <svg viewBox="0 0 180 110" className={common} fill="none">
          <line x1="34" y1="55" x2="86" y2="24" stroke="var(--accent)" strokeWidth="2.2" />
          <line x1="34" y1="55" x2="86" y2="86" stroke="var(--accent-2)" strokeWidth="2.2" />
          <line x1="86" y1="24" x2="146" y2="55" stroke="var(--accent-2)" strokeWidth="2.2" />
          <line x1="86" y1="86" x2="146" y2="55" stroke="var(--accent)" strokeWidth="2.2" />
          <line x1="86" y1="24" x2="86" y2="86" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="34" cy="55" r="10" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2.5" />
          <circle cx="86" cy="24" r="10" fill="var(--page-bg)" stroke="var(--accent-2)" strokeWidth="2.5" />
          <circle cx="86" cy="86" r="10" fill="var(--page-bg)" stroke="var(--accent-2)" strokeWidth="2.5" />
          <circle cx="146" cy="55" r="10" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2.5" />
        </svg>
      );
  }
};
