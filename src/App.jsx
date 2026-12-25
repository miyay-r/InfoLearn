import { useCallback, useEffect, useRef, useState } from 'react';
import { LEARNING_MATERIALS } from './data/mockMaterials';
import { Navbar } from './components/Navbar';
import { AdminLayout } from './components/AdminLayout';
import { LoginLoadingScreen } from './components/LoginLoadingScreen';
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

const SESSION_KEY = 'infolearn_session';
const LOGIN_LOADING_MS = 2100;

const STUDENT_PAGE_PATHS = {
  beranda: '/',
  katalog: '/katalog',
  video: '/video-tutorial',
  tutor: '/smart-tutor',
  koleksi: '/koleksi',
};

const STUDENT_PATH_PAGES = {
  '/': 'beranda',
  '/katalog': 'katalog',
  '/video-tutorial': 'video',
  '/smart-tutor': 'tutor',
  '/koleksi': 'koleksi',
};

const ADMIN_PAGE_PATHS = {
  dasbor: '/admin',
  referensi: '/admin/referensi',
  video: '/admin/video',
  laporan: '/admin/laporan',
};

const ADMIN_PATH_PAGES = {
  '/admin': 'dasbor',
  '/admin/referensi': 'referensi',
  '/admin/video': 'video',
  '/admin/laporan': 'laporan',
};

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed || '/';
}

function readQueryParam(name) {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get(name) || '';
  } catch {
    return '';
  }
}

function readStoredSession() {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      (parsed.role === 'student' || parsed.role === 'admin') &&
      typeof parsed.email === 'string' &&
      parsed.email.trim()
    ) {
      return { role: parsed.role, email: parsed.email.trim() };
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function saveSession(role, email) {
  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify({ role, email }));
  } catch {
    // Ignore storage write errors
  }
}

function clearSession() {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage remove errors
  }
}

function navigateBrowserUrl(targetPath, replace = false) {
  const current = `${normalizePath(window.location.pathname)}${window.location.search}`;
  if (current === targetPath) return;
  if (replace) {
    window.history.replaceState({}, '', targetPath);
  } else {
    window.history.pushState({}, '', targetPath);
  }
}

function getInitialRouteState() {
  const path = normalizePath(window.location.pathname);
  const session = readStoredSession();
  const initialMaterialId = readQueryParam('materi');
  const initialVideoId = readQueryParam('video');

  if (session) {
    if (session.role === 'admin') {
      const adminPage = ADMIN_PATH_PAGES[path] || 'dasbor';
      return {
        authScreen: 'app',
        userRole: 'admin',
        userEmail: session.email,
        activePage: 'beranda',
        adminPage,
        selectedMaterialId: null,
        selectedVideoId: '',
      };
    }

    const studentPage = STUDENT_PATH_PAGES[path] || 'beranda';
    return {
      authScreen: 'app',
      userRole: 'student',
      userEmail: session.email,
      activePage: studentPage,
      adminPage: 'dasbor',
      selectedMaterialId: studentPage === 'katalog' && initialMaterialId ? initialMaterialId : null,
      selectedVideoId: studentPage === 'video' && initialVideoId ? initialVideoId : '',
    };
  }

  return {
    authScreen: path === '/logout' ? 'logout' : 'login',
    userRole: 'student',
    userEmail: '',
    activePage: 'beranda',
    adminPage: 'dasbor',
    selectedMaterialId: null,
    selectedVideoId: '',
  };
}

