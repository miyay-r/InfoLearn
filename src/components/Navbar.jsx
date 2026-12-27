import { useState } from 'react';
import { Bell, ChevronDown, LogOut, Search, Sparkles, X } from 'lucide-react';

export const Navbar = ({
  activePage,
  onNavigate,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  userEmail = 'mahasiswa@infolearn.id',
  onLogout,
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const navItems = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'katalog', label: 'Katalog Literatur' },
    { id: 'video', label: 'Video Tutorial' },
    { id: 'tutor', label: 'Smart Tutor AI', isAi: true },
    { id: 'koleksi', label: 'Koleksi Saya' },
  ];

  const searchPlaceholder =
    activePage === 'video'
      ? 'Cari...'
      : activePage === 'tutor'
        ? 'Cari topik, buku, jurnal...'
        : 'Search';

  const closeMenus = () => {
    setNotifOpen(false);
    setProfileOpen(false);
  };

  const handleNavClick = (id) => {
    closeMenus();
    setMobileSearchOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200/90">
      {/* Touch-friendly outside click backdrop for open popovers */}
      {(notifOpen || profileOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={closeMenus}
          aria-hidden="true"
        />
      )}

      <div className="max-w-[1380px] mx-auto px-3.5 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Brand + Nav Links */}
        <div className="flex items-center gap-6 lg:gap-10 min-w-0">
          <button
            type="button"
            onClick={() => handleNavClick('beranda')}
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 cursor-pointer focus:outline-none group"
          >
            {/* Open Book with Code Brackets Logo */}
            <svg
              width="28"
              height="24"
              viewBox="0 0 32 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0 sm:w-[30px] sm:h-[26px]"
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
            <span className="font-display text-[18.5px] sm:text-[20px] font-extrabold tracking-[-0.025em] text-[#1E3A8A] group-hover:text-[#2563EB] transition-colors">
              InfoLearn
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-6 lg:gap-7 h-16">
            {navItems.map((item) => {
              const isActive = item.id === activePage;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative h-full flex items-center gap-1.5 text-[14.5px] whitespace-nowrap cursor-pointer transition-colors ${
                    isActive
                      ? 'text-[#2563EB] font-semibold'
                      : 'text-slate-700 hover:text-[#2563EB] font-medium'
                  }`}
                >
                  {item.isAi && (
                    <Sparkles className="w-4 h-4 text-[#7C3AED] fill-[#7C3AED]/15 shrink-0" />
                  )}
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#2563EB] rounded-t-full" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Mobile Search Trigger, Notification, Desktop Search, Profile */}
        <div className="flex items-center gap-1.5 sm:gap-3.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              closeMenus();
              setMobileSearchOpen((prev) => !prev);
            }}
            aria-label="Buka pencarian"
            className="sm:hidden w-10 h-10 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            {mobileSearchOpen ? <X className="w-[18px] h-[18px]" /> : <Search className="w-[18px] h-[18px]" />}
          </button>

          <div className="relative z-50">
            <button
              type="button"
              onClick={() => {
                setProfileOpen(false);
                setMobileSearchOpen(false);
                setNotifOpen((prev) => !prev);
              }}
              aria-label="Notifikasi"
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <Bell className="w-[18px] h-[18px]" />
            </button>
            {notifOpen && (
              <div className="fixed left-3.5 right-3.5 top-[60px] sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-72 bg-white rounded-xl border border-slate-200 shadow-lg p-3.5 text-left z-50">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-[13px] font-bold text-slate-900">Notifikasi</span>
                  <span className="text-[11px] text-[#2563EB] font-medium">Terbaru</span>
                </div>
                <p className="text-[12.5px] text-slate-600 mt-2.5 leading-relaxed">
                  Materi baru tersedia: <span className="font-semibold text-slate-800">Tutorial Struktur Data dengan Python</span>.
                </p>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearchSubmit(searchQuery);
            }}
            className="hidden sm:flex items-center w-44 md:w-52 lg:w-64 h-9 px-3 rounded-lg border border-slate-200 bg-slate-50/70 focus-within:bg-white focus-within:border-[#2563EB] transition-colors"
          >
            <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full bg-transparent text-[13px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            {activePage !== 'video' && (
              <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium text-slate-400 bg-white border border-slate-200 rounded ml-1.5 shrink-0">
                ⌘ K
              </kbd>
            )}
          </form>

          <div className="relative z-50">
            <button
              type="button"
              onClick={() => {
                setNotifOpen(false);
                setMobileSearchOpen(false);
                setProfileOpen((prev) => !prev);
              }}
              className="flex items-center gap-1.5 pl-1 pr-1 sm:pr-1.5 py-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Menu Profil"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-b from-slate-300 to-slate-400 flex items-center justify-center overflow-hidden border border-slate-200 shrink-0">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-white mt-1" fill="currentColor">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                </svg>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 hidden sm:block" />
            </button>

            {profileOpen && (
              <div className="fixed left-3.5 right-3.5 top-[60px] sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-56 bg-white rounded-xl border border-slate-200 shadow-lg py-2 z-50">
                <div className="px-3.5 py-2 border-b border-slate-100">
                  <div className="text-[13px] font-bold text-slate-900">Akun Student</div>
                  <div className="text-[11.5px] text-slate-500 truncate">{userEmail}</div>
                </div>
                {onLogout && (
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      onLogout();
                    }}
                    className="w-full px-3.5 py-2.5 text-left text-[13px] font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Search Bar */}
      {mobileSearchOpen && (
        <div className="sm:hidden px-3.5 pb-3 pt-1.5 border-t border-slate-100 bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearchSubmit(searchQuery);
              setMobileSearchOpen(false);
            }}
            className="flex items-center w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 focus-within:bg-white focus-within:border-[#2563EB] gap-2"
          >
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              autoFocus
              className="w-full bg-transparent text-base sm:text-[13.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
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
            <button
              type="submit"
              className="px-2.5 py-1 rounded-lg bg-[#2563EB] text-white text-[12px] font-semibold shrink-0 cursor-pointer"
            >
              Cari
            </button>
          </form>
        </div>
      )}

      {/* Mobile Nav Strip */}
      <div className="flex md:hidden items-center gap-1.5 px-3.5 py-2 border-t border-slate-100 overflow-x-auto no-scrollbar">
        {navItems.map((item) => {
          const isActive = item.id === activePage;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`flex items-center gap-1 min-h-[38px] text-[13px] whitespace-nowrap shrink-0 py-1.5 px-3 rounded-lg cursor-pointer transition-colors ${
                isActive
                  ? 'text-[#2563EB] bg-blue-50 font-semibold'
                  : 'text-slate-600 hover:bg-slate-50 font-medium'
              }`}
            >
              {item.isAi && (
                <Sparkles className="w-3.5 h-3.5 text-[#7C3AED] fill-[#7C3AED]/15 shrink-0" />
              )}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
