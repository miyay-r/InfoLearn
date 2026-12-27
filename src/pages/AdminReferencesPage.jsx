import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { INITIAL_ADMIN_REFERENCES } from '../data/mockAdminData';

function getRefBadgeStyle(format) {
  switch (format) {
    case 'BUKU':
      return 'bg-blue-50 text-[#2563EB] border border-blue-200';
    case 'JURNAL ILMIAH':
      return 'bg-emerald-50 text-[#10B981] border border-emerald-200';
    case 'KARYA ILMIAH':
      return 'bg-amber-50 text-[#D97706] border border-amber-200';
    default:
      return 'bg-slate-50 text-slate-700 border border-slate-200';
  }
}

export const AdminReferencesPage = ({ globalSearch }) => {
  const [references, setReferences] = useState(INITIAL_ADMIN_REFERENCES);
  const [searchText, setSearchText] = useState('');
  const [formatFilter, setFormatFilter] = useState('Semua');
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [currentPage, setCurrentPage] = useState(1);

  // Form drawer state (docked on xl+, modal/drawer on < xl)
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [mobileModalOpen, setMobileModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formTitle, setFormTitle] = useState('');
  const [formFormat, setFormFormat] = useState('BUKU');
  const [formCategory, setFormCategory] = useState('Basis Data');
  const [formAuthor, setFormAuthor] = useState('');
  const [formYear, setFormYear] = useState('2024');
  const [formAbstract, setFormAbstract] = useState('');
  const [formTags, setFormTags] = useState('#BasisData, #Normalisasi, #SQL, #RDBMS');
  const [previewItem, setPreviewItem] = useState(null);

  const combinedSearch = (searchText || globalSearch).trim().toLowerCase();

  const filteredRefs = useMemo(() => {
    return references.filter((item) => {
      if (formatFilter !== 'Semua' && item.format !== formatFilter) return false;
      if (categoryFilter !== 'Semua' && item.category !== categoryFilter) return false;
      if (combinedSearch) {
        const hit =
          item.title.toLowerCase().includes(combinedSearch) ||
          item.author.toLowerCase().includes(combinedSearch) ||
          item.id.toLowerCase().includes(combinedSearch) ||
          item.tags.some((t) => t.toLowerCase().includes(combinedSearch));
        if (!hit) return false;
      }
      return true;
    });
  }, [references, formatFilter, categoryFilter, combinedSearch]);

  const openNewForm = () => {
    setEditingId(null);
    setFormTitle('');
    setFormFormat('BUKU');
    setFormCategory('Basis Data');
    setFormAuthor('');
    setFormYear('2024');
    setFormAbstract('');
    setFormTags('#BasisData, #Normalisasi, #SQL, #RDBMS');
    setDrawerOpen(true);
    setMobileModalOpen(true);
  };

  const openEditForm = (item) => {
    setEditingId(item.id);
    setFormTitle(item.title);
    setFormFormat(item.format);
    setFormCategory(item.category);
    setFormAuthor(item.author);
    setFormYear(String(item.year));
    setFormAbstract(item.abstract || '');
    setFormTags(item.tags.join(', '));
    setDrawerOpen(true);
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
      setReferences((prev) =>
        prev.map((r) =>
          r.id === editingId
            ? {
                ...r,
                title: formTitle.trim(),
                format: formFormat,
                category: formCategory,
                author: formAuthor.trim() || 'Tim Kurator',
                year: Number(formYear) || 2024,
                tags: parsedTags.length > 0 ? parsedTags : ['#Informatika'],
                abstract: formAbstract,
              }
            : r
        )
      );
    } else {
      const nextNum = 101 + references.length;
      const newRef = {
        id: `REF-0${nextNum}`,
        format: formFormat,
        title: formTitle.trim(),
        category: formCategory,
        author: formAuthor.trim() || 'Tim Kurator',
        year: Number(formYear) || 2024,
        tags: parsedTags.length > 0 ? parsedTags : ['#Informatika'],
        abstract: formAbstract,
      };
      setReferences((prev) => [newRef, ...prev]);
    }
    setEditingId(null);
    setFormTitle('');
    setFormAuthor('');
    setFormAbstract('');
    setMobileModalOpen(false);
  };

  const handleDelete = (id) => {
    setReferences((prev) => prev.filter((r) => r.id !== id));
  };

  const formContent = (
    <form onSubmit={handleSave} className="space-y-3.5">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
        <h2 className="text-[15px] font-bold text-slate-900 flex items-center gap-1.5">
          <Plus className="w-4 h-4 text-slate-700" />
          <span>{editingId ? 'Edit Referensi' : 'Tambah Referensi Baru'}</span>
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
          Judul Referensi:
        </label>
        <input
          type="text"
          required
          value={formTitle}
          onChange={(e) => setFormTitle(e.target.value)}
          placeholder="Masukkan judul lengkap buku / jurnal / karya ilmiah..."
          className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-[12.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      <div>
        <label className="block text-[12px] font-bold text-slate-800 mb-1">
          Jenis Format:
        </label>
        <select
          value={formFormat}
          onChange={(e) => setFormFormat(e.target.value)}
          className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-[12.5px] text-slate-800 bg-white focus:outline-none focus:border-[#2563EB]"
        >
          <option value="BUKU">Buku</option>
          <option value="JURNAL ILMIAH">Jurnal Ilmiah</option>
          <option value="KARYA ILMIAH">Karya Ilmiah</option>
        </select>
      </div>

      <div>
        <label className="block text-[12px] font-bold text-slate-800 mb-1">
          Kategori Keilmuan:
        </label>
        <select
          value={formCategory}
          onChange={(e) => setFormCategory(e.target.value)}
          className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-[12.5px] text-slate-800 bg-white focus:outline-none focus:border-[#2563EB]"
        >
          <option value="Basis Data">Basis Data</option>
          <option value="AI & ML">AI &amp; ML</option>
          <option value="Pemrograman">Pemrograman</option>
          <option value="Jaringan">Jaringan</option>
          <option value="RPL">Rekayasa Perangkat Lunak</option>
        </select>
      </div>

      <div>
        <label className="block text-[12px] font-bold text-slate-800 mb-1">
          Penulis:
        </label>
        <input
          type="text"
          value={formAuthor}
          onChange={(e) => setFormAuthor(e.target.value)}
          placeholder="Masukkan nama penulis / peneliti..."
          className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-[12.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      <div>
        <label className="block text-[12px] font-bold text-slate-800 mb-1">
          Tahun Terbit:
        </label>
        <input
          type="number"
          value={formYear}
          onChange={(e) => setFormYear(e.target.value)}
          className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-[12.5px] text-slate-800 focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      <div>
        <label className="block text-[12px] font-bold text-slate-800 mb-1">
          Abstrak / Sinopsis:
        </label>
        <textarea
          rows={3}
          value={formAbstract}
          onChange={(e) => setFormAbstract(e.target.value)}
          placeholder="Tulis ringkasan isi dokumen..."
          className="w-full p-2.5 rounded-lg border border-slate-200 text-base sm:text-[12.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB]"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          className="py-2 px-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-[11px] sm:text-[11.5px] leading-tight font-semibold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <span>Unggah PDF</span>
        </button>
        <button
          type="button"
          className="py-2 px-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-[11px] sm:text-[11.5px] leading-tight font-semibold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <span>Unggah Sampul</span>
        </button>
      </div>

      <div>
        <label className="block text-[11.5px] font-bold text-slate-800 mb-1">
          Kata Kunci (Tags) <span className="text-red-500">*Wajib untuk Smart Tutor AI:</span>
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
          Simpan Referensi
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
          Manajemen Referensi (Buku, Jurnal, Karya Ilmiah)
        </h1>
        <p className="text-[13.5px] sm:text-[14px] text-slate-600 mt-1">
          Kurasi dan inventarisasi literatur ilmiah informatika untuk pengindeksan Smart Tutor AI
        </p>
      </div>

      {/* Main Split Grid */}
      <div
        className={`grid grid-cols-1 ${
          drawerOpen ? 'xl:grid-cols-[1fr_330px]' : ''
        } gap-5 items-start`}
      >
        {/* Left Table Panel */}
        <section className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs min-w-0 w-full overflow-hidden">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 mb-4">
            <button
              type="button"
              onClick={openNewForm}
              className="h-10 sm:h-9.5 px-4 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Referensi Baru</span>
            </button>

            <div className="flex-1 min-w-0 sm:min-w-[200px] h-10 sm:h-9.5 px-3 rounded-lg border border-slate-200 bg-white flex items-center gap-2 focus-within:border-[#2563EB]">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Cari judul, penulis, atau kata kunci..."
                className="w-full min-w-0 bg-transparent text-base sm:text-[13px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
              <select
                value={formatFilter}
                onChange={(e) => setFormatFilter(e.target.value)}
                className="w-full sm:w-auto min-w-0 h-10 sm:h-9.5 px-2.5 sm:px-3 rounded-lg border border-slate-200 bg-white text-base sm:text-[12.5px] font-medium text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="Semua">Filter Format</option>
                <option value="BUKU">Buku</option>
                <option value="JURNAL ILMIAH">Jurnal Ilmiah</option>
                <option value="KARYA ILMIAH">Karya Ilmiah</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full sm:w-auto min-w-0 h-10 sm:h-9.5 px-2.5 sm:px-3 rounded-lg border border-slate-200 bg-white text-base sm:text-[12.5px] font-medium text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="Semua">Filter Kategori</option>
                <option value="Basis Data">Basis Data</option>
                <option value="AI & ML">AI &amp; ML</option>
                <option value="Pemrograman">Pemrograman</option>
                <option value="Jaringan">Jaringan</option>
              </select>
            </div>
          </div>

          <p className="sm:hidden text-[11px] text-slate-400 mb-2">
            Geser tabel ke samping untuk melihat semua kolom →
          </p>

          {/* Responsive Table */}
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <table className="w-full text-left text-[12.5px] min-w-[740px]">
              <thead>
                <tr className="border-y border-slate-200 bg-slate-50/70 text-slate-700 font-bold">
                  <th className="py-2.5 px-2.5">ID</th>
                  <th className="py-2.5 px-2.5">Judul &amp; Format</th>
                  <th className="py-2.5 px-2.5">Kategori</th>
                  <th className="py-2.5 px-2.5">Penulis</th>
                  <th className="py-2.5 px-2.5">Tahun</th>
                  <th className="py-2.5 px-2.5">Kata Kunci (Tags)</th>
                  <th className="py-2.5 px-2.5">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRefs.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-2.5 font-mono text-[12px] text-slate-700 whitespace-nowrap">
                      {row.id}
                    </td>
                    <td className="py-3 px-2.5">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold mb-1 ${getRefBadgeStyle(
                          row.format
                        )}`}
                      >
                        {row.format}
                      </span>
                      <div className="font-semibold text-slate-900 leading-snug">
                        {row.title}
                      </div>
                    </td>
                    <td className="py-3 px-2.5 text-slate-700 whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="py-3 px-2.5 text-slate-700 whitespace-nowrap">
                      {row.author}
                    </td>
                    <td className="py-3 px-2.5 text-slate-700">{row.year}</td>
                    <td className="py-3 px-2.5 text-slate-600">
                      <div className="flex flex-col gap-0.5">
                        {row.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-2.5">
                      <div className="flex flex-col gap-1 items-start">
                        <button
                          type="button"
                          onClick={() => openEditForm(row)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-slate-200 bg-white hover:border-blue-300 text-[11px] font-medium text-[#2563EB] cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(row.id)}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-slate-200 bg-white hover:border-red-300 text-[11px] font-medium text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Hapus</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewItem(row)}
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
              Menampilkan 1-{filteredRefs.length} dari 1.248 referensi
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
                onClick={() => setCurrentPage(25)}
                className={`w-7 h-7 rounded-lg font-semibold flex items-center justify-center cursor-pointer ${
                  currentPage === 25
                    ? 'bg-blue-50 border border-blue-300 text-[#2563EB]'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                25
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(25, p + 1))}
                className="px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
              >
                <span className="hidden sm:inline">Selanjutnya</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Desktop Docked Right Drawer */}
        {drawerOpen && (
          <aside className="hidden xl:block bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
            {formContent}
          </aside>
        )}
      </div>

      {/* Mobile/Tablet Modal for Add/Edit Reference */}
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

      {/* Preview Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-3 sm:p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="w-full max-w-md max-h-[90dvh] overflow-y-auto bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span
                className={`px-2.5 py-0.5 rounded text-[11px] font-bold ${getRefBadgeStyle(
                  previewItem.format
                )}`}
              >
                {previewItem.format}
              </span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-[17px] font-bold text-slate-900">{previewItem.title}</h3>
            <p className="text-[13px] text-slate-600">
              {previewItem.author} • {previewItem.category} • {previewItem.year}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {previewItem.tags.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[11.5px] font-medium text-slate-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