export default function App() {
  const initialStateRef = useRef(null);
  if (!initialStateRef.current) {
    initialStateRef.current = getInitialRouteState();
  }
  const init = initialStateRef.current;

  const [authScreen, setAuthScreen] = useState(init.authScreen);
  const [userRole, setUserRole] = useState(init.userRole);
  const [userEmail, setUserEmail] = useState(init.userEmail);
  const [loginPreferredRole, setLoginPreferredRole] = useState(init.userRole);

  // Student Portal state
  const [activePage, setActivePage] = useState(init.activePage);
  const [globalSearch, setGlobalSearch] = useState('');
  const [katalogSearchQuery, setKatalogSearchQuery] = useState('');
  const [selectedMaterialId, setSelectedMaterialId] = useState(init.selectedMaterialId);
  const [selectedVideoId, setSelectedVideoId] = useState(init.selectedVideoId || null);
  const [pendingTutorPrompt, setPendingTutorPrompt] = useState(undefined);
  const [bookmarkedIds, setBookmarkedIds] = useState([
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
  const [adminPage, setAdminPage] = useState(init.adminPage);
  const [adminSearch, setAdminSearch] = useState('');

  const loadingTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (loadingTimerRef.current) {
        clearTimeout(loadingTimerRef.current);
      }
    };
  }, []);

  // Ensure initial browser URL matches the resolved screen/page
  useEffect(() => {
    if (authScreen === 'login') {
      navigateBrowserUrl('/login', true);
    } else if (authScreen === 'logout') {
      navigateBrowserUrl('/logout', true);
    } else if (authScreen === 'app') {
      if (userRole === 'admin') {
        navigateBrowserUrl(ADMIN_PAGE_PATHS[adminPage] || '/admin', true);
      } else if (activePage === 'katalog' && selectedMaterialId) {
        navigateBrowserUrl(`/katalog?materi=${encodeURIComponent(selectedMaterialId)}`, true);
      } else if (activePage === 'video' && selectedVideoId) {
        navigateBrowserUrl(`/video-tutorial?video=${encodeURIComponent(selectedVideoId)}`, true);
      } else {
        navigateBrowserUrl(STUDENT_PAGE_PATHS[activePage] || '/', true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const path = normalizePath(window.location.pathname);
      const session = readStoredSession();

      if (loadingTimerRef.current) {
        clearTimeout(loadingTimerRef.current);
        loadingTimerRef.current = null;
      }

      if (!session) {
        if (path === '/logout') {
          setAuthScreen('logout');
        } else {
          setAuthScreen('login');
          navigateBrowserUrl('/login', true);
        }
        return;
      }

      setUserRole(session.role);
      setUserEmail(session.email);
      setAuthScreen('app');

      if (session.role === 'admin') {
        const nextAdminPage = ADMIN_PATH_PAGES[path] || 'dasbor';
        setAdminPage(nextAdminPage);
        if (!ADMIN_PATH_PAGES[path]) {
          navigateBrowserUrl('/admin', true);
        }
      } else {
        const nextStudentPage = STUDENT_PATH_PAGES[path] || 'beranda';
        setActivePage(nextStudentPage);
        setSelectedMaterialId(nextStudentPage === 'katalog' ? readQueryParam('materi') || null : null);
        setSelectedVideoId(nextStudentPage === 'video' ? readQueryParam('video') || null : null);
        if (!STUDENT_PATH_PAGES[path]) {
          navigateBrowserUrl('/', true);
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateStudent = useCallback((pageId) => {
    const nextPath = STUDENT_PAGE_PATHS[pageId] || '/';
    setActivePage(pageId);
    if (pageId !== 'katalog') {
      setSelectedMaterialId(null);
    }
    if (pageId === 'video') {
      setSelectedVideoId(null);
    }
    navigateBrowserUrl(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateAdmin = useCallback((pageId) => {
    const nextPath = ADMIN_PAGE_PATHS[pageId] || '/admin';
    setAdminPage(pageId);
    navigateBrowserUrl(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLogin = (role, email) => {
    if (loadingTimerRef.current) {
      clearTimeout(loadingTimerRef.current);
    }

    setUserRole(role);
    setUserEmail(email);
    saveSession(role, email);
    setAuthScreen('loading');

    loadingTimerRef.current = setTimeout(() => {
      loadingTimerRef.current = null;
      if (role === 'admin') {
        setAdminPage('dasbor');
        navigateBrowserUrl('/admin', true);
      } else {
        setActivePage('beranda');
        setSelectedMaterialId(null);
        navigateBrowserUrl('/', true);
      }
      setAuthScreen('app');
      window.scrollTo({ top: 0 });
    }, LOGIN_LOADING_MS);
  };

  const handleLogout = () => {
    if (loadingTimerRef.current) {
      clearTimeout(loadingTimerRef.current);
      loadingTimerRef.current = null;
    }
    clearSession();
    setSelectedMaterialId(null);
    setAuthScreen('logout');
    navigateBrowserUrl('/logout');
    window.scrollTo({ top: 0 });
  };

  const handleBackToLogin = (preferredRole) => {
    setLoginPreferredRole(preferredRole || userRole);
    setAuthScreen('login');
    navigateBrowserUrl('/login');
    window.scrollTo({ top: 0 });
  };

  const handleToggleBookmark = (id) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSearchKatalog = (query) => {
    setKatalogSearchQuery(query);
    setSelectedMaterialId(null);
    navigateStudent('katalog');
  };

  const handleAskTutor = (prompt) => {
    if (prompt) {
      setPendingTutorPrompt(prompt);
    }
    navigateStudent('tutor');
  };

  const handleSelectCatalogMaterial = useCallback((materialId) => {
    setActivePage('katalog');
    setSelectedMaterialId(materialId);
    if (materialId) {
      navigateBrowserUrl(`/katalog?materi=${encodeURIComponent(materialId)}`);
    } else {
      navigateBrowserUrl('/katalog');
    }
  }, []);

  const handleCloseCatalogMaterial = useCallback(() => {
    setSelectedMaterialId(null);
    navigateBrowserUrl('/katalog', true);
  }, []);

  const handleSelectVideo = useCallback((videoId) => {
    setSelectedVideoId(videoId);
    setActivePage('video');
    navigateBrowserUrl(`/video-tutorial?video=${encodeURIComponent(videoId)}`);
  }, []);

  const handleCloseVideo = useCallback(() => {
    setSelectedVideoId(null);
    setActivePage('video');
    navigateBrowserUrl('/video-tutorial');
  }, []);

  const handleOpenMaterial = (material) => {
    if (material.format === 'Video Tutorial') {
      handleSelectVideo(material.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setKatalogSearchQuery('');
      handleSelectCatalogMaterial(material.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (authScreen === 'login') {
    return <LoginPage initialRole={loginPreferredRole} onLogin={handleLogin} />;
  }

  if (authScreen === 'loading') {
    return <LoginLoadingScreen role={userRole} email={userEmail} />;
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
        onNavigate={navigateAdmin}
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
        onNavigate={navigateStudent}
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
          onNavigate={navigateStudent}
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
          onNavigate={navigateStudent}
          onAskTutor={handleAskTutor}
          selectedMaterialId={selectedMaterialId}
          onSelectMaterial={handleSelectCatalogMaterial}
          onCloseMaterial={handleCloseCatalogMaterial}
        />
      )}

      {activePage === 'video' && (
        <VideoTutorialPage
          selectedVideoId={selectedVideoId}
          onSelectVideo={handleSelectVideo}
          onCloseVideo={handleCloseVideo}
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
          onNavigate={navigateStudent}
          onAskTutor={handleAskTutor}
          onOpenCatalogMaterial={(materialId) => {
            setKatalogSearchQuery('');
            handleSelectCatalogMaterial(materialId);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {activePage === 'tutor' && (
        <SmartTutorPage
          pendingPrompt={pendingTutorPrompt}
          onConsumePendingPrompt={() => setPendingTutorPrompt(undefined)}
          onNavigate={navigateStudent}
        />
      )}

      {activePage === 'koleksi' && (
        <KoleksiPage
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
          onNavigate={navigateStudent}
        />
      )}
    </div>
  );
}
