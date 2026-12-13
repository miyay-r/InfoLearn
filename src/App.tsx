import { useState } from 'react';
import {
  AdminPageId,
  AuthScreen,
  LearningMaterial,
  PageId,
  UserRole,
} from './types/infolearn';
import { LEARNING_MATERIALS } from './data/mockMaterials';
import { Navbar } from './components/Navbar';
import { AdminLayout } from './components/AdminLayout';
import { LoginPage } from './pages/LoginPage';
import { LogoutPage } from './pages/LogoutPage';
import { BerandaPage } from './pages/BerandaPage';
import { KatalogPage } from './pages/KatalogPage';
import { VideoTutorialPage } from './pages/VideoTutorialPage';
import { SmartTutorPage } from './pages/SmartTutorPage';
import { KoleksiPage } from './pages/KoleksiPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminReferencesPage } from './pages/AdminReferencesPage';
import { AdminVideosPage } from './pages/AdminVideosPage';
import { AdminReportsPage } from './pages/AdminReportsPage';

export default function App() {
  const [authScreen, setAuthScreen] = useState<AuthScreen>('login');
  const [userRole, setUserRole] = useState<UserRole>('student');
  const [userEmail, setUserEmail] = useState('mahasiswa@infolearn.id');
  const [loginPreferredRole, setLoginPreferredRole] = useState<UserRole>('student');

  // Student Portal state
  const [activePage, setActivePage] = useState<PageId>('beranda');
  const [globalSearch, setGlobalSearch] = useState('');
  const [katalogSearchQuery, setKatalogSearchQuery] = useState('');
  const [pendingTutorPrompt, setPendingTutorPrompt] = useState<string | undefined>(undefined);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([
    'sistem-basis-data',
    'tutorial-struktur-data-python',
    'ml-deteksi-anomali',
    'optimasi-query-microservices',
    'struktur-data-algoritma-dasar',
    'panduan-sql-query',
    'keamanan-iot-blockchain',
    'deteksi-wajah-cnn',
  ]);

  // Admin Panel state
  const [adminPage, setAdminPage] = useState<AdminPageId>('dasbor');
  const [adminSearch, setAdminSearch] = useState('');

  const handleLogin = (role: UserRole, email: string) => {
    setUserRole(role);
    setUserEmail(email);
    if (role === 'admin') {
      setAdminPage('dasbor');
    } else {
      setActivePage('beranda');
    }
    setAuthScreen('app');
  };

  const handleLogout = () => {
    setAuthScreen('logout');
  };

  const handleBackToLogin = (preferredRole?: UserRole) => {
    setLoginPreferredRole(preferredRole || userRole);
    setAuthScreen('login');
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSearchKatalog = (query: string) => {
    setKatalogSearchQuery(query);
    setActivePage('katalog');
  };

  const handleAskTutor = (prompt?: string) => {
    if (prompt) {
      setPendingTutorPrompt(prompt);
    }
    setActivePage('tutor');
  };

  const handleOpenMaterial = (material: LearningMaterial) => {
    if (material.format === 'Video Tutorial') {
      setActivePage('video');
    } else {
      setKatalogSearchQuery('');
      setActivePage('katalog');
    }
  };

  if (authScreen === 'login') {
    return <LoginPage initialRole={loginPreferredRole} onLogin={handleLogin} />;
  }

  if (authScreen === 'logout') {
    return (
      <LogoutPage
        lastRole={userRole}
        lastEmail={userEmail}
        onBackToLogin={handleBackToLogin}
      />
    );
  }

  if (userRole === 'admin') {
    return (
      <AdminLayout
        activePage={adminPage}
        onNavigate={setAdminPage}
        adminEmail={userEmail}
        searchQuery={adminSearch}
        onSearchChange={setAdminSearch}
        onLogout={handleLogout}
      >
        {adminPage === 'dasbor' && <AdminDashboardPage />}
        {adminPage === 'referensi' && <AdminReferencesPage globalSearch={adminSearch} />}
        {adminPage === 'video' && <AdminVideosPage globalSearch={adminSearch} />}
        {adminPage === 'laporan' && <AdminReportsPage />}
      </AdminLayout>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900">
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        searchQuery={globalSearch}
        onSearchChange={setGlobalSearch}
        onSearchSubmit={(query) => handleSearchKatalog(query)}
        savedCount={bookmarkedIds.length}
        userEmail={userEmail}
        onLogout={handleLogout}
      />

      {activePage === 'beranda' && (
        <BerandaPage
          materials={LEARNING_MATERIALS}
          onNavigate={setActivePage}
          onSearchKatalog={handleSearchKatalog}
          onAskTutor={handleAskTutor}
          onOpenMaterial={handleOpenMaterial}
        />
      )}

      {activePage === 'katalog' && (
        <KatalogPage
          materials={LEARNING_MATERIALS}
          initialSearchQuery={katalogSearchQuery}
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
          onNavigate={setActivePage}
          onAskTutor={handleAskTutor}
          onOpenMaterial={handleOpenMaterial}
        />
      )}

      {activePage === 'video' && (
        <VideoTutorialPage
          isFavorite={bookmarkedIds.includes('tutorial-struktur-data-python')}
          onToggleFavorite={() => handleToggleBookmark('tutorial-struktur-data-python')}
          onNavigate={setActivePage}
          onAskTutor={handleAskTutor}
        />
      )}

      {activePage === 'tutor' && (
        <SmartTutorPage
          pendingPrompt={pendingTutorPrompt}
          onConsumePendingPrompt={() => setPendingTutorPrompt(undefined)}
          onNavigate={setActivePage}
        />
      )}

      {activePage === 'koleksi' && (
        <KoleksiPage
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
          onNavigate={setActivePage}
        />
      )}
    </div>
  );
}
