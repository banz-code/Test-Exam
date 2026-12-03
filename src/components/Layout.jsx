import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import TabBar from './TabBar';
import Footer from './Footer';
import LoadingScreen from './LoadingScreen';
import HelpWidget from './Help';
import { useTranslation } from '../context/TranslationContext.jsx';

const PAGE_TRANSITION_DURATION_MS = 1500;
const PAGE_ENTRY_DURATION_MS = 480;
const LOGOUT_TRANSITION_DURATION_MS = 1200;

const Layout = ({ onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 767px)').matches);
  const [helpOpen, setHelpOpen] = useState(false);
  const [isPageTransitioning, setIsPageTransitioning] = useState(false);
  const [isPageEntering, setIsPageEntering] = useState(true);
  const [logoutConfirmationOpen, setLogoutConfirmationOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const location = useLocation();
  const previousPath = useRef(null);
  const logoutDialogRef = useRef(null);
  const { translate } = useTranslation();

  useLayoutEffect(() => {
    if (previousPath.current === null) {
      previousPath.current = location.pathname;
      return undefined;
    }

    if (previousPath.current === location.pathname) return undefined;
    previousPath.current = location.pathname;
    setIsPageEntering(false);
    setIsPageTransitioning(true);

    let pageEntryTimer;
    const timer = window.setTimeout(() => {
      setIsPageTransitioning(false);
      setIsPageEntering(true);
      pageEntryTimer = window.setTimeout(
        () => setIsPageEntering(false),
        PAGE_ENTRY_DURATION_MS,
      );
    }, PAGE_TRANSITION_DURATION_MS);

    return () => {
      window.clearTimeout(timer);
      if (pageEntryTimer !== undefined) window.clearTimeout(pageEntryTimer);
    };
  }, [location.pathname]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsPageEntering(false), PAGE_ENTRY_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const dialog = logoutDialogRef.current;
    if (!dialog) return;

    if (logoutConfirmationOpen && !dialog.open) dialog.showModal();
    if (!logoutConfirmationOpen && dialog.open) dialog.close();
  }, [logoutConfirmationOpen]);

  useEffect(() => {
    if (!isLoggingOut) return undefined;

    const timer = window.setTimeout(() => onLogout?.(), LOGOUT_TRANSITION_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [isLoggingOut, onLogout]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const updateViewport = () => setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  useEffect(() => {
    const heading = document.querySelector('main h1');
    heading?.focus();
  }, [location.pathname]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setSidebarOpen(false);
        if (!isMobile) setSidebarCollapsed(true);
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isMobile]);

  const toggleNavigation = () => {
    if (isMobile) {
      setSidebarOpen((open) => !open);
      return;
    }
    setSidebarCollapsed((collapsed) => !collapsed);
  };

  const requestLogout = () => {
    setSidebarOpen(false);
    setLogoutConfirmationOpen(true);
  };

  const confirmLogout = () => {
    logoutDialogRef.current?.close();
    setLogoutConfirmationOpen(false);
    setIsLoggingOut(true);
  };

  return (
    <div
      className={`portal-shell${sidebarCollapsed ? ' nav-collapsed' : ''}${sidebarOpen ? ' nav-open' : ''}`}
      style={{ '--campus-background-image': `url("${import.meta.env.BASE_URL}img/UP-Min-Admin.png")` }}
    >
      <Header
        onMenu={toggleNavigation}
        menuExpanded={isMobile ? sidebarOpen : !sidebarCollapsed}
      />
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={requestLogout}
        onHelp={() => setHelpOpen(true)}
      />
      <main id="main-content" className={`portal-main${isPageEntering ? ' portal-main--entering' : ''}`}>
        <Outlet />
      </main>
      <TabBar onMore={() => setSidebarOpen(true)} />
      <Footer />
      <HelpWidget
        isOpen={helpOpen}
        onOpen={() => setHelpOpen(true)}
        onClose={() => setHelpOpen(false)}
        showFloatingButton={!isMobile}
      />
      {isPageTransitioning && (
        <LoadingScreen variant="transition" duration={PAGE_TRANSITION_DURATION_MS} />
      )}
      <dialog
        ref={logoutDialogRef}
        className="logout-confirmation"
        aria-labelledby="logout-confirmation-title"
        onCancel={() => setLogoutConfirmationOpen(false)}
        onClose={() => setLogoutConfirmationOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setLogoutConfirmationOpen(false);
        }}
      >
        <div className="logout-confirmation-content">
          <span className="logout-confirmation-baybayin" lang="tl" aria-hidden="true">ᜂᜉ</span>
          <p className="logout-confirmation-kicker">KAPLAG · UP MINDANAO</p>
          <h2 id="logout-confirmation-title">{translate('Confirm sign out')}</h2>
          <p>{translate('Are you sure you want to log out of KAPLAG?')}</p>
          <div className="logout-confirmation-actions">
            <button
              type="button"
              className="btn btn-outline-secondary"
              autoFocus
              onClick={() => setLogoutConfirmationOpen(false)}
            >
              {translate('Stay signed in')}
            </button>
            <button type="button" className="btn btn-primary" onClick={confirmLogout}>
              {translate('Logout')}
            </button>
          </div>
        </div>
      </dialog>
      {isLoggingOut && (
        <LoadingScreen variant="logout" duration={LOGOUT_TRANSITION_DURATION_MS} />
      )}
    </div>
  );
};

export default Layout;
