import { NavLink } from 'react-router-dom';
import { useTranslation } from '../context/TranslationContext.jsx';

const TabBar = ({ onMore }) => {
  const { translate } = useTranslation();

  return (
    <nav className="tab-bar" aria-label={translate('Quick navigation')}>
      <NavLink to="/dashboard" aria-label={translate('Dashboard')}>{translate('Home')}</NavLink>
      <NavLink to="/class-schedule" aria-label={translate('Class Schedule')}>{translate('Schedule')}</NavLink>
      <NavLink to="/grades">{translate('Grades')}</NavLink>
      <NavLink to="/fees" aria-label={translate('Fees & Documents')}>{translate('Fees')}</NavLink>
      <button type="button" onClick={onMore}>{translate('More')}</button>
    </nav>
  );
};

export default TabBar;
