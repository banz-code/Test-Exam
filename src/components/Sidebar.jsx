import { NavLink } from 'react-router-dom';
import { useTranslation } from '../context/TranslationContext.jsx';

const mainLinks = [
  ['Dashboard', '/dashboard'],
  ['Registration', '/registration'],
  ['Class Schedule', '/class-schedule'],
  ['Grades', '/grades'],
  ['Fees & Documents', '/fees'],
  ['Prospectus', '/prospectus'],
  ['Announcements', '/announcements'],
  ['Student Information', '/student-information'],
];

const moreLinks = [
  ['Evaluations', '/evaluations'],
  ['School Facilities', '/school-facility'],
  ['Student Housing', '/student-housing'],
  ['UP Privacy Notice', '/privacy'],
  ['Error Page', '/error-page'],
];

const Sidebar = ({ open, onClose, onLogout, onHelp }) => {
  const { translate } = useTranslation();

  return (
    <>
      {open && <button type="button" className="sidebar-backdrop" onClick={onClose} aria-label={translate('Close navigation')} />}
      <aside id="primary-navigation" className={`portal-sidebar ${open ? 'open' : ''}`} aria-label="Main navigation">
        <nav>
          {mainLinks.map(([label, to]) => (
            <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => isActive ? 'active' : ''}>{translate(label)}</NavLink>
          ))}
          <details>
            <summary>{translate('More')}</summary>
            {moreLinks.map(([label, to]) => (
              <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => isActive ? 'active' : ''}>{translate(label)}</NavLink>
            ))}
          </details>
          <button type="button" className="mobile-help-link" onClick={() => {
            onClose();
            onHelp();
          }}>
            {translate('Help & Support')}
          </button>
        </nav>
        <button type="button" className="logout-link" onClick={onLogout}>{translate('Logout')}</button>
      </aside>
    </>
  );
};

export default Sidebar;
