import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { MaterialCard } from '../components/MaterialCard';
import { LiteraturePreviewModal } from '../components/LiteraturePreviewModal';

const FORMAT_OPTIONS = [
  'Semua Format',
  'Buku',
  'Jurnal Ilmiah',
  'Karya Ilmiah',
  'Video Tutorial',
];

const CATEGORY_OPTIONS = [
  'Basis Data',
  'Struktur Data',
  'Machine Learning',
  'Rekayasa Perangkat Lunak',
  'Jaringan Komputer',
  'Keamanan Siber',
];

const YEAR_OPTIONS = ['2024', '2023', '2022', '2021', '≤ 2020'];

const DIFFICULTY_OPTIONS = [
  'Pemula',
  'Menengah',
  'Lanjutan',
];

export const KatalogPage = ({
  materials,
  initialSearchQuery,
  bookmarkedIds,
  onToggleBookmark,
  onNavigate,
  onAskTutor,
  selectedMaterialId,
  onSelectMaterial,
  onCloseMaterial,
}) => {
  const [searchInput, setSearchInput] = useState(initialSearchQuery);
  const [selectedFormats, setSelectedFormats] = useState(['Semua Format']);
  const [selectedCategories, setSelectedCategories] = useState([
    'Basis Data',
    'Struktur Data',
  ]);
  const [selectedYears, setSelectedYears] = useState([]);
  const [maxYearSlider, setMaxYearSlider] = useState(2024);
  const [selectedDifficulties, setSelectedDifficulties] = useState([]);
  const [activeFormatTab, setActiveFormatTab] = useState('Semua');
  const [sortBy, setSortBy] = useState('Terpopuler');
  const [currentPage, setCurrentPage] = useState(1);
  const [hasInteractedFilters, setHasInteractedFilters] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleFormatCheckbox = (fmt) => {
    setHasInteractedFilters(true);
    if (fmt === 'Semua Format') {
      setSelectedFormats(['Semua Format']);
      setActiveFormatTab('Semua');
      return;
    }
    const withoutAll = selectedFormats.filter((f) => f !== 'Semua Format');
    const exists = withoutAll.includes(fmt);
    const next = exists ? withoutAll.filter((f) => f !== fmt) : [...withoutAll, fmt];
    if (next.length === 0) {
      setSelectedFormats(['Semua Format']);
      setActiveFormatTab('Semua');
    } else {
      setSelectedFormats(next);
    }
  };

  const toggleItem = (value, list, setter) => {
    setHasInteractedFilters(true);
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const handleResetFilters = () => {
    setHasInteractedFilters(false);
    setSelectedFormats(['Semua Format']);
    setSelectedCategories(['Basis Data', 'Struktur Data']);
    setSelectedYears([]);
    setMaxYearSlider(2024);
    setSelectedDifficulties([]);
    setActiveFormatTab('Semua');
    setSearchInput('');
    setCurrentPage(1);
  };

  const filteredMaterials = useMemo(() => {
    let list = [...materials];

    // Search query filter
    const q = searchInput.trim().toLowerCase();
    if (q && q !== 'informatika') {
      list = list.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.author.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q) ||
          m.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Top Format Tab
    if (activeFormatTab !== 'Semua') {
      list = list.filter((m) => m.format === activeFormatTab);
    }

    // Sidebar explicit filtering when user changes checkboxes
    if (hasInteractedFilters) {
      if (!selectedFormats.includes('Semua Format')) {
        list = list.filter((m) => selectedFormats.includes(m.format));
      }
      if (selectedCategories.length > 0) {
        list = list.filter((m) => selectedCategories.includes(m.category));
      }
      if (selectedYears.length > 0) {
        list = list.filter((m) => {
          if (selectedYears.includes('≤ 2020') && m.year <= 2020) return true;
          return selectedYears.includes(String(m.year));
        });
      }
      if (selectedDifficulties.length > 0) {
        list = list.filter((m) => selectedDifficulties.includes(m.difficulty));
      }
      list = list.filter((m) => m.year <= maxYearSlider);
    }

    // Sorting
    if (sortBy === 'Terbaru') {
      list.sort((a, b) => b.year - a.year);
    } else if (sortBy === 'Rating Tertinggi') {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else {
      list.sort((a, b) => (a.popularOrder || 99) - (b.popularOrder || 99));
    }

    return list;
  }, [
    materials,
    searchInput,
    activeFormatTab,
    hasInteractedFilters,
    selectedFormats,
    selectedCategories,
    selectedYears,
    selectedDifficulties,
    maxYearSlider,
    sortBy,
  ]);

  const formatTabs = [
    { id: 'Semua', label: 'Semua (432)' },
    { id: 'Buku', label: 'Buku (124)' },
    { id: 'Jurnal Ilmiah', label: 'Jurnal Ilmiah (156)' },
    { id: 'Karya Ilmiah', label: 'Karya Ilmiah (82)' },
    { id: 'Video Tutorial', label: 'Video Tutorial (70)' },
  ];

  const displayQuery = searchInput.trim() || 'Informatika';

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-14">
      {/* Breadcrumb */}
      <nav className="text-[12.5px] text-slate-500 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="hover:text-[#2563EB] cursor-pointer"
        >
          Beranda
        </button>
        <span>/</span>
        <span className="text-slate-700 font-medium">Katalog Literatur</span>
      </nav>

      {/* Header */}
      <div className="mt-2.5">
        <h1 className="text-[23px] sm:text-[28px] lg:text-[30px] font-extrabold text-slate-900 tracking-tight">
          Katalog Literatur &amp; Media Pembelajaran
        </h1>
        <p className="text-[13.5px] sm:text-[14.5px] text-slate-600 mt-1">
          Akses ribuan buku, jurnal ilmiah, karya ilmiah, dan video tutorial yang didukung asisten AI interaktif.
        </p>
      </div>

      {/* Main 2-Column Layout */}
      <div className="mt-5 sm:mt-6 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-5 lg:gap-6 items-start">
        {/* Mobile/Tablet Collapsible Filter Toggle */}
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="w-full bg-white rounded-xl border border-slate-200/90 px-4 py-3 shadow-xs flex items-center justify-between text-[13.5px] font-bold text-slate-900 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#2563EB]" />
              <span>Filter Pencarian</span>
            </span>
            <ChevronDown
              className={`w-4 h-4 text-slate-500 transition-transform ${
                mobileFiltersOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* Left Sidebar Filters */}
        <aside
          className={`${
            mobileFiltersOpen ? 'block' : 'hidden'
          } lg:block bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs`}
        >
          <h2 className="hidden lg:block text-[15px] font-bold text-slate-900 mb-4">
            Filter Pencarian
          </h2>

          {/* Format Materi */}
          <div className="mb-5">
            <h3 className="text-[13px] font-bold text-slate-800 mb-2.5">Format Materi</h3>
            <div className="space-y-2">
              {FORMAT_OPTIONS.map((fmt) => {
                const checked = selectedFormats.includes(fmt);
                return (
                  <label
                    key={fmt}
                    className="flex items-center gap-2.5 text-[13px] text-slate-700 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFormatCheckbox(fmt)}
                      className="w-4 h-4 rounded border-slate-300 text-[#2563EB] accent-[#2563EB] cursor-pointer"
                    />
                    <span>{fmt}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Kategori Informatika */}
          <div className="mb-5">
            <h3 className="text-[13px] font-bold text-slate-800 mb-2.5">Kategori Informatika</h3>
            <div className="space-y-2">
              {CATEGORY_OPTIONS.map((cat) => {
                const checked = selectedCategories.includes(cat);
                return (
                  <label
                    key={cat}
                    className="flex items-center gap-2.5 text-[13px] text-slate-700 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleItem(cat, selectedCategories, setSelectedCategories)}
                      className="w-4 h-4 rounded border-slate-300 text-[#2563EB] accent-[#2563EB] cursor-pointer"
                    />
                    <span className="leading-snug">{cat}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Tahun Terbit */}
          <div className="mb-5">
            <h3 className="text-[13px] font-bold text-slate-800 mb-2.5">Tahun Terbit</h3>
            <div className="space-y-2">
              {YEAR_OPTIONS.map((yr) => {
                const checked = selectedYears.includes(yr);
                return (
                  <label
                    key={yr}
                    className="flex items-center gap-2.5 text-[13px] text-slate-700 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleItem(yr, selectedYears, setSelectedYears)}
                      className="w-4 h-4 rounded border-slate-300 text-[#2563EB] accent-[#2563EB] cursor-pointer"
                    />
                    <span>{yr}</span>
                  </label>
                );
              })}
            </div>
            <div className="mt-3.5">
              <input
                type="range"
                min={2020}
                max={2024}
                value={maxYearSlider}
                onChange={(e) => {
                  setHasInteractedFilters(true);
                  setMaxYearSlider(Number(e.target.value));
                }}
                aria-label="Rentang tahun terbit"
                className="w-full infolearn-range"
              />
            </div>
          </div>

          {/* Tingkat Kesulitan */}
          <div className="mb-5">
            <h3 className="text-[13px] font-bold text-slate-800 mb-2.5">Tingkat Kesulitan</h3>
            <div className="space-y-2">
              {DIFFICULTY_OPTIONS.map((diff) => {
                const checked = selectedDifficulties.includes(diff);
                return (
                  <label
                    key={diff}
                    className="flex items-center gap-2.5 text-[13px] text-slate-700 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        toggleItem(diff, selectedDifficulties, setSelectedDifficulties)
                      }
                      className="w-4 h-4 rounded border-slate-300 text-[#2563EB] accent-[#2563EB] cursor-pointer"
                    />
                    <span>{diff}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="lg:hidden w-full py-2.5 px-3 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-[13px] font-semibold transition-colors cursor-pointer"
            >
              Terapkan Filter
            </button>
            <button
              type="button"
              onClick={handleResetFilters}
              className="w-full py-2 px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[13px] font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              Atur Ulang Filter
            </button>
          </div>
        </aside>

        {/* Right Content Area */}
        <div className="min-w-0">
          {/* Search + Buttons */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <div className="flex-1 min-h-[44px] px-4 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-2.5 focus-within:border-[#2563EB]">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Cari topik, judul, penulis, atau tutorial..."
                className="w-full bg-transparent text-base sm:text-[13.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-[auto_1fr] sm:flex items-center gap-2.5 shrink-0">
              <button
                type="submit"
                className="min-h-[44px] px-5 sm:px-6 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-[13.5px] shadow-xs transition-colors cursor-pointer"
              >
                Cari
              </button>
              <button
                type="button"
                onClick={() => onAskTutor(searchInput.trim() || undefined)}
                className="min-h-[44px] px-3.5 sm:px-5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#2563EB] hover:opacity-95 text-white font-semibold text-[13.5px] shadow-[0_4px_14px_rgba(99,102,241,0.3)] flex items-center justify-center gap-1.5 sm:gap-2 transition-opacity cursor-pointer min-w-0"
              >
                <Sparkles className="w-4 h-4 fill-white/30 shrink-0" />
                <span className="truncate">Tanya Smart Tutor AI</span>
              </button>
            </div>
          </form>

          {/* Tabs + Sort */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-2.5">
            <div className="flex items-center gap-5 overflow-x-auto no-scrollbar">
              {formatTabs.map((tab) => {
                const isActive = activeFormatTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFormatTab(tab.id)}
                    className={`relative pb-2.5 -mb-2.5 text-[13.5px] whitespace-nowrap cursor-pointer transition-colors ${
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

            <div className="flex items-center justify-between sm:justify-start gap-2 text-[13px] shrink-0">
              <span className="text-slate-500">Urutkan:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-base sm:text-[13px] font-medium text-slate-700 focus:outline-none focus:border-[#2563EB] cursor-pointer"
              >
                <option value="Terpopuler">Terpopuler</option>
                <option value="Terbaru">Terbaru</option>
                <option value="Rating Tertinggi">Rating Tertinggi</option>
              </select>
            </div>
          </div>

          {/* Count Caption */}
          <p className="mt-4 text-[13px] text-slate-600">
            Menampilkan 1–{filteredMaterials.length} dari{' '}
            {hasInteractedFilters || activeFormatTab !== 'Semua' || searchInput.trim()
              ? filteredMaterials.length
              : 432}{' '}
            hasil untuk <span className="font-bold text-slate-900">&ldquo;{displayQuery}&rdquo;</span>
          </p>

          {/* 4-Column Catalog Grid */}
          {filteredMaterials.length > 0 ? (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-4 gap-4">
              {filteredMaterials.map((item) => (
                <MaterialCard
                  key={item.id}
                  material={item}
                  variant="katalog"
                  isBookmarked={bookmarkedIds.includes(item.id)}
                  onToggleBookmark={onToggleBookmark}
                  onOpenMaterial={(mat) => onSelectMaterial?.(mat.id)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-6 bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <p className="text-[15px] font-semibold text-slate-800">
                Tidak ada materi yang cocok dengan filter saat ini.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-3 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-[13px] font-semibold cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          )}

          {/* Pagination */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 text-[13px]">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Sebelumnya</span>
            </button>

            {[1, 2, 3, 4].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setCurrentPage(num)}
                className={`w-8 h-8 rounded-lg font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                  currentPage === num
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {num}
              </button>
            ))}

            <span className="px-1 text-slate-400">...</span>

            <button
              type="button"
              onClick={() => setCurrentPage(10)}
              className={`w-8 h-8 rounded-lg font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                currentPage === 10
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              10
            </button>

            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(10, p + 1))}
              className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-lg text-slate-700 font-medium hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
            >
              <span className="hidden sm:inline">Selanjutnya</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Document Preview Modal */}
      <LiteraturePreviewModal
        material={materials.find((m) => m.id === selectedMaterialId) || null}
        onClose={onCloseMaterial}
      />
    </main>
  );
};
