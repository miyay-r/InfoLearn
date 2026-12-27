import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Captions,
  Check,
  ChevronLeft,
  Clock,
  Download,
  Loader2,
  Maximize,
  Monitor,
  Pause,
  PictureInPicture2,
  Play,
  Search,
  Share2,
  SkipForward,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import { VIDEO_RELATED_LITERATURE, VIDEO_TUTORIALS } from '../data/mockMaterials';
import { getFormatBadgeClass } from '../components/MaterialCard';
import { MaterialCover } from '../components/MaterialCover';
import { copyTextSafely } from '../utils/clipboard';

const FILTER_CHIPS = [
  'Semua',
  'Seri Tutorial',
  'Buku',
  'Jurnal Ilmiah',
  'Karya Ilmiah',
  'Basis Data',
  'Machine Learning',
  'Struktur Data',
];

const AVATAR_COLORS = [
  'bg-[#2563EB] text-white',
  'bg-[#0D9488] text-white',
  'bg-[#4F46E5] text-white',
  'bg-[#D97706] text-white',
  'bg-[#0284C7] text-white',
  'bg-[#0F766E] text-white',
  'bg-[#7C3AED] text-white',
  'bg-[#DC2626] text-white',
];

function getInitials(name) {
  const cleaned = String(name || 'IL')
    .replace(/\b(Dr|Ir|Prof|S\.Kom|M\.T|et al)\.?,?/gi, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'IL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function renderPlayerVisual(visualMode) {
  if (visualMode === 'database') {
    return (
      <svg viewBox="0 0 110 95" className="w-16 sm:w-28 h-auto" fill="none">
        <ellipse cx="55" cy="22" rx="30" ry="10" fill="#7DD3FC" fillOpacity="0.92" />
        <path d="M25 22v20c0 5.5 13.4 10 30 10s30-4.5 30-10V22" fill="#38BDF8" fillOpacity="0.65" />
        <path d="M25 42v20c0 5.5 13.4 10 30 10s30-4.5 30-10V42" fill="#0284C7" fillOpacity="0.85" />
        <ellipse cx="55" cy="22" rx="30" ry="10" stroke="#BAE6FD" strokeWidth="1.6" />
        <text x="55" y="88" textAnchor="middle" fill="#BAE6FD" fontSize="9" fontWeight="700">
          3NF • B-Tree Index
        </text>
      </svg>
    );
  }
  if (visualMode === 'ml') {
    return (
      <svg viewBox="0 0 116 95" className="w-16 sm:w-28 h-auto" fill="none">
        <line x1="22" y1="24" x2="58" y2="44" stroke="#5EEAD4" strokeWidth="2" />
        <line x1="22" y1="64" x2="58" y2="44" stroke="#5EEAD4" strokeWidth="2" />
        <line x1="58" y1="44" x2="94" y2="24" stroke="#93C5FD" strokeWidth="2" />
        <line x1="58" y1="44" x2="94" y2="64" stroke="#93C5FD" strokeWidth="2" />
        <circle cx="22" cy="24" r="9" fill="#2DD4BF" />
        <circle cx="22" cy="64" r="9" fill="#38BDF8" />
        <circle cx="58" cy="44" r="11" fill="#FACC15" />
        <circle cx="94" cy="24" r="9" fill="#60A5FA" />
        <circle cx="94" cy="64" r="9" fill="#2DD4BF" />
        <text x="58" y="88" textAnchor="middle" fill="#99F6E4" fontSize="9" fontWeight="700">
          RF 96.4% vs SVM
        </text>
      </svg>
    );
  }
  if (visualMode === 'microservices') {
    return (
      <svg viewBox="0 0 116 95" className="w-16 sm:w-28 h-auto" fill="none">
        <line x1="30" y1="30" x2="58" y2="48" stroke="#A5B4FC" strokeWidth="2" />
        <line x1="86" y1="30" x2="58" y2="48" stroke="#A5B4FC" strokeWidth="2" />
        <line x1="58" y1="48" x2="58" y2="70" stroke="#A5B4FC" strokeWidth="2" />
        <rect x="14" y="12" width="32" height="22" rx="6" fill="#60A5FA" />
        <rect x="70" y="12" width="32" height="22" rx="6" fill="#818CF8" />
        <rect x="38" y="54" width="40" height="24" rx="6" fill="#38BDF8" />
        <text x="30" y="26" textAnchor="middle" fill="#0F172A" fontSize="7.5" fontWeight="800">PG</text>
        <text x="86" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800">Mongo</text>
        <text x="58" y="69" textAnchor="middle" fill="#0F172A" fontSize="7.5" fontWeight="800">Cache</text>
      </svg>
    );
  }
  if (visualMode === 'security') {
    return (
      <svg viewBox="0 0 110 95" className="w-16 sm:w-28 h-auto" fill="none">
        <path
          d="M55 10L24 23v22c0 19 13.2 34 31 38 17.8-4 31-19 31-38V23L55 10z"
          stroke="#5EEAD4"
          strokeWidth="3"
          fill="#0F766E"
          fillOpacity="0.45"
        />
        <circle cx="55" cy="46" r="10" fill="#99F6E4" />
        <text x="55" y="49" textAnchor="middle" fill="#0F172A" fontSize="8" fontWeight="800">
          PoA
        </text>
      </svg>
    );
  }
  if (visualMode === 'agile') {
    return (
      <svg viewBox="0 0 110 95" className="w-16 sm:w-28 h-auto" fill="none">
        <circle cx="55" cy="46" r="26" stroke="#60A5FA" strokeWidth="4.5" strokeDasharray="112 36" />
        <path d="M74 22L85 26L79 37" fill="#60A5FA" />
        <circle cx="55" cy="46" r="10" fill="#93C5FD" />
        <text x="55" y="88" textAnchor="middle" fill="#BAE6FD" fontSize="9" fontWeight="700">
          Sprint Cycle
        </text>
      </svg>
    );
  }
  if (visualMode === 'cnn') {
    return (
      <svg viewBox="0 0 110 95" className="w-16 sm:w-28 h-auto" fill="none">
        <path d="M24 32V18h14M72 18h14v14M86 60v14H72M38 74H24V60" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="55" cy="39" r="11" stroke="#38BDF8" strokeWidth="3" />
        <path d="M37 64c4-8 10-12 18-12s14 4 18 12" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        <text x="55" y="88" textAnchor="middle" fill="#BAE6FD" fontSize="8.5" fontWeight="700">
          26.4 FPS • 95.1%
        </text>
      </svg>
    );
  }
  return (
    <div className="flex items-center gap-1.5 sm:gap-4">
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
  );
}

function getSourceBadgeClass(sourceFormat) {
  switch (sourceFormat) {
    case 'Buku':
      return 'bg-[#3B82F6] text-white';
    case 'Jurnal Ilmiah':
      return 'bg-[#10B981] text-white';
    case 'Karya Ilmiah':
      return 'bg-[#F59E0B] text-white';
    default:
      return 'bg-[#EF4444] text-white';
  }
}

export const VideoTutorialPage = ({
  selectedVideoId,
  onSelectVideo,
  onCloseVideo,
  bookmarkedIds = [],
  onToggleBookmark,
  onNavigate,
  onAskTutor,
  onOpenCatalogMaterial,
}) => {
  const activeVideo = useMemo(
    () => (selectedVideoId ? VIDEO_TUTORIALS.find((v) => v.id === selectedVideoId) || null : null),
    [selectedVideoId]
  );

  // Browse Home state (YouTube-style feed)
  const [activeChip, setActiveChip] = useState('Semua');
  const [browseQuery, setBrowseQuery] = useState('');

  // Watch View state
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState('1.0x');
  const [progress, setProgress] = useState(activeVideo?.defaultProgress ?? 0);
  const [activeTab, setActiveTab] = useState('deskripsi');
  const [noteText, setNoteText] = useState(activeVideo?.defaultNote ?? '');
  const [copiedShare, setCopiedShare] = useState(false);
  const [isDownloadingVideo, setIsDownloadingVideo] = useState(false);
  const [downloadedVideoId, setDownloadedVideoId] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    if (!activeVideo) {
      setIsPlaying(false);
      return;
    }
    setIsPlaying(false);
    setProgress(activeVideo.defaultProgress);
    setNoteText(activeVideo.defaultNote);
    setDownloadedVideoId(null);
    setActiveTab('deskripsi');
  }, [activeVideo]);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const filteredVideos = useMemo(() => {
    const q = browseQuery.trim().toLowerCase();
    return VIDEO_TUTORIALS.filter((video) => {
      if (activeChip !== 'Semua') {
        const formatMatch = video.sourceFormat === activeChip;
        const tagMatch = video.tags.some((t) =>
          t.toLowerCase().includes(activeChip.toLowerCase().replace(/\s+/g, ''))
        );
        const textMatch =
          video.title.toLowerCase().includes(activeChip.toLowerCase()) ||
          video.breadcrumbLabel.toLowerCase().includes(activeChip.toLowerCase());
        if (!formatMatch && !tagMatch && !textMatch) return false;
      }
      if (!q) return true;
      return (
        video.title.toLowerCase().includes(q) ||
        video.instructorName.toLowerCase().includes(q) ||
        video.sourceFormat.toLowerCase().includes(q) ||
        video.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeChip, browseQuery]);

  const handleOpenVideo = (videoId) => {
    onSelectVideo?.(videoId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitVideo = () => {
    setIsPlaying(false);
    onCloseVideo?.();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- MODE 1: YouTube-Style Browse Home ---
  if (!activeVideo) {
    return (
      <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-16">
        {/* Top Row: Title + Compact Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h1 className="text-[22px] sm:text-[26px] font-extrabold text-slate-900 tracking-tight">
              Video Tutorial
            </h1>
            <p className="text-[13.5px] text-slate-600 mt-0.5">
              Pilih video pembahasan buku, jurnal ilmiah, dan karya ilmiah yang ingin Anda tonton.
            </p>
          </div>

          <div className="w-full md:w-[320px] h-11 sm:h-10 px-3.5 rounded-full bg-white border border-slate-200 shadow-xs flex items-center gap-2 focus-within:border-[#2563EB]">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={browseQuery}
              onChange={(e) => setBrowseQuery(e.target.value)}
              placeholder="Cari video tutorial..."
              aria-label="Cari video tutorial"
              className="w-full bg-transparent text-base sm:text-[13.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
        </div>

        {/* YouTube-Style Category Chips */}
        <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {FILTER_CHIPS.map((chip) => {
            const isActive = activeChip === chip;
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setActiveChip(chip)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200/90 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>

        {/* YouTube-Style Video Grid */}
        {filteredVideos.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-7">
            {filteredVideos.map((video, idx) => {
              const bookmarkKey = video.linkedMaterialId || video.id;
              const isSaved = bookmarkedIds.includes(bookmarkKey);
              const avatarStyle = AVATAR_COLORS[idx % AVATAR_COLORS.length];

              return (
                <article
                  key={video.id}
                  onClick={() => handleOpenVideo(video.id)}
                  className="group flex flex-col cursor-pointer"
                >
                  {/* 16:9 Thumbnail */}
                  <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#0F274A] shadow-xs">
                    <span
                      className={`absolute top-2.5 left-2.5 z-20 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold shadow-xs ${getSourceBadgeClass(
                        video.sourceFormat
                      )}`}
                    >
                      {video.sourceFormat}
                    </span>

                    <span className="absolute bottom-2 right-2 z-20 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-900/90 text-white text-[11px] font-mono font-semibold">
                      <Clock className="w-3 h-3" />
                      <span>{video.durationLabel}</span>
                    </span>

                    <div className="w-full h-full transition-transform duration-200 group-hover:scale-[1.03]">
                      <MaterialCover variant={video.coverVariant} title={video.coverTitle} />
                    </div>
                  </div>

                  {/* YouTube-Style Meta Row below thumbnail */}
                  <div className="mt-3 flex items-start gap-3">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-[11.5px] font-bold shrink-0 mt-0.5 ${avatarStyle}`}
                      aria-hidden="true"
                    >
                      {getInitials(video.instructorName)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h2 className="font-bold text-[14.5px] text-slate-900 leading-snug line-clamp-2 group-hover:text-[#2563EB] transition-colors">
                        {video.title}
                      </h2>
                      <p className="text-[12.5px] text-slate-600 mt-1 line-clamp-1">
                        {video.instructorName}
                      </p>
                      <div className="text-[12px] text-slate-500 mt-0.5 flex items-center flex-wrap gap-x-1.5 gap-y-0.5">
                        <span>{video.viewers}</span>
                        <span>•</span>
                        <span>{video.year}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-0.5 text-slate-700 font-medium">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          <span>{video.rating}</span>
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-label={isSaved ? 'Hapus dari favorit' : 'Simpan video ke favorit'}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark?.(bookmarkKey);
                      }}
                      className="p-1.5 -mr-1.5 rounded-lg text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 transition-colors shrink-0 cursor-pointer"
                    >
                      <Bookmark
                        className={`w-4 h-4 ${isSaved ? 'fill-[#2563EB] text-[#2563EB]' : ''}`}
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="text-[15px] font-semibold text-slate-800">
              Tidak ada video tutorial yang cocok dengan pencarian Anda.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveChip('Semua');
                setBrowseQuery('');
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-[13px] font-semibold cursor-pointer"
            >
              Tampilkan Semua Video
            </button>
          </div>
        )}
      </main>
    );
  }

  // --- MODE 2: Video Watch & Player View ---
  const isFavorite = bookmarkedIds.includes(activeVideo.linkedMaterialId || activeVideo.id);
  const otherVideos = VIDEO_TUTORIALS.filter((v) => v.id !== activeVideo.id);

  const cycleSpeed = () => {
    const order = ['1.0x', '1.25x', '1.5x', '2.0x'];
    const next = order[(order.indexOf(playbackRate) + 1) % order.length];
    setPlaybackRate(next);
  };

  const handleDownloadVideo = () => {
    if (isDownloadingVideo) return;
    setIsDownloadingVideo(true);
    setTimeout(() => {
      setIsDownloadingVideo(false);
      setDownloadedVideoId(activeVideo.id);
      setToastMessage(`Unduhan video berhasil: "${activeVideo.title}" siap diputar offline.`);
    }, 650);
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/video-tutorial?video=${encodeURIComponent(
      activeVideo.id
    )}`;
    const ok = await copyTextSafely(shareUrl);
    setCopiedShare(true);
    setToastMessage(
      ok
        ? 'Tautan video tutorial berhasil disalin ke papan klip.'
        : 'Tautan video siap dibagikan dari bilah alamat browser.'
    );
    setTimeout(() => setCopiedShare(false), 1800);
  };

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-14">
      {/* Non-intrusive Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-4 sm:right-6 z-50 max-w-[360px] bg-slate-900 text-white px-4 py-3 rounded-xl shadow-[0_12px_32px_rgba(15,23,42,0.3)] border border-slate-700 flex items-center gap-2.5 text-[13px] font-medium"
        >
          <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <Check className="w-4 h-4" />
          </span>
          <span className="leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* Top Back Button ("<") + Breadcrumb */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={handleExitVideo}
          aria-label="Kembali ke beranda video tutorial"
          title="Kembali ke beranda video tutorial"
          className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:bg-slate-100 hover:border-slate-300 text-slate-800 shadow-xs flex items-center justify-center transition-colors shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <nav className="text-[12.5px] text-slate-500 flex items-center gap-1.5 flex-wrap min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            className="hover:text-[#2563EB] cursor-pointer"
          >
            Beranda
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={handleExitVideo}
            className="hover:text-[#2563EB] cursor-pointer"
          >
            Video Tutorial
          </button>
          <span>/</span>
          <span className="text-slate-700 font-medium truncate">{activeVideo.breadcrumbLabel}</span>
        </nav>
      </div>

      {/* Badge + Title + Meta */}
      <div className="mt-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#EF4444] text-white text-[11.5px] font-semibold">
            Video Tutorial
          </span>
          <span
            className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getSourceBadgeClass(
              activeVideo.sourceFormat
            )}`}
          >
            {activeVideo.sourceLabel}
          </span>
        </div>

        <h1 className="text-[21px] sm:text-[26px] lg:text-[29px] font-extrabold text-slate-900 tracking-tight mt-2.5 leading-snug">
          {activeVideo.title}
        </h1>

        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-slate-600">
          <span>{activeVideo.authorLine}</span>
          <span className="text-slate-400">•</span>
          <span>Dipublikasikan: {activeVideo.year}</span>
          <span className="text-slate-400">•</span>
          <span>{activeVideo.videoCountLabel}</span>
          <span className="text-slate-400">•</span>
          <span className="inline-flex items-center gap-1 font-medium text-slate-800">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>{activeVideo.rating}</span>
            <span className="text-slate-500 font-normal">({activeVideo.reviewCount})</span>
          </span>
          <span className="text-slate-400">•</span>
          <span>{activeVideo.viewers}</span>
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
                <div className="bg-[#2B313C] px-2 sm:px-3 py-0.5 rounded text-slate-300 font-mono text-[8.5px] sm:text-[10px] truncate max-w-[175px] sm:max-w-none">
                  {activeVideo.ideFileName}
                </div>
                <div className="w-6 sm:w-10" />
              </div>

              {/* IDE Split Body */}
              <div className="flex-1 grid grid-cols-[1.15fr_0.85fr] overflow-hidden">
                <div className="bg-[#161920] border-r border-white/10 p-2 sm:p-3 font-mono text-[7px] sm:text-[10px] md:text-[11px] leading-[1.32] sm:leading-relaxed text-slate-300 flex flex-col justify-between overflow-hidden">
                  <div className="space-y-0.5">
                    {activeVideo.ideLines.map((line, index) => (
                      <div
                        key={`${activeVideo.id}-line-${index}`}
                        className={`${index >= 9 ? 'hidden sm:block' : ''} text-slate-400 whitespace-nowrap truncate`}
                      >
                        <span className="inline-block w-4 text-slate-600 select-none">
                          {index + 1}
                        </span>
                        <span className="text-sky-200/95">{line || ' '}</span>
                      </div>
                    ))}
                  </div>

                  <div className="hidden sm:block mt-2 pt-2 border-t border-white/10 text-[9.5px] text-emerald-400/90 space-y-0.5">
                    <div className="text-slate-400 uppercase tracking-wider text-[8.5px]">
                      Terminal
                    </div>
                    {activeVideo.terminalLines.map((tLine, idx) => (
                      <div
                        key={`${activeVideo.id}-term-${idx}`}
                        className={idx > 0 ? 'text-slate-300 truncate' : 'truncate'}
                      >
                        {tLine}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#1B2230] to-[#131822] px-2 pt-3 pb-8 sm:p-4 flex items-center justify-center relative">
                  {renderPlayerVisual(activeVideo.visualMode)}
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

              <div className="flex items-center justify-between gap-2 text-white text-[11px] sm:text-[12px]">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="hover:text-sky-300 cursor-pointer shrink-0"
                    aria-label={isPlaying ? 'Jeda' : 'Putar'}
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" />
                    ) : (
                      <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" />
                    )}
                  </button>
                  <button
                    type="button"
                    className="hidden sm:inline-flex hover:text-sky-300 cursor-pointer shrink-0"
                    aria-label="Video berikutnya"
                    onClick={() => {
                      const idx = VIDEO_TUTORIALS.findIndex((v) => v.id === activeVideo.id);
                      const next = VIDEO_TUTORIALS[(idx + 1) % VIDEO_TUTORIALS.length];
                      handleOpenVideo(next.id);
                    }}
                  >
                    <SkipForward className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <button type="button" className="hover:text-sky-300 cursor-pointer shrink-0" aria-label="Volume">
                    <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <span className="font-mono tabular-nums text-[10.5px] sm:text-[11.5px] text-slate-200 whitespace-nowrap">
                    {activeVideo.currentTimeLabel} / {activeVideo.durationLabel}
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
                onClick={() => onToggleBookmark?.(activeVideo.linkedMaterialId || activeVideo.id)}
                className={`col-span-2 sm:col-span-1 min-h-[44px] sm:min-h-[40px] px-3.5 sm:px-4 py-2 rounded-lg border text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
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
                onClick={handleDownloadVideo}
                disabled={isDownloadingVideo}
                className={`min-h-[44px] sm:min-h-[40px] px-3 sm:px-4 py-2 rounded-lg border text-[12.5px] sm:text-[13px] font-medium flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap transition-colors ${
                  downloadedVideoId === activeVideo.id
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                    : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                {isDownloadingVideo ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#2563EB] shrink-0" />
                ) : downloadedVideoId === activeVideo.id ? (
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Download className="w-4 h-4 text-slate-500 shrink-0" />
                )}
                <span>
                  {isDownloadingVideo
                    ? 'Mengunduh...'
                    : downloadedVideoId === activeVideo.id
                    ? 'Video Terunduh'
                    : 'Unduh Video'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="min-h-[44px] sm:min-h-[40px] px-3 sm:px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[12.5px] sm:text-[13px] font-medium flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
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
                onAskTutor(`Jelaskan poin penting dari video tutorial "${activeVideo.title}"`)
              }
              className="w-full sm:w-auto min-h-[44px] sm:min-h-[40px] px-5 py-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#2563EB] hover:opacity-95 text-white text-[13px] font-semibold shadow-sm flex items-center justify-center gap-2 cursor-pointer"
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
                  {activeVideo.description}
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
                      {activeVideo.instructorName}
                    </div>
                    <div className="text-[12px] text-slate-500">
                      {activeVideo.instructorRole}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5 text-[12.5px] font-medium text-slate-500">
                  {activeVideo.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'kurikulum' && (
              <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
                {activeVideo.curriculum.map((item) => (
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
                    <span className="text-[12px] font-mono text-slate-500 shrink-0">
                      {item.duration}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'diskusi' && (
              <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
                <div className="text-[13.5px] font-bold text-slate-900">
                  Tanya Jawab Materi (1 Diskusi)
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100 text-[13px]">
                  <p className="font-semibold text-slate-800">
                    {activeVideo.discussion.author} • {activeVideo.discussion.timeAgo}
                  </p>
                  <p className="text-slate-600 mt-1">{activeVideo.discussion.text}</p>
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
                onClick={() => onOpenCatalogMaterial?.(item.id)}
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

      {/* Bottom: Other Videos Queue */}
      <section className="mt-12 pt-8 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="text-[19px] sm:text-[21px] font-extrabold text-slate-900 tracking-tight">
              Video Tutorial Lainnya
            </h2>
            <p className="text-[13px] text-slate-600 mt-0.5">
              Lanjutkan menonton pembahasan buku, jurnal ilmiah, dan karya ilmiah lainnya.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExitVideo}
            className="text-[13px] font-semibold text-[#2563EB] hover:underline self-start sm:self-auto cursor-pointer"
          >
            Lihat Semua Video
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-6">
          {otherVideos.map((video) => (
            <article
              key={video.id}
              onClick={() => handleOpenVideo(video.id)}
              className="group flex flex-col cursor-pointer"
            >
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#0F274A] shadow-xs">
                <span
                  className={`absolute top-2 left-2 z-20 px-2 py-0.5 rounded-full text-[10px] font-semibold shadow-xs ${getSourceBadgeClass(
                    video.sourceFormat
                  )}`}
                >
                  {video.sourceFormat}
                </span>
                <span className="absolute bottom-2 right-2 z-20 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-900/90 text-white text-[10.5px] font-mono">
                  <Clock className="w-3 h-3" />
                  <span>{video.durationLabel}</span>
                </span>
                <div className="w-full h-full transition-transform duration-200 group-hover:scale-[1.03]">
                  <MaterialCover variant={video.coverVariant} title={video.coverTitle} />
                </div>
              </div>
              <h3 className="mt-2.5 font-bold text-[13.5px] text-slate-900 leading-snug line-clamp-2 group-hover:text-[#2563EB] transition-colors">
                {video.title}
              </h3>
              <p className="text-[12px] text-slate-500 mt-1 line-clamp-1">
                {video.instructorName} • {video.year}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};
