import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Folder,
  Plus,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import { MaterialFormat, PageId, SavedCollectionItem } from '../types/infolearn';
import { COLLECTION_ITEMS } from '../data/mockMaterials';
import { getFormatBadgeClass } from '../components/MaterialCard';
import { MaterialCover } from '../components/MaterialCover';

interface KoleksiPageProps {
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

type SidebarFilter =
  | 'all'
  | 'favorite'
  | 'in-progress'
  | 'completed'
  | `folder:${string}`;

function getTintedCoverBg(format: MaterialFormat): string {
  switch (format) {
    case 'Buku':
      return 'bg-[#DBEAFE]/75';
    case 'Jurnal Ilmiah':
      return 'bg-[#D1FAE5]/65';
    case 'Karya Ilmiah':
      return 'bg-[#FEF3C7]/75';
    case 'Video Tutorial':
      return 'bg-[#0F274A]';
  }
}

export const KoleksiPage: React.FC<KoleksiPageProps> = ({
  bookmarkedIds,
  onToggleBookmark,
  onNavigate,
}) => {
  const [sidebarFilter, setSidebarFilter] = useState<SidebarFilter>('all');
  const [activeFormatTab, setActiveFormatTab] = useState<'Semua' | MaterialFormat>('Semua');
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState<'Terakhir Disimpan' | 'Judul A-Z' | 'Rating Tertinggi'>(
    'Terakhir Disimpan'
  );
  const [currentPage, setCurrentPage] = useState(1);

  const [customFolders, setCustomFolders] = useState<Array<{ name: string; count: number }>>([
    { name: 'Basis Data & SQL', count: 8 },
    { name: 'Struktur Data & Python', count: 5 },
    { name: 'Machine Learning', count: 3 },
  ]);
  const [creatingFolder, setCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newFolderName.trim();
    if (!trimmed) return;
    if (!customFolders.some((f) => f.name.toLowerCase() === trimmed.toLowerCase())) {
      setCustomFolders((prev) => [...prev, { name: trimmed, count: 0 }]);
    }
    setNewFolderName('');
    setCreatingFolder(false);
  };

  const filteredItems = useMemo(() => {
    let list: SavedCollectionItem[] = [...COLLECTION_ITEMS];

    if (sidebarFilter === 'favorite') {
      list = list.filter((item) => item.isFavorite);
    } else if (sidebarFilter === 'in-progress') {
      list = list.filter((item) => item.studyStatus === 'sedang');
    } else if (sidebarFilter === 'completed') {
      list = list.filter((item) => item.studyStatus === 'selesai');
    } else if (sidebarFilter.startsWith('folder:')) {
      const folderName = sidebarFilter.replace('folder:', '');
      list = list.filter((item) => item.folder === folderName);
    }

    if (activeFormatTab !== 'Semua') {
      list = list.filter((item) => item.format === activeFormatTab);
    }

    const q = searchText.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.metaText.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'Judul A-Z') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'Rating Tertinggi') {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else {
      list.sort((a, b) => a.savedOrder - b.savedOrder);
    }

    return list;
  }, [sidebarFilter, activeFormatTab, searchText, sortBy]);

  const formatTabs: Array<{ id: 'Semua' | MaterialFormat; label: string }> = [
    { id: 'Semua', label: 'Semua (24)' },
    { id: 'Buku', label: 'Buku (8)' },
    { id: 'Jurnal Ilmiah', label: 'Jurnal Ilmiah (6)' },
    { id: 'Karya Ilmiah', label: 'Karya Ilmiah (4)' },
    { id: 'Video Tutorial', label: 'Video Tutorial (6)' },
  ];

  const isDefaultAllView =
    sidebarFilter === 'all' && activeFormatTab === 'Semua' && !searchText.trim();

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-14">
      {/* Breadcrumb */}
      <nav className="text-[12.5px] text-slate-500 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onNavigate('beranda')}
          className="text-[#2563EB] hover:underline cursor-pointer"
        >
          Beranda
        </button>
        <span>/</span>
        <span className="text-slate-700 font-medium">Koleksi Saya</span>
      </nav>

      {/* Page Title */}
      <div className="mt-2.5">
        <h1 className="text-[24px] sm:text-[28px] lg:text-[30px] font-extrabold text-slate-900 tracking-tight">
          Koleksi Saya
        </h1>
        <p className="text-[13.5px] sm:text-[14.5px] text-slate-600 mt-1">
          Daftar literatur, video tutorial, dan riwayat belajar yang Anda simpan untuk dipelajari kembali.
        </p>
      </div>

