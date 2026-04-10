import { useState, useCallback } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import styles from './Layout.module.css';

const navItems = [
  { to: '/', label: 'Дашборд', icon: '⊞' },
  { to: '/history', label: 'История', icon: '⊟' },
  { to: '/compare', label: 'Сравнение', icon: '⊜' },
];

const pageTitles: Record<string, string> = {
  '/': 'Дашборд',
  '/history': 'История метрик',
  '/compare': 'Сравнение URL',
};

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const closeSidebar = useCallback(() => setSidebarOpen(false), []);
  const toggleSidebar = useCallback(() => setSidebarOpen((prev) => !prev), []);

  const title = pageTitles[location.pathname] ?? 'Pulseboard';

  return (
    <div className={styles.layout}>
      <a href="#main-content" className="skip-link">
        Перейти к основному содержимому
      </a>

      <aside
        className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}
        aria-label="Основная навигация"
      >
        <div className={styles.logo}>
          <svg className={styles.logoIcon} viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="14" fill="currentColor" />
            <path d="M10 20 L16 8 L22 20 Z" fill="white" opacity="0.9" />
          </svg>
          Pulseboard
        </div>
        <nav className={styles.nav} role="navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
              onClick={closeSidebar}
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {sidebarOpen && (
        <div
          className={styles.overlay}
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      <div className={styles.main}>
        <header className={styles.header}>
          <button
            className={styles.menuButton}
            onClick={toggleSidebar}
            aria-label={sidebarOpen ? 'Закрыть меню навигации' : 'Открыть меню навигации'}
            aria-expanded={sidebarOpen}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <h1 className={styles.headerTitle}>{title}</h1>
          <div />
        </header>
        <main id="main-content" className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
