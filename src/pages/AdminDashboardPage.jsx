import React, { useState } from 'react';
import { CATEGORY_INDEX_SUMMARY, CURATOR_ACTIVITIES } from '../data/mockAdminData';

export const AdminDashboardPage = () => {
  const [rangeFilter, setRangeFilter] = useState('30 Hari Terakhir');

  // Smooth chart series coordinates (viewBox 0..420 x 0..150, Y-axis 0..200)
  const mapY = (val) => 130 - (val / 200) * 112;
  const xs = [48, 158, 268, 378];

  const series = [
    {
      name: 'Normalisasi Basis Data',
      color: '#2563EB',
      values: rangeFilter === '30 Hari Terakhir' ? [100, 48, 160, 92] : [115, 72, 174, 130],
    },
    {
      name: 'Python Pemula',
      color: '#6366F1',
      values: rangeFilter === '30 Hari Terakhir' ? [65, 126, 94, 185] : [80, 134, 118, 190],
    },
    {
      name: 'Algoritma Dijkstra',
      color: '#10B981',
      values: rangeFilter === '30 Hari Terakhir' ? [28, 86, 65, 140] : [45, 92, 88, 152],
    },
    {
      name: 'REST API',
      color: '#F59E0B',
      values: rangeFilter === '30 Hari Terakhir' ? [12, 68, 50, 118] : [25, 74, 66, 128],
    },
  ];

  const buildSmoothPath = (vals) => {
    const pts = vals.map((v, i) => ({ x: xs[i], y: mapY(v) }));
    return pts.reduce((acc, pt, i, arr) => {
      if (i === 0) return `M ${pt.x} ${pt.y}`;
      const prev = arr[i - 1];
      const cx = (prev.x + pt.x) / 2;
      return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
    }, '');
  };

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div>
        <h1 className="text-[22px] sm:text-[26px] font-extrabold text-slate-900 tracking-tight">
          Dasbor Ringkasan
        </h1>
        <p className="text-[13.5px] sm:text-[14px] text-slate-600 mt-1">
          Visualisasi metrik repositori, aktivitas belajar pengguna, dan interaksi Smart Tutor AI
        </p>
      </div>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs">
          <div className="text-[13px] font-bold text-slate-800">Total Referensi</div>
          <div className="font-display tabular-nums text-[22px] sm:text-[26px] font-extrabold text-slate-900 mt-1">
            1.248 item
          </div>
          <div className="text-[12px] text-slate-500 mt-1.5">
            420 Buku | 580 Jurnal | 248 Karya Ilmiah
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs">
          <div className="text-[13px] font-bold text-slate-800">Total Video Tutorial</div>
          <div className="font-display tabular-nums text-[22px] sm:text-[26px] font-extrabold text-slate-900 mt-1">
            315 Video
          </div>
          <div className="text-[12px] text-slate-500 mt-1.5">+12 video baru minggu ini</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs">
          <div className="text-[13px] font-bold text-slate-800">Sesi Smart Tutor AI</div>
          <div className="font-display tabular-nums text-[22px] sm:text-[26px] font-extrabold text-slate-900 mt-1">
            4.892 Sesi
          </div>
          <div className="text-[12px] text-slate-500 mt-1.5">Tingkat Relevansi: 98,4%</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs">
          <div className="text-[13px] font-bold text-slate-800">Topik Kata Kunci Terpopuler</div>
          <div className="text-[14px] font-semibold text-slate-800 mt-2.5 leading-relaxed">
            #BasisData #MachineLearning
            <br />
            #OOP #Jaringan
          </div>
        </div>
      </div>

      {/* Middle 2-Column Row: Chart + Activity Feed */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr] gap-5">
        {/* Line Chart Card */}
        <section className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs overflow-hidden">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-[16px] font-bold text-slate-900">
                Visualisasi Kueri AI Terbanyak
              </h2>
              <p className="text-[12.5px] text-slate-500 mt-0.5">
                Tren pencarian mingguan topik teratas
              </p>
            </div>

            <select
              value={rangeFilter}
              onChange={(e) => setRangeFilter(e.target.value)}
              className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-base sm:text-[12.5px] font-medium text-slate-700 focus:outline-none focus:border-[#2563EB] cursor-pointer"
            >
              <option value="30 Hari Terakhir">30 Hari Terakhir</option>
              <option value="7 Hari Terakhir">7 Hari Terakhir</option>
            </select>
          </div>

          {/* Responsive SVG Chart */}
          <div className="mt-4 w-full">
            <svg viewBox="0 0 420 156" className="w-full h-auto block">
              {[0, 50, 100, 150, 200].map((tick) => {
                const y = mapY(tick);
                return (
                  <g key={tick}>
                    <line
                      x1="34"
                      y1={y}
                      x2="404"
                      y2={y}
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                    <text
                      x="26"
                      y={y + 3.5}
                      textAnchor="end"
                      fill="#64748B"
                      fontSize="9.5"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4'].map((lbl, idx) => (
                <text
                  key={lbl}
                  x={xs[idx]}
                  y="148"
                  textAnchor="middle"
                  fill="#64748B"
                  fontSize="10"
                >
                  {lbl}
                </text>
              ))}

              {series.map((s) => (
                <g key={s.name}>
                  <path
                    d={buildSmoothPath(s.values)}
                    fill="none"
                    stroke={s.color}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  {s.values.map((val, i) => (
                    <circle
                      key={`${s.name}-${i}`}
                      cx={xs[i]}
                      cy={mapY(val)}
                      r="3.8"
                      fill={s.color}
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                    />
                  ))}
                </g>
              ))}
            </svg>
          </div>

          {/* Legend */}
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-slate-700">
            {series.map((s) => (
              <span key={s.name} className="inline-flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: s.color }}
                />
                <span>{s.name}</span>
              </span>
            ))}
          </div>
        </section>

        {/* Curator Activity Feed */}
        <section className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs">
          <h2 className="text-[16px] font-bold text-slate-900">
            Aktivitas Terakhir Kurator
          </h2>
          <p className="text-[12.5px] text-slate-500 mt-0.5">
            Log penambahan &amp; pembaruan materi real-time
          </p>

          <div className="mt-4 divide-y divide-slate-100">
            {CURATOR_ACTIVITIES.map((act) => (
              <div key={act.time} className="py-3 first:pt-1 last:pb-0 flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#2563EB] mt-1.5 shrink-0" />
                <p className="text-[13px] text-slate-800 leading-snug break-words min-w-0">
                  <span className="font-semibold">[{act.time}]</span> {act.text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom Wide Distribution + Category Table Card */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-6 items-center">
          {/* Left Segmented Distribution */}
          <div>
            <h2 className="text-[16px] font-bold text-slate-900 mb-4 sm:mb-5">
              Ringkasan Distribusi Format Koleksi
            </h2>

            <div className="flex h-4 w-full rounded-md overflow-hidden gap-1">
              <div className="bg-[#3B82F6] h-full rounded-l-md" style={{ width: '34%' }} />
              <div className="bg-[#10B981] h-full" style={{ width: '46%' }} />
              <div className="bg-[#F59E0B] h-full rounded-r-md" style={{ width: '20%' }} />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-[12px] sm:text-[12.5px] font-medium text-slate-700">
              <span>[Buku: 34%]</span>
              <span>[Jurnal: 46%]</span>
              <span>[Karya Ilmiah: 20%]</span>
            </div>
          </div>

          {/* Right Category Indexing Table */}
          <div>
            <p className="sm:hidden text-[11px] text-slate-400 mb-2">
              Geser tabel ke samping untuk melihat semua kolom →
            </p>
            <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
              <table className="w-full text-left text-[12.5px] sm:text-[13px] min-w-[400px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-800 font-bold">
                    <th className="py-2 pr-4">Kategori</th>
                    <th className="py-2 px-3">Total Referensi</th>
                    <th className="py-2 px-3">Total Video</th>
                    <th className="py-2 pl-3">Status Indeks AI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {CATEGORY_INDEX_SUMMARY.map((row) => (
                    <tr key={row.category}>
                      <td className="py-2.5 pr-4 font-medium text-slate-900">{row.category}</td>
                      <td className="py-2.5 px-3">{row.totalRef}</td>
                      <td className="py-2.5 px-3">{row.totalVideo}</td>
                      <td className="py-2.5 pl-3 font-medium text-emerald-600">{row.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
