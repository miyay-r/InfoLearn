import React from 'react';
import { Play } from 'lucide-react';
import { CoverVariant } from '../types/infolearn';

interface MaterialCoverProps {
  variant: CoverVariant;
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

export const MaterialCover: React.FC<MaterialCoverProps> = ({
  variant,
  title,
  subtitle,
  compact = false,
}) => {
  // 1. Video Tutorial covers (full-bleed dark navy card thumbnail)
  if (variant.startsWith('video-')) {
    const isAgile = variant === 'video-agile';
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0F274A] via-[#173A6A] to-[#1E4B85] relative overflow-hidden flex items-center justify-between px-4 py-3 text-white select-none">
        {/* Subtle technical grid */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(to right, #93C5FD 1px, transparent 1px), linear-gradient(to bottom, #93C5FD 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className={`relative z-10 ${compact ? 'max-w-[58%]' : 'max-w-[56%] pr-2'}`}>
          <p
            className={`font-bold leading-snug tracking-tight text-white ${
              compact ? 'text-[10.5px]' : 'text-[13px]'
            }`}
          >
            {title || 'Tutorial Python: Struktur Data & Algoritma'}
          </p>
        </div>

        {/* Center Play Circle */}
        <div
          className={`relative z-10 rounded-full bg-slate-900/75 border border-white/25 flex items-center justify-center shadow-lg shrink-0 ${
            compact ? 'w-7 h-7' : 'w-10 h-10'
          }`}
        >
          <Play className={`${compact ? 'w-3 h-3' : 'w-4 h-4'} text-white fill-white ml-0.5`} />
        </div>

        {/* Right Technology Badge */}
        <div
          className={`relative z-10 rounded-xl bg-slate-900/65 border border-sky-300/25 flex items-center justify-center shrink-0 shadow-md ${
            compact ? 'w-12 h-10' : 'w-[72px] h-[54px]'
          }`}
        >
          {isAgile ? (
            <svg viewBox="0 0 40 40" className={compact ? 'w-7 h-7' : 'w-9 h-9'} fill="none">
              <circle cx="20" cy="20" r="12" stroke="#60A5FA" strokeWidth="2.4" strokeDasharray="52 16" />
              <path d="M27 10L32 12L29 17" fill="#60A5FA" />
              <circle cx="20" cy="20" r="4" fill="#93C5FD" />
            </svg>
          ) : (
            /* Python Emblem */
            <svg viewBox="0 0 48 48" className={compact ? 'w-7 h-7' : 'w-10 h-10'}>
              <path
                d="M23.8 6c-7.5 0-7 3.2-7 3.2v3.4h7.2v1H14s-4.8-.5-4.8 7 4.2 7.2 4.2 7.2h2.5v-3.5s-.1-4.2 4.1-4.2h7.1s4 .1 4-3.9V9.9S31.7 6 23.8 6zm-4 2.3a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6z"
                fill="#38BDF8"
              />
              <path
                d="M24.2 42c7.5 0 7-3.2 7-3.2v-3.4H24v-1h10s4.8.5 4.8-7-4.2-7.2-4.2-7.2h-2.5v3.5s.1 4.2-4.1 4.2h-7.1s-4-.1-4 3.9v6.3S16.3 42 24.2 42zm4-2.3a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6z"
                fill="#FACC15"
              />
            </svg>
          )}
        </div>
      </div>
    );
  }

  // 2. Book Cover (3D dark blue hardcover)
  if (variant === 'book-db' || variant === 'book-dsa') {
    const isDsa = variant === 'book-dsa';
    return (
      <div
        className={`relative rounded-r-md rounded-l-[2px] bg-gradient-to-br from-[#234E7D] via-[#16365B] to-[#0D213A] text-white shadow-[4px_6px_14px_rgba(15,23,42,0.22)] border-l-[4px] border-l-[#0B1B30] flex flex-col justify-between overflow-hidden ${
          compact ? 'w-full h-full p-2' : 'w-[98px] h-[134px] p-2.5'
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_75%,rgba(56,189,248,0.28),transparent_55%)]" />
        <div className="relative z-10">
          <div className={`${compact ? 'text-[7px]' : 'text-[9.5px]'} font-bold leading-tight`}>
            {title || 'Sistem Basis Data:'}
          </div>
          {subtitle && (
            <div className={`${compact ? 'text-[5.5px]' : 'text-[7.5px]'} text-sky-200 mt-0.5`}>
              {subtitle}
            </div>
          )}
        </div>

        {/* Graphic: Database Cylinders or Binary Tree Nodes */}
        <div className="relative z-10 flex items-center justify-center my-auto">
          {isDsa ? (
            <svg viewBox="0 0 60 40" className={compact ? 'w-9 h-7' : 'w-14 h-10'} fill="none">
              <line x1="30" y1="8" x2="16" y2="20" stroke="#7DD3FC" strokeWidth="1.5" />
              <line x1="30" y1="8" x2="44" y2="20" stroke="#7DD3FC" strokeWidth="1.5" />
              <line x1="16" y1="20" x2="10" y2="33" stroke="#7DD3FC" strokeWidth="1.5" />
              <line x1="16" y1="20" x2="22" y2="33" stroke="#7DD3FC" strokeWidth="1.5" />
              <circle cx="30" cy="8" r="4" fill="#38BDF8" />
              <circle cx="16" cy="20" r="3.5" fill="#60A5FA" />
              <circle cx="44" cy="20" r="3.5" fill="#FBBF24" />
              <circle cx="10" cy="33" r="3" fill="#38BDF8" />
              <circle cx="22" cy="33" r="3" fill="#38BDF8" />
            </svg>
          ) : (
            <svg viewBox="0 0 56 44" className={compact ? 'w-9 h-7' : 'w-12 h-10'} fill="none">
              <ellipse cx="28" cy="11" rx="15" ry="5" fill="#7DD3FC" fillOpacity="0.9" />
              <path d="M13 11v8c0 2.8 6.7 5 15 5s15-2.2 15-5v-8" fill="#38BDF8" fillOpacity="0.65" />
              <path d="M13 19v8c0 2.8 6.7 5 15 5s15-2.2 15-5v-8" fill="#0284C7" fillOpacity="0.75" />
              <path d="M13 27v7c0 2.8 6.7 5 15 5s15-2.2 15-5v-7" fill="#0369A1" fillOpacity="0.85" />
              <ellipse cx="28" cy="11" rx="15" ry="5" stroke="#BAE6FD" strokeWidth="1" />
            </svg>
          )}
        </div>

        <div className={`relative z-10 text-sky-200/80 ${compact ? 'text-[4.5px]' : 'text-[6px]'} truncate`}>
          InfoLearn Press
        </div>
      </div>
    );
  }

  // 3. Journal Ilmiah Cover (White document with blue academic top bar)
  if (variant.startsWith('journal-')) {
    return (
      <div
        className={`bg-white rounded-[4px] border border-slate-200 shadow-[2px_4px_12px_rgba(15,23,42,0.1)] flex flex-col overflow-hidden ${
          compact ? 'w-full h-full' : 'w-[96px] h-[132px]'
        }`}
      >
        <div className="bg-[#1E40AF] text-white px-2 py-1 flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-sky-300 shrink-0" />
          <span className={`${compact ? 'text-[4.5px]' : 'text-[5.5px]'} font-semibold truncate`}>
            JURNAL INFORMATIKA
          </span>
        </div>
        <div className={`flex-1 flex flex-col justify-between ${compact ? 'p-1.5' : 'p-2.5'}`}>
          <div>
            <p
              className={`font-bold text-slate-900 leading-tight line-clamp-3 ${
                compact ? 'text-[5.5px]' : 'text-[7px]'
              }`}
            >
              {title || 'Penerapan Machine Learning untuk Deteksi Anomali Jaringan'}
            </p>
            <div className="mt-1.5 space-y-1">
              <div className="h-[2px] w-full bg-slate-200 rounded" />
              <div className="h-[2px] w-5/6 bg-slate-200 rounded" />
              <div className="h-[2px] w-4/6 bg-slate-200 rounded" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1 pt-1">
            <div className="space-y-0.5">
              <div className="h-[2px] bg-slate-200 rounded" />
              <div className="h-[2px] bg-slate-200 rounded" />
              <div className="h-[2px] bg-slate-200 rounded w-3/4" />
            </div>
            <div className="space-y-0.5">
              <div className="h-[2px] bg-slate-200 rounded" />
              <div className="h-[2px] bg-slate-200 rounded" />
              <div className="h-[2px] bg-slate-200 rounded w-2/3" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. Karya Ilmiah / Skripsi Cover (White academic paper with university crest)
  return (
    <div
      className={`bg-white rounded-[4px] border border-slate-200 shadow-[2px_4px_12px_rgba(15,23,42,0.1)] flex flex-col items-center justify-between text-center ${
        compact ? 'w-full h-full p-1.5' : 'w-[96px] h-[132px] p-2.5'
      }`}
    >
      <p
        className={`font-bold text-slate-900 leading-tight line-clamp-3 ${
          compact ? 'text-[5.2px]' : 'text-[6.8px]'
        }`}
      >
        {title || 'Optimasi Query Database Terdistribusi'}
      </p>
      {/* University Emblem */}
      <div
        className={`rounded-full border border-slate-300 bg-slate-50 flex items-center justify-center ${
          compact ? 'w-5 h-5' : 'w-8 h-8'
        }`}
      >
        <svg viewBox="0 0 24 24" className={compact ? 'w-3 h-3' : 'w-5 h-5'} fill="none">
          <path d="M12 3L4 7v5c0 5 3.4 9.3 8 10 4.6-.7 8-5 8-10V7l-8-4z" stroke="#334155" strokeWidth="1.6" />
          <circle cx="12" cy="11" r="2.2" fill="#334155" />
        </svg>
      </div>
      <div className={`text-slate-400 ${compact ? 'text-[4px]' : 'text-[5px]'} leading-tight`}>
        Universitas Informatika
        <br />
        2023
      </div>
    </div>
  );
};
