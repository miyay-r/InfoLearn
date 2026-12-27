import { useState } from 'react';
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

const BREADCRUMB_MAP = {
  dasbor: 'Dasbor Ringkasan',
  referensi: 'Manajemen Referensi',
  video: 'Manajemen Video Tutorial & Kategori',
  laporan: 'Laporan & Statistik',
};

const SEARCH_PLACEHOLDER_MAP = {
  dasbor: 'Cari data buku, jurnal, video tutorial, user...',
  referensi: 'Cari data buku, jurnal, karya ilmiah...',
  video: 'Cari video tutorial, pemateri, kategori...',
  laporan: 'Cari laporan, metrik, periode...',
};

export const AdminLayout = ({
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
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const navItems = [
    { id: 'dasbor', label: 'Dasbor Ringkasan', icon: LayoutGrid },
    { id: 'referensi', label: 'Kelola Buku & Jurnal', icon: BookOpen },
    { id: 'video', label: 'Kelola Video Tutorial', icon: Video },
    { id: 'laporan', label: 'Laporan & Statistik', icon: BarChart3 },
  ];

  const closeMenus = () => {
    setProfileMenuOpen(false);
    setNotifOpen(false);
  };

  const handleSelectNav = (id) => {
    onNavigate(id);
    setSidebarOpen(false);
    closeMenus();
  };

  return (
    <div className="min-h-dvh bg-[#F7F9FC] flex flex-col">
      {/* Touch-friendly outside click backdrop for open popovers */}
      {(profileMenuOpen || notifOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={closeMenus}
          aria-hidden="true"
        />
      )}

      {/* Top Admin Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200/90">
        <div className="px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2.5 sm:gap-3">
          {/* Left: Hamburger (mobile/tablet) + Brand + Breadcrumb */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => {
                closeMenus();
                setMobileSearchOpen(false);
                setSidebarOpen(true);
              }}
              aria-label="Menu Admin"
              className="lg:hidden w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 shrink-0 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
              <svg
                width="26"
                height="22"
                viewBox="0 0 32 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0 sm:w-[28px] sm:h-[24px]"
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
                <div className="font-display text-[14px] sm:text-[15.5px] font-extrabold tracking-[-0.02em] text-slate-900 truncate">
                  InfoLearn <span className="hidden sm:inline">— PANEL ADMIN / KURATOR</span>
                </div>
                <div className="text-[11px] sm:text-[11.5px] text-slate-500 truncate">
                  Admin &gt; {BREADCRUMB_MAP[activePage]}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Mobile Search + Desktop Search + Status Pill + Notification + Admin Profile */}
          <div className="flex items-center gap-1.5 sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                closeMenus();
                setMobileSearchOpen((prev) => !prev);
              }}
              aria-label="Cari data admin"
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              {mobileSearchOpen ? (
                <X className="w-[17px] h-[17px]" />
              ) : (
                <Search className="w-[17px] h-[17px]" />
              )}
            </button>

            <div className="hidden md:flex items-center w-56 lg:w-64 xl:w-80 h-9 px-3 rounded-lg border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-[#2563EB]">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={SEARCH_PLACEHOLDER_MAP[activePage]}
                className="w-full bg-transparent text-[12.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
              <Search className="w-4 h-4 text-slate-400 shrink-0 ml-2" />
            </div>

            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[12px] font-semibold text-emerald-700 shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Sistem Aktif</span>
            </span>

            <div className="relative z-50">
              <button
                type="button"
                aria-label="Notifikasi Admin"
                onClick={() => {
                  setProfileMenuOpen(false);
                  setMobileSearchOpen(false);
                  setNotifOpen((p) => !p);
                }}
                className="w-9 h-9 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <Bell className="w-[17px] h-[17px]" />
              </button>

              {notifOpen && (
                <div className="fixed left-3.5 right-3.5 top-[60px] sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-72 bg-white rounded-xl border border-slate-200 shadow-lg p-3.5 text-left z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <span className="text-[13px] font-bold text-slate-900">Notifikasi Admin</span>
                    <span className="text-[11px] text-emerald-600 font-semibold">Aktif</span>
                  </div>
                  <p className="text-[12.5px] text-slate-600 mt-2.5 leading-relaxed">
                    Seluruh referensi dan video tutorial telah terindeks 100% untuk Smart Tutor AI.
                  </p>
                </div>
              )}
            </div>

            <div className="relative z-50">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen(false);
                  setMobileSearchOpen(false);
                  setProfileMenuOpen((p) => !p);
                }}
                className="flex items-center gap-1.5 sm:gap-2 pl-1 pr-1 sm:pr-1.5 py-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-b from-slate-300 to-slate-400 flex items-center justify-center overflow-hidden border border-slate-200 shrink-0">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-white mt-1" fill="currentColor">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                  </svg>
                </div>
                <span className="hidden sm:inline text-[13px] font-semibold text-slate-800 whitespace-nowrap">
                  Admin / Kurator
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500 hidden sm:block" />
              </button>

              {profileMenuOpen && (
                <div className="fixed left-3.5 right-3.5 top-[60px] sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-56 bg-white rounded-xl border border-slate-200 shadow-lg py-2 z-50">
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
                    className="w-full px-3.5 py-2.5 text-left text-[13px] font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Collapsible Search Bar */}
        {mobileSearchOpen && (
          <div className="md:hidden px-3.5 pb-3 pt-1.5 border-t border-slate-100 bg-white">
            <div className="flex items-center w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus-within:bg-white focus-within:border-[#2563EB] gap-2">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={SEARCH_PLACEHOLDER_MAP[activePage]}
                autoFocus
                className="w-full bg-transparent text-base md:text-[13px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Hapus pencarian"
                  onClick={() => onSearchChange('')}
                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Body: Left Sidebar + Page Workspace */}
      <div className="flex-1 flex relative min-w-0 overflow-x-clip">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden"
            aria-hidden="true"
          />
        )}

        {/* Sidebar (Full-height slide-over drawer on < lg, static on lg+) */}
        <aside
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 lg:z-auto w-[min(272px,82vw)] lg:w-[235px] shrink-0 bg-white border-r border-slate-200/90 flex flex-col justify-between p-4 overflow-y-auto shadow-xl lg:shadow-none transition-transform duration-200`}
        >
          <div>
            {/* Mobile Drawer Header */}
            <div className="flex lg:hidden items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <span className="text-[15px] font-extrabold text-[#1E3A8A]">Panel Admin</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Tutup menu"
                className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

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

            {/* Mobile Status Pill inside drawer */}
            <div className="sm:hidden mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[12px] font-semibold text-emerald-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Sistem Aktif</span>
              </span>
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
          <div className="pt-4 mt-4 border-t border-slate-100 space-y-1">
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
        <div className="flex-1 min-w-0 w-full p-3.5 sm:p-6 lg:p-7">{children}</div>
      </div>
    </div>
  );
};
