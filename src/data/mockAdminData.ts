import { AdminReferenceItem, AdminVideoItem } from '../types/infolearn';

export const INITIAL_ADMIN_REFERENCES: AdminReferenceItem[] = [
  {
    id: 'REF-0101',
    format: 'BUKU',
    title: 'Database Systems: Design & Mgmt',
    category: 'Basis Data',
    author: 'Carlos Coronel',
    year: 2022,
    tags: ['#BasisData', '#Normalisasi'],
  },
  {
    id: 'REF-0102',
    format: 'JURNAL ILMIAH',
    title: 'Analisis Normalisasi Relasional',
    category: 'Basis Data',
    author: 'Ahmad F.',
    year: 2024,
    tags: ['#Normalisasi', '#RPL'],
  },
  {
    id: 'REF-0103',
    format: 'KARYA ILMIAH',
    title: 'Klasifikasi Citra Medis CNN',
    category: 'AI & ML',
    author: 'Siti R.',
    year: 2023,
    tags: ['#MachineLearning', '#CNN'],
  },
  {
    id: 'REF-0104',
    format: 'BUKU',
    title: 'Pengantar Struktur Data & Python',
    category: 'Pemrograman',
    author: 'Thomas H.',
    year: 2021,
    tags: ['#StrukturData', '#Python'],
  },
  {
    id: 'REF-0105',
    format: 'JURNAL ILMIAH',
    title: 'Penerapan Dijkstra pada GIS',
    category: 'Jaringan',
    author: 'Dr. Budi S.',
    year: 2024,
    tags: ['#Dijkstra', '#Graph'],
  },
];

export const INITIAL_ADMIN_VIDEOS: AdminVideoItem[] = [
  {
    id: 'VID-316',
    title: 'Implementasi Algoritma Dijkstra di Python',
    category: 'AI & Graph',
    instructor: 'Kak Rian, M.T.',
    duration: '22 Mins',
    tags: ['#Dijkstra', '#Python', '#Graph'],
    url: 'https://infolearn.id/video/316',
  },
  {
    id: 'VID-315',
    title: 'Normalisasi Database 1NF, 2NF, 3NF Lengkap',
    category: 'Basis Data',
    instructor: 'Dr. Budi S.',
    duration: '18 Mins',
    tags: ['#Normalisasi', '#SQL', '#Database'],
    url: 'https://infolearn.id/video/315',
  },
  {
    id: 'VID-314',
    title: 'Pengenalan Machine Learning: Regresi Linier',
    category: 'AI & ML',
    instructor: 'Prof. Hermawan',
    duration: '25 Mins',
    tags: ['#MachineLearning', '#Regresi'],
    url: 'https://infolearn.id/video/314',
  },
  {
    id: 'VID-313',
    title: 'Pemrograman Berorientasi Objek (OOP) Dasar',
    category: 'Pemrograman',
    instructor: 'Kak Rian, M.T.',
    duration: '20 Mins',
    tags: ['#OOP', '#Python', '#Coding'],
    url: 'https://infolearn.id/video/313',
  },
  {
    id: 'VID-312',
    title: 'Dasar-Dasar Subnetting Jaringan IPv4',
    category: 'Jaringan',
    instructor: 'Ir. Ahmad F.',
    duration: '16 Mins',
    tags: ['#Subnetting', '#Jaringan', '#IPv4'],
    url: 'https://infolearn.id/video/312',
  },
];

export const CURATOR_ACTIVITIES = [
  {
    time: '09:15',
    text: 'Menambahkan Buku: "Struktur Data Lanjut" (ID: REF-421)',
  },
  {
    time: '10:30',
    text: 'Mengunggah Video: "Algoritma Dijkstra di Python" (ID: VID-316)',
  },
  {
    time: '11:45',
    text: 'Mengedit Jurnal: "Optimasi Query Database" (ID: JRN-581)',
  },
  {
    time: '14:10',
    text: 'Menambahkan Tag: #REST_API pada 4 referensi',
  },
];

export const CATEGORY_INDEX_SUMMARY = [
  { category: 'Basis Data', totalRef: 312, totalVideo: 78, status: 'Terindeks 100%' },
  { category: 'Kecerdasan Buatan', totalRef: 245, totalVideo: 64, status: 'Terindeks 100%' },
  { category: 'Pemrograman', totalRef: 385, totalVideo: 92, status: 'Terindeks 100%' },
];

export const CATEGORY_ACCESS_DISTRIBUTION = [
  { label: 'Pemrograman', docs: 2450, videos: 1390, total: '3.840' },
  { label: 'Basis Data', docs: 2050, videos: 1160, total: '3.210' },
  { label: 'Kecerdasan Buatan', docs: 1860, videos: 1090, total: '2.950' },
  { label: 'Jaringan Komputer', docs: 1240, videos: 880, total: '2.120' },
  { label: 'RPL', docs: 1290, videos: 560, total: '1.850' },
];

export const TOP_RECOMMENDED_MATERIALS = [
  {
    rank: 1,
    title: 'Database Systems: Design & Management',
    format: 'Buku',
    formatColor: 'text-[#2563EB]',
    category: 'Basis Data',
    access: '1.480',
    aiClicks: '842 kali (92%)',
  },
  {
    rank: 2,
    title: 'Tutorial Normalisasi Database 1NF-3NF',
    format: 'Video Tutorial',
    formatColor: 'text-[#EF4444]',
    category: 'Basis Data',
    access: '1.210',
    aiClicks: '785 kali (89%)',
  },
  {
    rank: 3,
    title: 'Analisis Kompleksitas Algoritma Dijkstra',
    format: 'Jurnal Ilmiah',
    formatColor: 'text-[#10B981]',
    category: 'AI & Graph',
    access: '940',
    aiClicks: '512 kali (85%)',
  },
  {
    rank: 4,
    title: 'Pengantar Struktur Data & Python',
    format: 'Buku',
    formatColor: 'text-[#2563EB]',
    category: 'Pemrograman',
    access: '870',
    aiClicks: '490 kali (82%)',
  },
  {
    rank: 5,
    title: 'Video Tutorial Dasar Pemrograman OOP',
    format: 'Video Tutorial',
    formatColor: 'text-[#EF4444]',
    category: 'Pemrograman',
    access: '760',
    aiClicks: '410 kali (78%)',
  },
];

export const ADMIN_CATEGORIES = [
  { name: 'Basis Data', count: 312, videos: 78 },
  { name: 'Pemrograman', count: 385, videos: 92 },
  { name: 'AI & ML', count: 245, videos: 64 },
  { name: 'AI & Graph', count: 108, videos: 28 },
  { name: 'Jaringan', count: 94, videos: 24 },
  { name: 'Rekayasa Perangkat Lunak', count: 64, videos: 18 },
  { name: 'Keamanan Siber', count: 40, videos: 11 },
];
