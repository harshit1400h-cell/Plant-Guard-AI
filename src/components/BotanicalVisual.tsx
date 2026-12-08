import { useState } from 'react';
import type { DiseaseEntry } from '../types';

interface BotanicalVisualProps {
  entry: DiseaseEntry;
  className?: string;
}

const PALETTES: Record<
  DiseaseEntry['accentHue'],
  { bg: string; vein: string; leaf: string; lesion: string; label: string }
> = {
  emerald: {
    bg: 'from-emerald-50 to-slate-100 dark:from-emerald-950/60 dark:to-slate-900',
    vein: '#059669',
    leaf: '#10b981',
    lesion: '#78350f',
    label: 'text-emerald-800 dark:text-emerald-300',
  },
  amber: {
    bg: 'from-amber-50/80 to-stone-100 dark:from-amber-950/40 dark:to-slate-900',
    vein: '#15803d',
    leaf: '#22c55e',
    lesion: '#b45309',
    label: 'text-amber-900 dark:text-amber-300',
  },
  teal: {
    bg: 'from-teal-50 to-slate-100 dark:from-teal-950/50 dark:to-slate-900',
    vein: '#0d9488',
    leaf: '#14b8a6',
    lesion: '#475569',
    label: 'text-teal-800 dark:text-teal-300',
  },
  lime: {
    bg: 'from-lime-50 to-slate-100 dark:from-lime-950/40 dark:to-slate-900',
    vein: '#4d7c0f',
    leaf: '#65a30d',
    lesion: '#92400e',
    label: 'text-lime-900 dark:text-lime-300',
  },
  rose: {
    bg: 'from-emerald-50/70 to-rose-50/50 dark:from-slate-900 dark:to-rose-950/40',
    vein: '#15803d',
    leaf: '#16a34a',
    lesion: '#be123c',
    label: 'text-rose-800 dark:text-rose-300',
  },
  sky: {
    bg: 'from-emerald-50/60 to-sky-50/60 dark:from-slate-900 dark:to-sky-950/40',
    vein: '#047857',
    leaf: '#10b981',
    lesion: '#ca8a04',
    label: 'text-sky-900 dark:text-sky-300',
  },
};

export function BotanicalVisual({ entry, className = 'aspect-[4/3] w-full' }: BotanicalVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const palette = PALETTES[entry.accentHue];

  if (entry.imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 dark:bg-slate-900 ${className}`}>
        <img
          src={entry.imageUrl}
          alt={`${entry.crop} leaf showing ${entry.name} symptoms`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br p-5 ${palette.bg} ${className}`}
      aria-label={`Botanical pathology diagram of ${entry.crop} ${entry.name}`}
    >
      <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
        <span>{entry.crop}</span>
        <span>{entry.pathogenType}</span>
      </div>

      <svg
        viewBox="0 0 220 120"
        className="mx-auto h-28 w-48"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M28 84C54 32 132 18 194 42C166 94 94 110 28 84Z"
          fill={palette.leaf}
          fillOpacity="0.22"
          stroke={palette.vein}
          strokeWidth="2"
        />
        <path
          d="M20 88C72 72 130 56 186 44"
          stroke={palette.vein}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M72 72L92 48M104 63L126 42M136 55L154 39M88 68L114 84M122 59L144 74"
          stroke={palette.vein}
          strokeWidth="1.2"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        {/* Pathology lesion signature */}
        <ellipse cx="106" cy="54" rx="11" ry="7" fill={palette.lesion} fillOpacity="0.68" />
        <ellipse cx="106" cy="54" rx="5.5" ry="3.2" fill="#fef3c7" fillOpacity="0.65" />
        <circle cx="141" cy="50" r="5" fill={palette.lesion} fillOpacity="0.58" />
        <circle cx="78" cy="65" r="4" fill={palette.lesion} fillOpacity="0.5" />
      </svg>

      <div className={`truncate text-xs font-medium italic ${palette.label}`}>
        {entry.scientificPathogen}
      </div>
    </div>
  );
}