      {/* 2-Column Content */}
      <div className="mt-5 sm:mt-6 grid grid-cols-1 lg:grid-cols-[245px_1fr] gap-5 lg:gap-6 items-start">
        {/* Mobile/Tablet Folder & Status Filter Toggle */}
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="w-full bg-white rounded-xl border border-slate-200/90 px-4 py-3 shadow-xs flex items-center justify-between text-[13.5px] font-bold text-slate-900 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Folder className="w-4 h-4 text-[#2563EB]" />
              <span>Filter &amp; Folder Koleksi</span>
            </span>
            <ChevronDown
              className={`w-4 h-4 text-slate-500 transition-transform ${
                mobileMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* Left Sidebar */}
        <aside
          className={`${
            mobileMenuOpen ? 'block' : 'hidden'
          } lg:block bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-xs space-y-1`}
        >
          {[
            {
              id: 'all' as SidebarFilter,
              label: 'Semua Tersimpan',
              count: 24,
              icon: Bookmark,
            },
            {
              id: 'favorite' as SidebarFilter,
              label: 'Favorit',
              count: 12,
              icon: Star,
            },
            {
              id: 'in-progress' as SidebarFilter,
              label: 'Sedang Dipelajari',
              count: 6,
              icon: Clock,
            },
            {
              id: 'completed' as SidebarFilter,
              label: 'Selesai Dipelajari',
              count: 8,
              icon: Check,
            },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = sidebarFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSidebarFilter(item.id)}
                className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-[13px] transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-blue-50/80 border border-blue-200/80 text-[#2563EB] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50 font-medium border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`w-4 h-4 ${isActive ? 'text-[#2563EB]' : 'text-slate-500'}`}
                  />
                  <span>{item.label}</span>
                </span>
                <span className={isActive ? 'text-[#2563EB]' : 'text-slate-500'}>
                  ({item.count})
                </span>
              </button>
            );
          })}

          {/* Riwayat Konsultasi AI links directly to Smart Tutor AI */}
          <button
            type="button"
            onClick={() => onNavigate('tutor')}
            className="w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-[13px] text-slate-700 hover:bg-slate-50 font-medium border border-transparent transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-slate-500" />
              <span>Riwayat Konsultasi AI</span>
            </span>
            <span className="text-slate-500">(4)</span>
          </button>

          <div className="pt-2 pb-1">
            {creatingFolder ? (
              <form onSubmit={handleCreateFolder} className="space-y-2">
                <input
                  type="text"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="Nama koleksi baru..."
                  autoFocus
                  className="w-full px-3 py-2 rounded-xl border border-blue-300 text-[12.5px] text-slate-800 focus:outline-none focus:border-[#2563EB]"
                />
                <div className="flex items-center gap-1.5">
                  <button
                    type="submit"
                    className="flex-1 py-1.5 rounded-lg bg-[#2563EB] text-white text-[12px] font-semibold cursor-pointer"
                  >
                    Simpan
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCreatingFolder(false);
                      setNewFolderName('');
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[12px] text-slate-600 cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setCreatingFolder(true)}
                className="w-full py-2.5 px-3 rounded-xl border border-dashed border-slate-300 hover:border-[#2563EB] hover:text-[#2563EB] text-[13px] font-semibold text-slate-700 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Buat Koleksi Baru</span>
              </button>
            )}
          </div>

          {/* Folder List */}
          <div className="pt-1 space-y-1">
            {customFolders.map((folder) => {
              const filterKey = `folder:${folder.name}` as SidebarFilter;
              const isActive = sidebarFilter === filterKey;
              return (
                <button
                  key={folder.name}
                  type="button"
                  onClick={() => setSidebarFilter(filterKey)}
                  className={`w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-[13px] transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-blue-50/80 border border-blue-200/80 text-[#2563EB] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 font-medium border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Folder
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#2563EB]' : 'text-slate-500'
                      }`}
                    />
                    <span className="truncate">{folder.name}</span>
                  </span>
                  <span className="text-slate-500 shrink-0">({folder.count})</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Main Content */}
        <div className="min-w-0">
          {/* Format Pills + Search + Sort */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-1 xl:pb-0">
              {formatTabs.map((tab) => {
                const isActive = activeFormatTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFormatTab(tab.id)}
                    className={`px-3 py-1.5 rounded-full text-[13px] whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white border border-slate-200/90 shadow-xs font-bold text-slate-900'
                        : 'text-slate-600 hover:text-slate-900 font-medium'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="w-full sm:w-56 h-9.5 px-3 rounded-xl bg-white border border-slate-200 flex items-center gap-2 focus-within:border-[#2563EB]">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Cari di koleksi saya..."
                  className="w-full bg-transparent text-[13px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              <div className="h-9.5 px-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between sm:justify-start gap-1.5 text-[12.5px] shrink-0">
                <span className="text-slate-500">Urutkan:</span>
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as
                        | 'Terakhir Disimpan'
                        | 'Judul A-Z'
                        | 'Rating Tertinggi'
                    )
                  }
                  className="bg-transparent font-semibold text-slate-800 focus:outline-none cursor-pointer"
                >
                  <option value="Terakhir Disimpan">Terakhir Disimpan</option>
                  <option value="Judul A-Z">Judul A-Z</option>
                  <option value="Rating Tertinggi">Rating Tertinggi</option>
                </select>
              </div>
            </div>
          </div>

