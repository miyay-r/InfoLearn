export type UserRole = 'student' | 'admin';

export type AuthScreen = 'login' | 'app' | 'logout';

export type PageId = 'beranda' | 'katalog' | 'video' | 'tutor' | 'koleksi';

export type AdminPageId = 'dasbor' | 'referensi' | 'video' | 'laporan';

export type MaterialFormat = 'Buku' | 'Jurnal Ilmiah' | 'Karya Ilmiah' | 'Video Tutorial';

export type CoverVariant =
  | 'book-db'
  | 'book-dsa'
  | 'journal-ml'
  | 'journal-iot'
  | 'journal-norm'
  | 'thesis-db'
  | 'thesis-cnn'
  | 'thesis-norm'
  | 'video-python'
  | 'video-agile'
  | 'video-sql'
  | 'video-norm';

export interface LearningMaterial {
  id: string;
  format: MaterialFormat;
  title: string;
  description: string;
  author: string;
  metaText: string;
  year: number;
  rating?: number;
  reviewCount?: string;
  category: string;
  difficulty: 'Pemula' | 'Menengah' | 'Lanjutan';
  tags: string[];
  coverVariant: CoverVariant;
  coverTitle?: string;
  coverSubtitle?: string;
  popularOrder?: number;
}

export interface ChatRecommendation {
  id: string;
  format: MaterialFormat;
  title: string;
  meta: string;
  rating?: number;
  coverVariant: CoverVariant;
  coverTitle?: string;
  coverSubtitle?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp?: string;
  numberedPoints?: Array<{ title: string; body: string }>;
  closingText?: string;
  recommendations?: ChatRecommendation[];
}

export interface ChatConversation {
  id: string;
  title: string;
  timeAgo: string;
  messages: ChatMessage[];
}

export interface SavedCollectionItem {
  id: string;
  format: MaterialFormat;
  title: string;
  metaText: string;
  rating?: number;
  tags: string[];
  coverVariant: CoverVariant;
  coverTitle?: string;
  coverSubtitle?: string;
  isFavorite?: boolean;
  studyStatus: 'sedang' | 'selesai' | 'baru';
  folder: string;
  savedOrder: number;
}

export interface AdminReferenceItem {
  id: string;
  format: 'BUKU' | 'JURNAL ILMIAH' | 'KARYA ILMIAH';
  title: string;
  category: string;
  author: string;
  year: number;
  tags: string[];
  abstract?: string;
}

export interface AdminVideoItem {
  id: string;
  title: string;
  category: string;
  instructor: string;
  duration: string;
  tags: string[];
  description?: string;
  url?: string;
}
