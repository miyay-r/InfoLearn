import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { LearningMaterial, MaterialFormat, PageId } from '../types/infolearn';
import { HeroRobotIllustration } from '../components/HeroRobotIllustration';
import { MaterialCard } from '../components/MaterialCard';

interface BerandaPageProps {
  materials: LearningMaterial[];
  onNavigate: (page: PageId) => void;
  onSearchKatalog: (query: string) => void;
  onAskTutor: (prompt?: string) => void;
  onOpenMaterial: (material: LearningMaterial) => void;
}

const POPULAR_TOPICS = [
  '#BasisData',
  '#StrukturData',
  '#Normalisasi',
  '#MachineLearning',
  '#JaringanKomputer',
  '#RekayasaPerangkatLunak',
];

const CATEGORY_TABS: Array<'Semua' | MaterialFormat> = [
  'Semua',
  'Buku',
  'Jurnal Ilmiah',
  'Karya Ilmiah',
  'Video Tutorial',
];

export const BerandaPage: React.FC<BerandaPageProps> = ({
  materials,
  onNavigate,
  onSearchKatalog,
  onAskTutor,
  onOpenMaterial,
}) => {
  const [heroQuery, setHeroQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'Semua' | MaterialFormat>('Semua');

  const filteredPopular =
    activeTab === 'Semua'
      ? materials.slice(0, 4)
      : materials.filter((item) => item.format === activeTab).slice(0, 4);

  return (
    <main className="pb-20 sm:pb-16">
      {/* Hero Section with subtle right-side grid */}
      <section className="relative overflow-hidden border-b border-slate-100/80 bg-gradient-to-b from-white/70 to-[#F7F9FC]">
        {/* Right-side faint blueprint grid */}
        <div
          className="absolute right-0 top-0 bottom-0 w-full md:w-[48%] opacity-45 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
            backgroundSize: '30px 30px',
            maskImage: 'linear-gradient(to left, black 35%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to left, black 35%, transparent 100%)',
          }}
        />

        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-6 sm:pb-7 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Left Copy & Search */}
            <div className="flex-1 max-w-[780px]">
              <h1 className="text-[24px] sm:text-[30px] lg:text-[34px] font-extrabold text-slate-900 tracking-tight leading-tight">
                Platform Belajar Informatika &amp; Repositori Literasi Cerdas
              </h1>
              <p className="text-[14px] sm:text-[15.5px] text-slate-600 mt-2">
                Akses ribuan literatur, jurnal, buku, dan video tutorial yang dibantu asisten AI interaktif.
              </p>

              {/* Search Bar + CTAs */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onSearchKatalog(heroQuery);
                }}
                className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3"
              >
                <div className="flex-1 h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl bg-white border border-slate-200/90 shadow-xs flex items-center gap-2.5 focus-within:border-[#2563EB] transition-colors">
                  <Search className="w-[18px] h-[18px] text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Cari topik, buku, jurnal, atau tutorial informatika..."
                    className="w-full bg-transparent text-[13.5px] sm:text-[14px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 shrink-0">
                  <button
                    type="submit"
                    className="flex-1 sm:flex-none h-11 sm:h-12 px-5 sm:px-6 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-[13.5px] sm:text-[14px] shadow-sm transition-colors cursor-pointer"
                  >
                    Cari
                  </button>

                  <button
                    type="button"
                    onClick={() => onAskTutor(heroQuery.trim() || undefined)}
                    className="flex-[2] sm:flex-none h-11 sm:h-12 px-4 sm:px-5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#2563EB] hover:opacity-95 text-white font-semibold text-[13.5px] sm:text-[14px] shadow-[0_6px_18px_rgba(99,102,241,0.32)] flex items-center justify-center gap-2 transition-opacity cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-4 h-4 fill-white/30 shrink-0" />
                    <span>Tanya Smart Tutor AI</span>
                  </button>
                </div>
              </form>

              {/* Topik Populer */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="text-[12.5px] sm:text-[13px] font-medium text-slate-600 mr-1">
                  Topik Populer:
                </span>
                {POPULAR_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => onSearchKatalog(topic.replace('#', ''))}
                    className="px-2.5 sm:px-3 py-1 rounded-full bg-white border border-slate-200 text-[12px] sm:text-[12.5px] font-medium text-slate-600 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors cursor-pointer"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Mascot (visible on md+ tablet & desktop) */}
            <div className="hidden md:flex items-center justify-center shrink-0 lg:pr-4">
              <HeroRobotIllustration />
            </div>
          </div>

          {/* Smart Tutor AI Promo Banner */}
          <div className="mt-7 rounded-2xl p-[1.5px] bg-gradient-to-r from-[#A855F7]/65 via-[#6366F1]/55 to-[#3B82F6]/65 shadow-[0_4px_20px_rgba(99,102,241,0.08)]">
            <div className="rounded-[14.5px] bg-gradient-to-r from-[#F5F3FF] via-[#F2F5FF] to-[#EEF5FF] px-5 sm:px-6 py-4">
              <div className="flex items-center gap-2 text-[16px] font-bold text-slate-900">
                <Sparkles className="w-4 h-4 text-[#6366F1] fill-[#6366F1]/20" />
                <span>Smart Tutor AI</span>
                <Sparkles className="w-4 h-4 text-[#3B82F6] fill-[#3B82F6]/20" />
              </div>
              <p className="text-[13.5px] text-slate-600 mt-1">
                Butuh rangkuman atau penjelasan cepat? Tanyakan topik basis data atau algoritma.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onAskTutor('Jelaskan Normalisasi 3NF')}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-indigo-200/80 text-[12.5px] font-medium text-slate-700 hover:border-[#6366F1] hover:text-[#4F46E5] transition-colors cursor-pointer"
                >
                  Jelaskan Normalisasi 3NF
                </button>
                <button
                  type="button"
                  onClick={() => onAskTutor('Rekomendasi Buku Struktur Data')}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-indigo-200/80 text-[12.5px] font-medium text-slate-700 hover:border-[#6366F1] hover:text-[#4F46E5] transition-colors cursor-pointer"
                >
                  Rekomendasi Buku Struktur Data
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rekomendasi Materi Terpopuler */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 mt-7 sm:mt-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
          <h2 className="text-[18px] sm:text-[20px] font-bold text-slate-900">
            Rekomendasi Materi Terpopuler
          </h2>

          <div className="flex items-center gap-5 sm:gap-6 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative pb-1.5 text-[13.5px] whitespace-nowrap cursor-pointer transition-colors ${
                    isActive
                      ? 'font-bold text-slate-900'
                      : 'font-medium text-slate-600 hover:text-[#2563EB]'
                  }`}
                >
                  {tab}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2563EB] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredPopular.map((item) => (
            <MaterialCard
              key={item.id}
              material={item}
              variant="beranda"
              onOpenMaterial={onOpenMaterial}
            />
          ))}
        </div>
      </section>

      {/* Floating Bottom-Right Smart Tutor AI Pill */}
      <button
        type="button"
        onClick={() => onNavigate('tutor')}
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-6 z-40 bg-white border border-slate-200/90 shadow-[0_6px_24px_rgba(15,23,42,0.12)] hover:border-indigo-300 hover:shadow-[0_8px_28px_rgba(99,102,241,0.2)] rounded-full px-3.5 py-2 sm:px-4 sm:py-2.5 flex items-center gap-2 text-[12px] sm:text-[13px] font-semibold text-slate-800 transition-all cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-[#7C3AED] fill-[#7C3AED]/20 shrink-0" />
        <span>Tanya Smart Tutor AI (Online)</span>
      </button>
    </main>
  );
};
