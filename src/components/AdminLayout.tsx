import React, { useState } from 'react';
import {
  BarChart3,
  Bell,
  BookOpen,
  ChevronDown,
  LayoutGrid,
  LogOut,
  Menu,
  Search,
  Settings,
  Video,
  X,
} from 'lucide-react';
import { AdminPageId } from '../types/infolearn';

interface AdminLayoutProps {
  activePage: AdminPageId;
  onNavigate: (page: AdminPageId) => void;
  adminEmail: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const BREADCRUMB_MAP: Record<AdminPageId, string> = {
  dasbor: 'Dasbor Ringkasan',
  referensi: 'Manajemen Referensi',
  video: 'Manajemen Video Tutorial & Kategori',
  laporan: 'Laporan & Statistik',
};

const SEARCH_PLACEHOLDER_MAP: Record<AdminPageId, string> = {
  dasbor: 'Cari data buku, jurnal, video tutorial, user...',
  referensi: 'Cari data buku, jurnal, karya ilmiah...',
  video: 'Cari video tutorial, pemateri, kategori...',
  laporan: 'Cari laporan, metrik, periode...',
};

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  activePage,
  onNavigate,
  adminEmail,
  searchQuery,
  onSearchChange,
  onLogout,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const navItems: Array<{
    id: AdminPageId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'dasbor', label: 'Dasbor Ringkasan', icon: LayoutGrid },
    { id: 'referensi', label: 'Kelola Buku & Jurnal', icon: BookOpen },
    { id: 'video', label: 'Kelola Video Tutorial', icon: Video },
    { id: 'laporan', label: 'Laporan & Statistik', icon: BarChart3 },
  ];

  const handleSelectNav = (id: AdminPageId) => {
    onNavigate(id);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200/90">
        <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Left: Hamburger (mobile/tablet) + Brand + Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((p) => !p)}
              aria-label="Menu Admin"
              className="lg:hidden w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer"
            >
              {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            <div className="flex items-center gap-2.5 min-w-0">
              <svg
                width="28"
                height="24"
                viewBox="0 0 32 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0"
              >
                <path
                  d="M16 6.2C13.4 4.3 9.2 3.4 3.5 4C2.67 4.09 2 4.78 2 5.62V21.5C2 22.42 2.81 23.13 3.72 23.02C9.25 22.36 13.34 23.22 16 25C18.66 23.22 22.75 22.36 28.28 23.02C29.19 23.13 30 22.42 30 21.5V5.62C30 4.78 29.33 4.09 28.5 4C22.8 3.4 18.6 4.3 16 6.2Z"
                  fill="#EFF6FF"
                  stroke="#1E40AF"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path d="M16 6.2V25" stroke="#1E40AF" strokeWidth="1.8" strokeLinecap="round" />
                <path
                  d="M10.5 11.2L7.2 14L10.5 16.8"
                  stroke="#2563EB"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21.5 11.2L24.8 14L21.5 16.8"
                  stroke="#2563EB"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="min-w-0">
                <div className="text-[14px] sm:text-[15.5px] font-extrabold tracking-tight text-slate-900 truncate">
                  InfoLearn <span className="hidden sm:inline">— PANEL ADMIN / KURATOR</span>
                </div>
                <div className="text-[11.5px] text-slate-500 truncate">
                  Admin &gt; {BREADCRUMB_MAP[activePage]}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Search + Status Pill + Notification + Admin Profile */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <div className="hidden md:flex items-center w-64 xl:w-80 h-9 px-3 rounded-lg border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-[#2563EB]">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={SEARCH_PLACEHOLDER_MAP[activePage]}
                className="w-full bg-transparent text-[12.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
              <Search className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
            </div>

            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[12px] font-semibold text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Sistem Aktif</span>
            </span>

            <button
              type="button"
              aria-label="Notifikasi Admin"
              className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Bell className="w-[17px] h-[17px]" />
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((p) => !p)}
                className="flex items-center gap-2 pl-1 pr-1.5 py-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-b from-slate-300 to-slate-400 flex items-center justify-center overflow-hidden border border-slate-200 shrink-0">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-white mt-1" fill="currentColor">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                  </svg>
                </div>
                <span className="hidden sm:inline text-[13px] font-semibold text-slate-800">
                  Admin / Kurator
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-slate-200 shadow-lg py-2 z-50">
                  <div className="px-3.5 py-2 border-b border-slate-100">
                    <div className="text-[13px] font-bold text-slate-900">Admin / Kurator</div>
                    <div className="text-[11.5px] text-slate-500 truncate">{adminEmail}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full px-3.5 py-2 text-left text-[13px] font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Body: Left Sidebar + Page Workspace */}
      <div className="flex-1 flex relative">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/30 z-30 lg:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 fixed lg:static top-16 bottom-0 left-0 z-40 w-[235px] shrink-0 bg-white border-r border-slate-200/90 flex flex-col justify-between p-4 transition-transform duration-200`}
        >
          <div>
            {/* Profile Box */}
            <div className="rounded-xl border border-slate-200/85 bg-slate-50/50 p-3 flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-b from-slate-300 to-slate-400 flex items-center justify-center overflow-hidden shrink-0">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-white mt-1" fill="currentColor">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-bold text-slate-900 truncate">
                  Admin / Kurator
                </div>
                <div className="text-[11.5px] text-slate-500 truncate">{adminEmail}</div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectNav(item.id)}
                    className={`w-full px-3 py-2.5 rounded-xl flex items-center gap-2.5 text-[13.5px] transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-blue-50/90 text-[#2563EB] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 font-medium'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#2563EB]' : 'text-slate-500'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Actions: Pengaturan & Logout */}
          <div className="pt-4 border-t border-slate-100 space-y-1">
            <button
              type="button"
              className="w-full px-3 py-2.5 rounded-xl flex items-center gap-2.5 text-[13.5px] text-slate-700 hover:bg-slate-50 font-medium cursor-pointer"
            >
              <Settings className="w-4 h-4 text-slate-500" />
              <span>Pengaturan</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="w-full px-3 py-2.5 rounded-xl flex items-center gap-2.5 text-[13.5px] text-slate-700 hover:bg-red-50 hover:text-red-600 font-medium transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Admin Workspace */}
        <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-7">{children}</div>
      </div>
    </div>
  );
};
