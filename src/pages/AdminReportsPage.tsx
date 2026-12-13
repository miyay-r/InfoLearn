import React, { useState } from 'react';
import { BookOpen, Download, PlaySquare, Sparkles, Users } from 'lucide-react';
import {
  CATEGORY_ACCESS_DISTRIBUTION,
  TOP_RECOMMENDED_MATERIALS,
} from '../data/mockAdminData';

export const AdminReportsPage: React.FC = () => {
  const [period, setPeriod] = useState('01 Nov 2026 - 30 Nov 2026');
  const [exported, setExported] = useState(false);

  const handleExport = () => {
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  };

  // Dual line chart points
  const mapY = (val: number) => 130 - (val / 200) * 112;
  const xs = [48, 158, 268, 378];
  const chatSeries = [42, 126, 86, 178];
  const recSeries = [85, 68, 138, 118];

  const buildPolyline = (vals: number[]) =>
    vals.map((v, i) => `${xs[i]},${mapY(v)}`).join(' ');

  return (
    <div className="space-y-5">
      {/* Header + Period + Export */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-[21px] sm:text-[25px] font-extrabold text-slate-900 tracking-tight">
            Laporan &amp; Analitik Statistik InfoLearn
          </h1>
          <p className="text-[13.5px] sm:text-[14px] text-slate-600 mt-1">
            Rekapitulasi berkala akses literatur, interaksi Smart Tutor AI, dan performa konten
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="h-9.5 px-3 rounded-lg border border-slate-200 bg-white text-[12.5px] font-medium text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="01 Nov 2026 - 30 Nov 2026">
              Periode: 01 Nov 2026 - 30 Nov 2026
            </option>
            <option value="01 Okt 2026 - 31 Okt 2026">
              Periode: 01 Okt 2026 - 31 Okt 2026
            </option>
          </select>

          <button
            type="button"
            onClick={handleExport}
            className="h-9.5 px-4 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-[12.5px] font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{exported ? 'Laporan Diekspor!' : 'Ekspor Laporan (PDF / CSV)'}</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold text-slate-800">Total Akses Referensi</span>
            <BookOpen className="w-4 h-4 text-slate-500" />
          </div>
          <div className="text-[24px] sm:text-[26px] font-extrabold text-slate-900 mt-1">
            14.280 Kali
          </div>
          <div className="text-[12px] text-slate-500 mt-1.5">65% Jurnal | 35% Buku</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold text-slate-800">Total Putar Video</span>
            <PlaySquare className="w-4 h-4 text-slate-500" />
          </div>
          <div className="text-[24px] sm:text-[26px] font-extrabold text-slate-900 mt-1">
            3.420 Menit
          </div>
          <div className="text-[12px] text-slate-500 mt-1.5">Rata-rata 14,5 m / tonton</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold text-slate-800">Akurasi Rekomendasi AI</span>
            <Sparkles className="w-4 h-4 text-slate-500" />
          </div>
          <div className="text-[24px] sm:text-[26px] font-extrabold text-slate-900 mt-1">
            98,4% Relevan
          </div>
          <div className="text-[12px] text-slate-500 mt-1.5">Berdasarkan umpan balik user</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold text-slate-800">Pengguna Aktif Bulanan</span>
            <Users className="w-4 h-4 text-slate-500" />
          </div>
          <div className="text-[24px] sm:text-[26px] font-extrabold text-slate-900 mt-1">
            1.140 Mahasiswa
          </div>
          <div className="text-[12px] text-slate-500 mt-1.5">+18% dibanding bulan lalu</div>
        </div>
      </div>

      {/* Middle 2-Column Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Horizontal Stacked Bar Chart */}
        <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
          <h2 className="text-[15.5px] font-bold text-slate-900 mb-4">
            Distribusi Akses per Kategori Keilmuan
          </h2>

          <div className="space-y-3">
            {CATEGORY_ACCESS_DISTRIBUTION.map((item) => {
              const docPct = (item.docs / 4200) * 100;
              const vidPct = (item.videos / 4200) * 100;
              return (
                <div key={item.label} className="grid grid-cols-[120px_1fr] sm:grid-cols-[140px_1fr] items-center gap-3">
                  <span className="text-[12.5px] font-medium text-slate-700 text-right truncate">
                    {item.label}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 flex items-center h-5 gap-0.5">
                      <div
                        className="h-full bg-[#3B82F6] rounded-l-xs"
                        style={{ width: `${docPct}%` }}
                      />
                      <div
                        className="h-full bg-[#EF4444] rounded-r-xs"
                        style={{ width: `${vidPct}%` }}
                      />
                    </div>
                    <span className="text-[12px] font-semibold text-slate-700 w-10">
                      {item.total}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-center gap-5 text-[12px] text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#3B82F6] rounded-xs" />
              <span>Buku &amp; Jurnal</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#EF4444] rounded-xs" />
              <span>Video Tutorial</span>
            </span>
          </div>
        </section>

        {/* Dual Line Chart */}
        <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
          <h2 className="text-[15.5px] font-bold text-slate-900 mb-3">
            Tren Sesi Chat &amp; Rekomendasi AI Harian
          </h2>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 420 156" className="w-full min-w-[320px] h-auto">
              {[0, 50, 100, 150, 200].map((tick) => {
                const y = mapY(tick);
                return (
                  <g key={tick}>
                    <line x1="34" y1={y} x2="404" y2={y} stroke="#E2E8F0" strokeWidth="1" />
                    <text x="26" y={y + 3.5} textAnchor="end" fill="#64748B" fontSize="9.5">
                      {tick}
                    </text>
                  </g>
                );
              })}

              {['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4'].map((lbl, idx) => (
                <text key={lbl} x={xs[idx]} y="148" textAnchor="middle" fill="#64748B" fontSize="10">
                  {lbl}
                </text>
              ))}

              <polyline
                fill="none"
                stroke="#1E293B"
                strokeWidth="2.2"
                points={buildPolyline(chatSeries)}
              />
              {chatSeries.map((val, i) => (
                <circle key={`c-${i}`} cx={xs[i]} cy={mapY(val)} r="3.8" fill="#1E293B" />
              ))}

              <polyline
                fill="none"
                stroke="#6366F1"
                strokeWidth="2.2"
                points={buildPolyline(recSeries)}
              />
              {recSeries.map((val, i) => (
                <circle key={`r-${i}`} cx={xs[i]} cy={mapY(val)} r="3.8" fill="#6366F1" />
              ))}
            </svg>
          </div>

          <div className="mt-2 flex items-center justify-center gap-6 text-[12px] text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3.5 h-0.5 bg-[#1E293B]" />
              <span>Sesi Chat</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3.5 h-0.5 bg-[#6366F1]" />
              <span>Rekomendasi Dipilih</span>
            </span>
          </div>
        </section>
      </div>

      {/* Bottom Top 5 Table */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs">
        <h2 className="text-[15.5px] font-bold text-slate-900 mb-3.5">
          Top 5 Materi Paling Sering Direkomendasikan &amp; Diakses
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px] min-w-[680px]">
            <thead>
              <tr className="border-y border-slate-200 bg-slate-50/70 text-slate-700 font-bold">
                <th className="py-2.5 px-3">Peringkat</th>
                <th className="py-2.5 px-3">Judul Materi</th>
                <th className="py-2.5 px-3">Jenis Format</th>
                <th className="py-2.5 px-3">Kategori</th>
                <th className="py-2.5 px-3">Total Akses</th>
                <th className="py-2.5 px-3">Klik Rekomendasi AI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TOP_RECOMMENDED_MATERIALS.map((row) => (
                <tr key={row.rank} className="hover:bg-slate-50/60">
                  <td className="py-2.5 px-3 text-slate-700 font-medium pl-6">{row.rank}</td>
                  <td className="py-2.5 px-3 font-medium text-slate-900">{row.title}</td>
                  <td className={`py-2.5 px-3 font-medium ${row.formatColor}`}>
                    {row.format}
                  </td>
                  <td className="py-2.5 px-3 text-slate-700">{row.category}</td>
                  <td className="py-2.5 px-3 text-slate-800">{row.access}</td>
                  <td className="py-2.5 px-3 text-slate-800">{row.aiClicks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-[11.5px] text-slate-500">
          Laporan dihasilkan secara otomatis pada 12 Desember 2026 pukul 16:25 WIB
        </p>
      </section>
    </div>
  );
};
