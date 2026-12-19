import React, { useState } from 'react';
import {
  Captions,
  Check,
  Download,
  Maximize,
  Monitor,
  Pause,
  PictureInPicture2,
  Play,
  Share2,
  SkipForward,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import { VIDEO_RELATED_LITERATURE } from '../data/mockMaterials';
import { getFormatBadgeClass } from '../components/MaterialCard';
import { MaterialCover } from '../components/MaterialCover';

const CURRICULUM_ITEMS = [
  { num: 1, title: 'Pengenalan Struktur Data & Kompleksitas Big-O', duration: '18:20' },
  { num: 2, title: 'Array & Dynamic List dalam Python', duration: '24:15' },
  { num: 3, title: 'Singly & Doubly Linked List', duration: '31:40' },
  { num: 4, title: 'Implementasi Stack & Queue', duration: '26:50' },
  { num: 5, title: 'Binary Tree & Binary Search Tree (Sedang Diputar)', duration: '42:15', active: true },
  { num: 6, title: 'Graph Traversal: BFS & DFS', duration: '35:10' },
];

export const VideoTutorialPage = ({
  isFavorite,
  onToggleFavorite,
  onNavigate,
  onAskTutor,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState('1.0x');
  const [progress, setProgress] = useState(44);
  const [activeTab, setActiveTab] = useState('deskripsi');
  const [noteText, setNoteText] = useState(
    '18:42 — Node root pada Binary Search Tree memisahkan nilai lebih kecil ke kiri dan lebih besar ke kanan.'
  );
  const [copiedShare, setCopiedShare] = useState(false);

  const cycleSpeed = () => {
    const order = ['1.0x', '1.25x', '1.5x', '2.0x'];
    const next = order[(order.indexOf(playbackRate) + 1) % order.length];
    setPlaybackRate(next);
  };

  const handleShare = () => {
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 1800);
  };

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-14">
      {/* Breadcrumb */}
      <nav className="text-[12.5px] text-slate-500 flex items-center gap-1.5 flex-wrap">
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="hover:text-[#2563EB] cursor-pointer"
        >
          Beranda
        </button>
        <span>/</span>
        <span className="hover:text-[#2563EB] cursor-pointer">Video Tutorial</span>
        <span>/</span>
        <span className="text-slate-700 font-medium">Struktur Data &amp; Algoritma</span>
      </nav>

      {/* Badge + Title + Meta */}
      <div className="mt-3">
        <span className="inline-block px-3 py-0.5 rounded-full bg-[#EF4444] text-white text-[11.5px] font-semibold">
          Video Tutorial
        </span>

        <h1 className="text-[21px] sm:text-[26px] lg:text-[29px] font-extrabold text-slate-900 tracking-tight mt-2.5 leading-snug">
          Tutorial Struktur Data dengan Python: Dari Dasar hingga Advanced
        </h1>

        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-slate-600">
          <span>Oleh InfoLearn Academy</span>
          <span className="text-slate-400">•</span>
          <span>Dipublikasikan: 2024</span>
          <span className="text-slate-400">•</span>
          <span>14 Video (6 Jam)</span>
          <span className="text-slate-400">•</span>
          <span className="inline-flex items-center gap-1 font-medium text-slate-800">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>4.9</span>
            <span className="text-slate-500 font-normal">(2.4k ulasan)</span>
          </span>
          <span className="text-slate-400">•</span>
          <span>12.8k penonton</span>
        </div>
      </div>

      {/* Main 2-Column Body */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-7 items-start">
        {/* Left: Video Player + Controls + Description */}
        <div className="min-w-0">
          {/* Interactive Video Player */}
          <div className="relative rounded-xl overflow-hidden bg-[#181C24] border border-slate-800 shadow-[0_10px_28px_rgba(15,23,42,0.18)] aspect-video select-none">
            {/* Simulated macOS IDE Screen */}
            <div className="absolute inset-0 flex flex-col">
              {/* IDE Top Bar */}
              <div className="h-6 sm:h-7 bg-[#1F242D] border-b border-white/10 px-2.5 sm:px-3 flex items-center justify-between text-[9px] sm:text-[10px] text-slate-400">
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#27C93F]" />
                </div>
                <div className="bg-[#2B313C] px-2 sm:px-3 py-0.5 rounded text-slate-300 font-mono text-[8.5px] sm:text-[10px] truncate max-w-[170px] sm:max-w-none">
                  binary_tree.py — InfoLearn Academy
                </div>
                <div className="w-6 sm:w-10" />
              </div>

              {/* IDE Split Body */}
              <div className="flex-1 grid grid-cols-[1.15fr_0.85fr] overflow-hidden">
                {/* Left: Code Editor & Terminal */}
                <div className="bg-[#161920] border-r border-white/10 p-2 sm:p-3 font-mono text-[7px] sm:text-[10px] md:text-[11px] leading-[1.3] sm:leading-relaxed text-slate-300 flex flex-col justify-between overflow-hidden">
                  <div className="space-y-0.5">
                    <div className="text-slate-500 whitespace-nowrap">1 &nbsp;<span className="text-sky-400">class</span> <span className="text-amber-300">TreeNode</span>:</div>
                    <div className="text-slate-500 whitespace-nowrap">2 &nbsp;&nbsp;&nbsp;<span className="text-sky-400">def</span> <span className="text-blue-300">__init__</span>(self, val):</div>
                    <div className="text-slate-500 whitespace-nowrap">3 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;self.val = val</div>
                    <div className="text-slate-500 whitespace-nowrap">4 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;self.left = <span className="text-purple-400">None</span></div>
                    <div className="text-slate-500 whitespace-nowrap">5 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;self.right = <span className="text-purple-400">None</span></div>
                    <div className="text-slate-500 mt-0.5 sm:mt-1">6</div>
                    <div className="text-slate-500 whitespace-nowrap">7 &nbsp;<span className="text-sky-400">def</span> <span className="text-emerald-300">insert_bst</span>(root, key):</div>
                    <div className="text-slate-500 whitespace-nowrap">8 &nbsp;&nbsp;&nbsp;<span className="text-sky-400">if</span> root <span className="text-sky-400">is None</span>:</div>
                    <div className="text-slate-500 whitespace-nowrap">9 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-sky-400">return</span> TreeNode(key)</div>
                    <div className="hidden sm:block text-slate-500 whitespace-nowrap">10 &nbsp;&nbsp;<span className="text-sky-400">if</span> key &lt; root.val:</div>
                    <div className="hidden sm:block text-slate-500 whitespace-nowrap">11 &nbsp;&nbsp;&nbsp;&nbsp;root.left = insert_bst(root.left, key)</div>
                    <div className="hidden sm:block text-slate-500 whitespace-nowrap">12 &nbsp;&nbsp;<span className="text-sky-400">else</span>:</div>
                    <div className="hidden sm:block text-slate-500 whitespace-nowrap">13 &nbsp;&nbsp;&nbsp;&nbsp;root.right = insert_bst(root.right, key)</div>
                    <div className="hidden sm:block text-slate-500 whitespace-nowrap">14 &nbsp;&nbsp;<span className="text-sky-400">return</span> root</div>
                  </div>

                  {/* Mini Terminal */}
                  <div className="hidden sm:block mt-2 pt-2 border-t border-white/10 text-[9.5px] text-emerald-400/90 space-y-0.5">
                    <div className="text-slate-400 uppercase tracking-wider text-[8.5px]">Terminal</div>
                    <div>$ python3 binary_tree.py</div>
                    <div className="text-slate-300">Inorder Traversal: [1, 3, 4, 6, 7, 8]</div>
                  </div>
                </div>

                {/* Right: Python + Binary Tree Diagram */}
                <div className="bg-gradient-to-br from-[#1B2230] to-[#131822] px-2 pt-3 pb-8 sm:p-4 flex items-center justify-center relative">
                  <div className="flex items-center gap-1.5 sm:gap-4">
                    {/* Python Logo */}
                    <svg viewBox="0 0 48 48" className="w-7 h-7 sm:w-12 sm:h-12 md:w-14 md:h-14 shrink-0 drop-shadow">
                      <path
                        d="M23.8 6c-7.5 0-7 3.2-7 3.2v3.4h7.2v1H14s-4.8-.5-4.8 7 4.2 7.2 4.2 7.2h2.5v-3.5s-.1-4.2 4.1-4.2h7.1s4 .1 4-3.9V9.9S31.7 6 23.8 6zm-4 2.3a1.3 1.3 0 110 2.6 1.3 1.3 0 010-2.6z"
                        fill="#38BDF8"
                      />
                      <path
                        d="M24.2 42c7.5 0 7-3.2 7-3.2v-3.4H24v-1h10s4.8.5 4.8-7-4.2-7.2-4.2-7.2h-2.5v3.5s.1 4.2-4.1 4.2h-7.1s-4-.1-4 3.9v6.3S16.3 42 24.2 42zm4-2.3a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6z"
                        fill="#FACC15"
                      />
                    </svg>

                    {/* Binary Tree Nodes */}
                    <svg viewBox="0 0 110 95" className="w-14 sm:w-24 md:w-28 h-auto" fill="none">
                      <line x1="55" y1="16" x2="30" y2="44" stroke="#64748B" strokeWidth="1.8" />
                      <line x1="55" y1="16" x2="80" y2="44" stroke="#64748B" strokeWidth="1.8" />
                      <line x1="30" y1="44" x2="18" y2="74" stroke="#64748B" strokeWidth="1.8" />
                      <line x1="30" y1="44" x2="42" y2="74" stroke="#64748B" strokeWidth="1.8" />
                      <line x1="80" y1="44" x2="92" y2="74" stroke="#64748B" strokeWidth="1.8" />
                      {[
                        { cx: 55, cy: 16, label: '6' },
                        { cx: 30, cy: 44, label: '3' },
                        { cx: 80, cy: 44, label: '8' },
                        { cx: 18, cy: 74, label: '1' },
                        { cx: 42, cy: 74, label: '4' },
                        { cx: 92, cy: 74, label: '7' },
                      ].map((n) => (
                        <g key={n.label}>
                          <circle cx={n.cx} cy={n.cy} r="10" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.5" />
                          <text
                            x={n.cx}
                            y={n.cy + 3.5}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="9"
                            fontWeight="700"
                          >
                            {n.label}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Instructor PiP Webcam Overlay */}
            <div className="hidden sm:flex absolute top-9 right-3 w-24 h-16 md:w-28 md:h-[72px] rounded-lg overflow-hidden border border-white/25 bg-gradient-to-b from-slate-200 to-slate-300 shadow-lg items-end justify-center">
              <svg viewBox="0 0 80 64" className="w-full h-full">
                <rect width="80" height="64" fill="#E2E8F0" />
                <rect x="6" y="8" width="20" height="24" rx="2" fill="#CBD5E1" />
                <circle cx="44" cy="24" r="10" fill="#F1C2A5" />
                <path d="M34 21c0-6 4.5-10 10-10s10 4 10 10c-2-2-6-3-10-3s-8 1-10 3z" fill="#1E293B" />
                <path d="M24 64c0-11 9-18 20-18s20 7 20 18" fill="#1E3A8A" />
              </svg>
            </div>

            {/* Center Play/Pause Button */}
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Jeda video' : 'Putar video'}
              className="absolute inset-0 m-auto -translate-y-2 sm:translate-y-0 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-xs border border-white/20 flex items-center justify-center text-white transition-transform hover:scale-105 cursor-pointer z-10"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 sm:w-6 sm:h-6 fill-white" />
              ) : (
                <Play className="w-4 h-4 sm:w-6 sm:h-6 fill-white ml-0.5" />
              )}
            </button>

            {/* Bottom Controls Overlay */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/65 to-transparent pt-4 sm:pt-6 pb-2 sm:pb-2.5 px-2.5 sm:px-3.5 z-20">
              {/* Scrubber with enlarged mobile touch target */}
              <div
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pct = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
                  setProgress(Math.round(pct));
                }}
                className="py-2 -my-1 mb-1 sm:mb-1.5 cursor-pointer"
              >
                <div className="w-full h-1.5 bg-white/25 rounded-full relative">
                  <div
                    className="h-full bg-white rounded-full relative"
                    style={{ width: `${progress}%` }}
                  >
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-white shadow" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-white text-[11px] sm:text-[12px]">
                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="hover:text-sky-300 cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" />
                    ) : (
                      <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" />
                    )}
                  </button>
                  <button type="button" className="hover:text-sky-300 cursor-pointer">
                    <SkipForward className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <button type="button" className="hover:text-sky-300 cursor-pointer">
                    <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <span className="font-mono text-[10.5px] sm:text-[11.5px] text-slate-200">
                    18:42 / 42:15
                  </span>
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={cycleSpeed}
                    className="px-1.5 py-0.5 rounded bg-white/15 hover:bg-white/25 font-mono text-[10px] sm:text-[11px] cursor-pointer"
                  >
                    {playbackRate}
                  </button>
                  <button type="button" className="hover:text-sky-300 cursor-pointer" aria-label="Subtitle">
                    <Captions className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <button type="button" className="hidden sm:inline-flex hover:text-sky-300 cursor-pointer" aria-label="Picture in Picture">
                    <PictureInPicture2 className="w-4 h-4" />
                  </button>
                  <button type="button" className="hidden sm:inline-flex hover:text-sky-300 cursor-pointer" aria-label="Mode Teater">
                    <Monitor className="w-4 h-4" />
                  </button>
                  <button type="button" className="hover:text-sky-300 cursor-pointer" aria-label="Layar Penuh">
                    <Maximize className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons Row */}
          <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 sm:gap-3">
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={onToggleFavorite}
                className={`col-span-2 sm:col-span-1 px-3.5 sm:px-4 py-2.5 sm:py-2 rounded-lg border text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  isFavorite
                    ? 'bg-[#2563EB] border-[#2563EB] text-white'
                    : 'bg-white border-[#2563EB] text-[#2563EB] hover:bg-blue-50'
                }`}
              >
                <Star className={`w-4 h-4 shrink-0 ${isFavorite ? 'fill-white' : ''}`} />
                <span>{isFavorite ? 'Tersimpan di Favorit' : 'Simpan ke Favorit'}</span>
              </button>

              <button
                type="button"
                className="px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[12.5px] sm:text-[13px] font-medium flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4 text-slate-500 shrink-0" />
                <span>Unduh Modul</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="px-3 sm:px-4 py-2.5 sm:py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[12.5px] sm:text-[13px] font-medium flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                {copiedShare ? (
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Share2 className="w-4 h-4 text-slate-500 shrink-0" />
                )}
                <span>{copiedShare ? 'Tautan Disalin' : 'Bagikan'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                onAskTutor('Jelaskan implementasi Binary Search Tree di Python dari video ini')
              }
              className="w-full sm:w-auto px-5 py-2.5 sm:py-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#2563EB] hover:opacity-95 text-white text-[13px] font-semibold shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 fill-white/30" />
              <span>Tanya Smart Tutor AI</span>
            </button>
          </div>

          {/* Detail Tabs */}
          <div className="mt-6 border-b border-slate-200 flex items-center gap-6 sm:gap-7 overflow-x-auto no-scrollbar">
            {[
              { id: 'deskripsi', label: 'Deskripsi' },
              { id: 'kurikulum', label: 'Kurikulum Video' },
              { id: 'diskusi', label: 'Diskusi' },
              { id: 'catatan', label: 'Catatan' },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-2.5 text-[14px] whitespace-nowrap cursor-pointer transition-colors ${
                    isActive
                      ? 'text-[#2563EB] font-bold'
                      : 'text-slate-600 hover:text-slate-900 font-medium'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2563EB] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Panels */}
          <div className="mt-4">
            {activeTab === 'deskripsi' && (
              <div>
                <h2 className="text-[17px] font-bold text-slate-900">Deskripsi</h2>
                <p className="text-[14px] text-slate-700 leading-relaxed mt-2">
                  Panduan video interaktif mempelajari Array, Linked List, Stack, Queue, Tree, dan
                  Graph menggunakan Python. Sesuai analisis query pada basis data terdistribusi
                  menggunakan MongoDB dan PostgreSQL.
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200 border border-slate-300 overflow-hidden flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 40 40" className="w-full h-full">
                      <rect width="40" height="40" fill="#E2E8F0" />
                      <circle cx="20" cy="15" r="7" fill="#D4A383" />
                      <path d="M13 13c0-4 3-7 7-7s7 3 7 7c-2-1.5-4.5-2-7-2s-5 .5-7 2z" fill="#1E293B" />
                      <path d="M8 40c0-7 5-11 12-11s12 4 12 11" fill="#1E3A8A" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[14px] font-bold text-slate-900">
                      Iyay, S.Kom., M.T.
                    </div>
                    <div className="text-[12px] text-slate-500">
                      Senior Software Engineer &amp; Instructor
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5 text-[12.5px] font-medium text-slate-500">
                  <span>#Python</span>
                  <span>#StrukturData</span>
                  <span>#Algoritma</span>
                  <span>#BasisData</span>
                </div>
              </div>
            )}

            {activeTab === 'kurikulum' && (
              <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
                {CURRICULUM_ITEMS.map((item) => (
                  <div
                    key={item.num}
                    className={`px-3.5 sm:px-4 py-3 flex items-center justify-between gap-3 ${
                      item.active ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-full text-[11.5px] font-bold flex items-center justify-center shrink-0 ${
                          item.active
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`text-[13px] sm:text-[13.5px] leading-snug ${
                          item.active ? 'font-bold text-[#2563EB]' : 'font-medium text-slate-800'
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                    <span className="text-[12px] font-mono text-slate-500 shrink-0">{item.duration}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'diskusi' && (
              <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
                <div className="text-[13.5px] font-bold text-slate-900">
                  Tanya Jawab Materi (2 Diskusi)
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 text-[13px]">
                  <p className="font-semibold text-slate-800">Nadia Putri • 2 jam lalu</p>
                  <p className="text-slate-600 mt-1">
                    Apakah rekursi pada fungsi insert_bst aman untuk kedalaman tree di atas 1000 node di Python?
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'catatan' && (
              <div className="bg-white rounded-xl border border-slate-200 p-4">
                <label className="block text-[13px] font-bold text-slate-800 mb-2">
                  Catatan Pribadi Anda
                </label>
                <textarea
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  rows={3}
                  className="w-full rounded-lg border border-slate-200 p-3 text-base sm:text-[13px] text-slate-700 focus:outline-none focus:border-[#2563EB]"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right: Rekomendasi Literatur Terkait */}
        <aside>
          <h2 className="text-[18px] font-bold text-slate-900 mb-3.5">
            Rekomendasi Literatur Terkait
          </h2>

          <div className="space-y-3.5">
            {VIDEO_RELATED_LITERATURE.map((item) => (
              <article
                key={item.id}
                onClick={() => onNavigate('katalog')}
                className="bg-white rounded-2xl border border-slate-200/85 p-3.5 shadow-xs hover:shadow-md hover:border-blue-200 transition-all flex items-center gap-4 cursor-pointer"
              >
                <div className="w-[74px] h-[98px] shrink-0 bg-slate-100 rounded-lg p-1.5 flex items-center justify-center">
                  <MaterialCover
                    variant={item.coverVariant}
                    title={item.coverTitle}
                    subtitle={item.coverSubtitle}
                    compact
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getFormatBadgeClass(
                      item.format
                    )}`}
                  >
                    {item.format}
                  </span>

                  <h3 className="font-bold text-[14.5px] text-slate-900 leading-snug mt-1.5 line-clamp-2">
                    {item.title}
                  </h3>

                  <div className="mt-1.5 text-[12px] text-slate-500 flex items-center flex-wrap gap-1.5">
                    <span>{item.meta}</span>
                    {item.rating && (
                      <span className="inline-flex items-center gap-0.5 text-slate-700 font-medium">
                        <span>•</span>
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <span>{item.rating}</span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </main>
  );
};
