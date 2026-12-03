import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const baybayinMarks = [
  { text: 'ᜃᜉ᜔ᜎᜄ', meaning: 'KAPLAG' },
  { text: 'ᜋᜒᜈ᜔ᜇᜈᜂ', meaning: 'Mindanao' },
  { text: 'ᜀᜋᜓᜋ', meaning: 'Amuma' },
  { text: 'ᜂᜉ', meaning: 'UP' },
];

export function ErrorPage({
  code = '404',
  title = 'This page is out of the map',
  description = 'The page you were looking for may have moved, or the link may be incorrect.',
  authenticated = false,
  runtimeError = false,
}) {
  const [navigationOpen, setNavigationOpen] = useState(false);

  useEffect(() => {
    document.title = `${code} — ${title} | KAPLAG`;
    window.scrollTo(0, 0);

    const handlePointerMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 14;
      const y = (event.clientY / window.innerHeight - 0.5) * 14;
      document.documentElement.style.setProperty('--error-pointer-x', `${x}px`);
      document.documentElement.style.setProperty('--error-pointer-y', `${y}px`);
    };

    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [code, title]);

  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      const base = import.meta.env.BASE_URL || '/';
      window.location.assign(`${base}${authenticated ? 'dashboard' : 'login'}`);
    }
  };

  const goHome = () => {
    const base = import.meta.env.BASE_URL || '/';
    window.location.assign(`${base}${authenticated ? 'dashboard' : 'login'}`);
  };

  const reload = () => window.location.reload();

  return (
    <main className="kaplag-error-page">
      <div className="kaplag-error-pattern" aria-hidden="true">
        {baybayinMarks.map((mark, index) => (
          <span
            key={`${mark.text}-${index}`}
            className={`kaplag-error-baybayin kaplag-error-baybayin-${index + 1}`}
            title={mark.meaning}
          >
            {mark.text}
          </span>
        ))}
      </div>

      <section className="kaplag-error-card" aria-labelledby="kaplag-error-title">
        <header className="kaplag-error-brand">
          <img src={`${import.meta.env.BASE_URL}img/Logo.png`} alt="University of the Philippines seal" />
          <div>
            <strong>KAPLAG</strong>
            <span>UP Mindanao · Student Portal</span>
          </div>
          <div className="kaplag-error-navigation">
            <button
              type="button"
              className="kaplag-error-menu-toggle"
              aria-label={navigationOpen ? 'Close portal navigation' : 'Open portal navigation'}
              aria-expanded={navigationOpen}
              aria-controls="kaplag-error-navigation-menu"
              onClick={() => setNavigationOpen((open) => !open)}
            >
              <span aria-hidden="true"><i /><i /><i /></span>
              <span>Menu</span>
            </button>
            {navigationOpen && (
              <nav
                id="kaplag-error-navigation-menu"
                className="kaplag-error-navigation-menu"
                aria-label="Portal navigation"
              >
                {[
                  ['Dashboard', '/dashboard'],
                  ['Registration', '/registration'],
                  ['Class Schedule', '/class-schedule'],
                  ['Grades', '/grades'],
                  ['Fees & Documents', '/fees'],
                  ['Announcements', '/announcements'],
                  ['School Facilities', '/school-facility'],
                  ['Student Housing', '/student-housing'],
                ].map(([label, path]) => (
                  <Link key={path} to={path} onClick={() => setNavigationOpen(false)}>
                    <span lang="tl" aria-hidden="true">ᜀᜋᜓᜋ</span>
                    {label}
                  </Link>
                ))}
              </nav>
            )}
          </div>
        </header>

        <div className="kaplag-error-visual" aria-hidden="true">
          <div className="kaplag-error-orbit kaplag-error-orbit-one" />
          <div className="kaplag-error-orbit kaplag-error-orbit-two" />
          <div className="kaplag-error-seal">
            <span className="kaplag-error-seal-baybayin">ᜂᜉ</span>
            <span className="kaplag-error-code">{code}</span>
          </div>
        </div>

        <div className="kaplag-error-copy">
          <p className="kaplag-error-kicker">
            {runtimeError ? 'An unexpected system interruption' : 'A path worth finding'}
          </p>
          <h1 id="kaplag-error-title">{title}</h1>
          <p>{description}</p>
          <aside className="kaplag-error-definition" aria-labelledby="kaplag-error-definition-title">
            <span className="kaplag-error-definition-baybayin" lang="tl" aria-hidden="true">ᜃᜉ᜔ᜎᜄ</span>
            <div>
              <p className="kaplag-error-definition-label">KAPLAG · Cebuano</p>
              <h2 id="kaplag-error-definition-title">To discover; to come across.</h2>
              <p>The name reflects a student portal for finding your way through UP Mindanao.</p>
            </div>
          </aside>
          {window.location.pathname !== '/' && (
            <p className="kaplag-error-path">
              <span>Requested path</span>
              <code>{window.location.pathname}</code>
            </p>
          )}
          <div className="kaplag-error-actions">
            <button type="button" className="kaplag-error-button kaplag-error-button-primary" onClick={goHome}>
              {authenticated ? 'Back to Dashboard' : 'Go to Sign In'}
            </button>
            <button type="button" className="kaplag-error-button" onClick={goBack}>
              Previous Page
            </button>
            {runtimeError && (
              <button type="button" className="kaplag-error-button" onClick={reload}>
                Reload
              </button>
            )}
          </div>
        </div>

        <footer className="kaplag-error-footer">
          <span aria-hidden="true">ᜋᜒᜈ᜔ᜇᜈᜂ</span>
          <p><strong>Honor · Excellence · Service</strong><br />University of the Philippines Mindanao</p>
        </footer>
      </section>
    </main>
  );
}

export default ErrorPage;