          {/* 4-Column Cards Grid */}
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-4 gap-4">
              {filteredItems.map((item) => {
                const isVideo = item.format === 'Video Tutorial';
                const isSaved = bookmarkedIds.includes(item.id);

                return (
                  <article
                    key={item.id}
                    onClick={() => onNavigate(isVideo ? 'video' : 'katalog')}
                    className="group bg-white rounded-2xl border border-slate-200/85 shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-[0_8px_24px_rgba(37,99,235,0.08)] hover:border-blue-200 transition-all overflow-hidden flex flex-col cursor-pointer"
                  >
                    {/* Tinted Visual Header */}
                    <div
                      className={`relative h-[154px] w-full overflow-hidden ${getTintedCoverBg(
                        item.format
                      )} ${isVideo ? '' : 'flex items-center justify-center p-3.5'}`}
                    >
                      {/* Top-Left Format Pill */}
                      <span
                        className={`absolute top-3 left-3 z-20 px-2.5 py-0.5 rounded-full text-[11px] font-semibold shadow-xs ${getFormatBadgeClass(
                          item.format
                        )}`}
                      >
                        {item.format}
                      </span>

                      {/* Top-Right Bookmark Square Pill */}
                      <button
                        type="button"
                        aria-label="Hapus atau simpan bookmark"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleBookmark(item.id);
                        }}
                        className="absolute top-3 right-3 z-20 w-7 h-7 rounded-lg bg-white/95 hover:bg-white shadow-xs flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 ${
                            isSaved
                              ? 'fill-[#2563EB] text-[#2563EB]'
                              : 'text-slate-400'
                          }`}
                        />
                      </button>

                      {isVideo ? (
                        <MaterialCover
                          variant={item.coverVariant}
                          title={item.coverTitle}
                          subtitle={item.coverSubtitle}
                        />
                      ) : (
                        <div className="transition-transform duration-200 group-hover:scale-[1.03]">
                          <MaterialCover
                            variant={item.coverVariant}
                            title={item.coverTitle}
                            subtitle={item.coverSubtitle}
                          />
                        </div>
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
                      <div>
                        <h3 className="font-bold text-[14px] text-slate-900 leading-snug group-hover:text-[#2563EB] transition-colors line-clamp-2">
                          {item.title}
                        </h3>

                        <div className="mt-1.5 text-[11.5px] text-slate-500 flex items-center flex-wrap gap-x-1.5 gap-y-0.5">
                          <span>{item.metaText}</span>
                          {item.rating && (
                            <span className="inline-flex items-center gap-0.5 text-slate-700 font-semibold">
                              <span>•</span>
                              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                              <span>{item.rating}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 text-[11px] font-medium text-slate-600 bg-slate-100/90 border border-slate-200/70 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <p className="text-[15px] font-semibold text-slate-800">
                Belum ada materi di filter ini.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSidebarFilter('all');
                  setActiveFormatTab('Semua');
                  setSearchText('');
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-[13px] font-semibold cursor-pointer"
              >
                Tampilkan Semua Koleksi
              </button>
            </div>
          )}

          {/* Bottom Summary + Pagination */}
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px]">
            <p className="text-slate-600">
              Menampilkan 1–{filteredItems.length} dari{' '}
              {isDefaultAllView ? 24 : filteredItems.length} materi
            </p>

            <div className="flex items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Sebelumnya</span>
              </button>

              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setCurrentPage(num)}
                  className={`w-8 h-8 rounded-lg font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                    currentPage === num
                      ? 'bg-white border border-slate-200/90 shadow-xs text-slate-900 font-bold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {num}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(3, p + 1))}
                className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-lg text-slate-700 font-medium hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <span className="hidden sm:inline">Selanjutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
