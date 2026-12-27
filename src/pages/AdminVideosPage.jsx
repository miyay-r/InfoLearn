import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Pencil,
  Play,
  Plus,
  Search,
  Upload,
  X,
} from 'lucide-react';
import { ADMIN_CATEGORIES, INITIAL_ADMIN_VIDEOS } from '../data/mockAdminData';

export const AdminVideosPage = ({ globalSearch }) => {
  const [videos, setVideos] = useState(INITIAL_ADMIN_VIDEOS);
  const [activeTab, setActiveTab] = useState('videos');
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Semua Kategori');
  const [currentPage, setCurrentPage] = useState(1);

  const [mobileModalOpen, setMobileModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formTitle, setFormTitle] = useState('');
  const [formInstructor, setFormInstructor] = useState('');
  const [formCategory, setFormCategory] = useState('AI & Graph');
  const [formDuration, setFormDuration] = useState('18 Mins');
  const [formDesc, setFormDesc] = useState('');
  const [formUrl, setFormUrl] = useState('https://infolearn.id/video/316...');
  const [formTags, setFormTags] = useState('#Dijkstra, #Python, #Graph, #ShortestPath');

  const combinedSearch = (searchText || globalSearch).trim().toLowerCase();

  const filteredVideos = useMemo(() => {
    return videos.filter((v) => {
      if (categoryFilter !== 'Semua Kategori' && v.category !== categoryFilter) {
        return false;
      }
      if (combinedSearch) {
        const hit =
          v.title.toLowerCase().includes(combinedSearch) ||
          v.instructor.toLowerCase().includes(combinedSearch) ||
          v.tags.some((t) => t.toLowerCase().includes(combinedSearch));
        if (!hit) return false;
      }
      return true;
    });
  }, [videos, categoryFilter, combinedSearch]);

  const openNewForm = () => {
    setEditingId(null);
    setFormTitle('');
    setFormInstructor('');
    setFormCategory('AI & Graph');
    setFormDuration('18 Mins');
    setFormDesc('');
    setFormUrl('https://infolearn.id/video/317');
    setFormTags('#Dijkstra, #Python, #Graph');
    setMobileModalOpen(true);
  };

  const openEditForm = (v) => {
    setEditingId(v.id);
    setFormTitle(v.title);
    setFormInstructor(v.instructor);
    setFormCategory(v.category);
    setFormDuration(v.duration);
    setFormDesc(v.description || '');
    setFormUrl(v.url || 'https://infolearn.id/video/316');
    setFormTags(v.tags.join(', '));
    setMobileModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formTitle.trim()) return;
    const parsedTags = formTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .map((t) => (t.startsWith('#') ? t : `#${t}`));

    if (editingId) {
      setVideos((prev) =>
        prev.map((v) =>
          v.id === editingId
            ? {
                ...v,
                title: formTitle.trim(),
                instructor: formInstructor.trim() || 'Tim Kurator',
                category: formCategory,
                duration: formDuration.trim() || '18 Mins',
                description: formDesc,
                url: formUrl,
                tags: parsedTags.length > 0 ? parsedTags : ['#VideoTutorial'],
              }
            : v
        )
      );
    } else {
      const newVideo = {
        id: `VID-${317 + videos.length}`,
        title: formTitle.trim(),
        instructor: formInstructor.trim() || 'Kak Rian, M.T.',
        category: formCategory,
        duration: formDuration.trim() || '18 Mins',
        description: formDesc,
        url: formUrl,
        tags: parsedTags.length > 0 ? parsedTags : ['#VideoTutorial'],
      };
      setVideos((prev) => [newVideo, ...prev]);
    }
    setEditingId(null);
    setFormTitle('');
    setFormInstructor('');
    setFormDesc('');
    setMobileModalOpen(false);
  };

  const formContent = (
    <form onSubmit={handleSave} className="space-y-3.5">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <h2 className="text-[15px] font-bold text-slate-900 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full border border-slate-400 flex items-center justify-center text-slate-700">
            <Plus className="w-3.5 h-3.5" />
          </span>
          <span>{editingId ? 'Edit Video Tutorial' : 'Tambah Video Tutorial'}</span>
        </h2>
        <button
          type="button"
          onClick={() => {
            setMobileModalOpen(false);
            setEditingId(null);
          }}
          className="xl:hidden w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div>
        <label className="block text-[12px] font-bold text-slate-800 mb-1">
          Judul Video
        </label>
        <input
          type="text"
          required
          value={formTitle}
          onChange={(e) => setFormTitle(e.target.value)}
          placeholder="Masukkan judul video tutorial pembelajaran..."
          className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-[12.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      <div>
        <label className="block text-[12px] font-bold text-slate-800 mb-1">
          Pemateri / Dosen
        </label>
        <input
          type="text"
          value={formInstructor}
          onChange={(e) => setFormInstructor(e.target.value)}
          placeholder="Masukkan nama pemateri..."
          className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-[12.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      <div>
        <label className="block text-[12px] font-bold text-slate-800 mb-1">
          Kategori Keilmuan
        </label>
        <select
          value={formCategory}
          onChange={(e) => setFormCategory(e.target.value)}
          className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-[12.5px] text-slate-800 bg-white focus:outline-none focus:border-[#2563EB]"
        >
          <option value="AI & Graph">AI &amp; Graph</option>
          <option value="Basis Data">Basis Data</option>
          <option value="AI & ML">AI &amp; ML</option>
          <option value="Pemrograman">Pemrograman</option>
          <option value="Jaringan">Jaringan</option>
        </select>
      </div>

      <div>
        <label className="block text-[12px] font-bold text-slate-800 mb-1">
          Durasi Video
        </label>
        <input
          type="text"
          value={formDuration}
          onChange={(e) => setFormDuration(e.target.value)}
          className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-[12.5px] text-slate-800 focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      <div>
        <label className="block text-[12px] font-bold text-slate-800 mb-1">
          Deskripsi Video
        </label>
        <textarea
          rows={3}
          value={formDesc}
          onChange={(e) => setFormDesc(e.target.value)}
          placeholder="Ringkasan materi yang dibahas dalam video..."
          className="w-full p-2.5 rounded-lg border border-slate-200 text-base sm:text-[12.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      <div>
        <label className="block text-[12px] font-bold text-slate-800 mb-1">
          Tautan Video (URL)
        </label>
        <input
          type="text"
          value={formUrl}
          onChange={(e) => setFormUrl(e.target.value)}
          className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-[12.5px] text-slate-700 focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      <button
        type="button"
        className="w-full py-2 px-3 rounded-lg border border-dashed border-slate-300 hover:bg-slate-50 text-[12px] font-semibold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <Upload className="w-3.5 h-3.5 text-slate-500 shrink-0" />
        <span>Unggah Thumbnail Video</span>
      </button>

      <div>
        <label className="block text-[11.5px] font-bold text-slate-800 mb-1">
          Kata Kunci (Tags) <span className="text-red-500">*Wajib untuk Smart Tutor AI</span>
        </label>
        <input
          type="text"
          value={formTags}
          onChange={(e) => setFormTags(e.target.value)}
          className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-[12px] text-slate-700 focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      <div className="pt-2 flex items-center justify-end gap-2">
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-[12.5px] font-semibold cursor-pointer"
        >
          Simpan Video
        </button>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setFormTitle('');
            setMobileModalOpen(false);
          }}
          className="px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-[12.5px] font-medium text-slate-700 cursor-pointer"
        >
          Batal
        </button>
      </div>
    </form>
  );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-[21px] sm:text-[25px] font-extrabold text-slate-900 tracking-tight">
          Manajemen Video Tutorial &amp; Kategori
        </h1>
        <p className="text-[13.5px] sm:text-[14px] text-slate-600 mt-1">
          Pengelolaan media pembelajaran visual dan taksonomi bidang keilmuan informatika
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 flex items-center gap-6 overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => setActiveTab('videos')}
          className={`relative pb-2.5 text-[14px] whitespace-nowrap cursor-pointer ${
            activeTab === 'videos'
              ? 'text-[#2563EB] font-bold'
              : 'text-slate-600 hover:text-slate-900 font-medium'
          }`}
        >
          Daftar Video Tutorial (315)
          {activeTab === 'videos' && (
            <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2563EB] rounded-full" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('categories')}
          className={`relative pb-2.5 text-[14px] whitespace-nowrap cursor-pointer ${
            activeTab === 'categories'
              ? 'text-[#2563EB] font-bold'
              : 'text-slate-600 hover:text-slate-900 font-medium'
          }`}
        >
          Daftar Kategori Bidang ({ADMIN_CATEGORIES.length})
          {activeTab === 'categories' && (
            <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2563EB] rounded-full" />
          )}
        </button>
      </div>

      {activeTab === 'videos' ? (
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_330px] gap-5 items-start">
          {/* Video Table Panel */}
          <section className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs min-w-0 w-full overflow-hidden">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 mb-4">
              <button
                type="button"
                onClick={openNewForm}
                className="h-10 sm:h-9.5 px-4 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Video Tutorial</span>
              </button>

              <div className="flex-1 min-w-0 sm:min-w-[200px] h-10 sm:h-9.5 px-3 rounded-lg border border-slate-200 bg-white flex items-center gap-2 focus-within:border-[#2563EB]">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Cari judul video, pemateri, atau tag..."
                  className="w-full min-w-0 bg-transparent text-base sm:text-[13px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full sm:w-auto min-w-0 h-10 sm:h-9.5 px-3 rounded-lg border border-slate-200 bg-white text-base sm:text-[12.5px] font-medium text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="Semua Kategori">Semua Kategori</option>
                <option value="AI & Graph">AI &amp; Graph</option>
                <option value="Basis Data">Basis Data</option>
                <option value="AI & ML">AI &amp; ML</option>
                <option value="Pemrograman">Pemrograman</option>
                <option value="Jaringan">Jaringan</option>
              </select>
            </div>

            <p className="sm:hidden text-[11px] text-slate-400 mb-2">
              Geser tabel ke samping untuk melihat semua kolom →
            </p>

            {/* Table */}
            <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
              <table className="w-full text-left text-[12.5px] min-w-[740px]">
                <thead>
                  <tr className="border-y border-slate-200 bg-slate-50/70 text-slate-700 font-bold">
                    <th className="py-2.5 px-2.5">Pratinjau</th>
                    <th className="py-2.5 px-2.5">Judul &amp; Format</th>
                    <th className="py-2.5 px-2.5">Kategori</th>
                    <th className="py-2.5 px-2.5">Pemateri</th>
                    <th className="py-2.5 px-2.5">Durasi</th>
                    <th className="py-2.5 px-2.5">Kata Kunci (Tags)</th>
                    <th className="py-2.5 px-2.5">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredVideos.map((v) => (
                    <tr key={v.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-2.5">
                        <div className="w-14 h-10 rounded-md bg-gradient-to-br from-[#0F274A] to-[#1E3A8A] flex items-center justify-center relative overflow-hidden shadow-xs">
                          <div className="w-5 h-5 rounded-full bg-white/25 flex items-center justify-center">
                            <Play className="w-2.5 h-2.5 text-white fill-white ml-0.5" />
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-2.5">
                        <span className="inline-block px-2 py-0.5 rounded bg-red-50 border border-red-200 text-[#EF4444] text-[10px] font-bold mb-1">
                          VIDEO TUTORIAL
                        </span>
                        <div className="font-semibold text-slate-900 leading-snug max-w-[200px]">
                          {v.title}
                        </div>
                      </td>
                      <td className="py-3 px-2.5 text-slate-700 whitespace-nowrap">
                        {v.category}
                      </td>
                      <td className="py-3 px-2.5 text-slate-700 whitespace-nowrap">
                        {v.instructor}
                      </td>
                      <td className="py-3 px-2.5 text-slate-700 whitespace-nowrap">
                        {v.duration}
                      </td>
                      <td className="py-3 px-2.5 text-slate-600">
                        <div className="flex flex-col gap-0.5">
                          {v.tags.map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-2.5">
                        <div className="flex flex-col gap-1 items-start">
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openEditForm(v)}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-slate-200 bg-white hover:border-blue-300 text-[11px] font-medium text-[#2563EB] cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              aria-label="Buka tautan"
                              className="p-1 rounded border border-slate-200 bg-white hover:bg-slate-50 text-[#2563EB] cursor-pointer"
                            >
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-slate-200 bg-white hover:bg-slate-50 text-[11px] font-medium text-slate-700 cursor-pointer"
                          >
                            <Eye className="w-3 h-3" />
                            <span>Pratinjau</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px]">
              <span className="text-slate-600">
                Menampilkan 1-{filteredVideos.length} dari 315 video
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sebelumnya</span>
                </button>
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setCurrentPage(n)}
                    className={`w-7 h-7 rounded-lg font-semibold flex items-center justify-center cursor-pointer ${
                      currentPage === n
                        ? 'bg-blue-50 border border-blue-300 text-[#2563EB]'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <span className="px-1 text-slate-400">...</span>
                <button
                  type="button"
                  onClick={() => setCurrentPage(15)}
                  className={`w-7 h-7 rounded-lg font-semibold flex items-center justify-center cursor-pointer ${
                    currentPage === 15
                      ? 'bg-blue-50 border border-blue-300 text-[#2563EB]'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  15
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(15, p + 1))}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
                >
                  <span className="hidden sm:inline">Selanjutnya</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </section>

          {/* Desktop Docked Right Drawer */}
          <aside className="hidden xl:block bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
            {formContent}
          </aside>
        </div>
      ) : (
        /* Category Taxonomy Tab */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ADMIN_CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <h3 className="font-bold text-[15px] text-slate-900 truncate">{cat.name}</h3>
                <p className="text-[12.5px] text-slate-500 mt-1">
                  {cat.count} Referensi • {cat.videos} Video Tutorial
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11.5px] font-semibold shrink-0">
                Aktif
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Mobile/Tablet Modal */}
      {mobileModalOpen && (
        <div
          className="xl:hidden fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-3 sm:p-4"
          onClick={() => {
            setMobileModalOpen(false);
            setEditingId(null);
          }}
        >
          <div
            className="w-full max-w-md max-h-[90dvh] overflow-y-auto bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {formContent}
          </div>
        </div>
      )}
    </div>
  );
};
