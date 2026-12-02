import { useState } from 'react';
import { Link } from 'react-router-dom';
import { student } from '../data/student';
import { gradeTerms } from '../data/grades';
import { getRegisteredSchedule } from '../data/registration';
import { announcements, getRecentAnnouncements } from '../data/announcements.js';
import { useTranslation } from '../context/TranslationContext.jsx';

const Dashboard = () => {
  const { translate } = useTranslation();
  const [selectedDay, setSelectedDay] = useState('Mon');
  const recentAnnouncements = getRecentAnnouncements(5);
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dayKeys = { Mon: 'M', Tue: 'T', Wed: 'W', Thu: 'Th', Fri: 'F', Sat: 'S', Sun: 'Su' };
  const rawRegistration = sessionStorage.getItem('kaplag-registration');
  const registration = rawRegistration ? JSON.parse(rawRegistration) : null;
  const { courses: registeredCourses } = getRegisteredSchedule(registration, student.year);
  const selectedDaySchedule = registeredCourses.filter((course) => course.days.includes(dayKeys[selectedDay]));
  const nextClass = selectedDaySchedule[0];
  const completedCourses = gradeTerms.flatMap((term) => term.courses)
    .filter((course) => /^\d+(?:\.\d+)?$/.test(course.grade));
  const completedUnits = completedCourses.reduce((sum, course) => sum + course.units, 0);
  const weightedUnits = completedCourses.reduce((sum, course) => (
    sum + Number(course.grade) * course.units
  ), 0);
  const cumulativeGwa = completedUnits ? (weightedUnits / completedUnits).toFixed(2) : '—';
  const degreeProgress = student.programTotalUnits
    ? Math.min(100, Math.round((completedUnits / student.programTotalUnits) * 100))
    : 0;
  const handleNotificationsClick = () => {
    document.getElementById('dashboard-announcements')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    document.getElementById('announcements-title')?.focus({ preventScroll: true });
  };

  const categoryConfig = {
    // Colors updated for WCAG AA contrast (4.5:1 minimum)
    urgent: { label: translate('URGENT'), color: '#b3261e', icon: '🚨', bg: '#fef2f2', textColor: '#7f1d1d' },
    action: { label: translate('ACTION REQUIRED'), color: '#8a5b00', icon: '⚠️', bg: '#fefce8', textColor: '#713f00' },
    info: { label: translate('ANNOUNCEMENT'), color: '#014421', icon: '📢', bg: '#e8f5ed', textColor: '#013318' },
  };

  return (
    <>
      <section className="portal-card card-full dashboard-hero">
        <div>
          <h1 tabIndex="-1">{translate('Dashboard')}</h1>
          <p>{translate('Your term at a glance — classes, deadlines, and announcements.')}</p>
        </div>
        <button
          type="button"
          className="dashboard-notifications"
          aria-label={translate('Notifications')}
          aria-controls="dashboard-announcements"
          title={translate('View all announcements')}
          onClick={handleNotificationsClick}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.7 21a2 2 0 0 1-3.4 0" />
          </svg>
          <span>{translate('Notifications')}</span>
        </button>
      </section>

      <section className="portal-card greeting-card card-full dashboard-welcome">
        <div>
          <p className="welcome-kicker">{translate('Welcome back')}</p>
          <h2>{student.name}</h2>
          <p>{student.program} · {student.year} · {student.semester} {student.academicYear}</p>
        </div>
        <div className="student-summary" aria-label={`${translate('Student number')} ${student.studentNumber}`}>
          <span className="avatar" aria-hidden="true">VK</span>
          <span>
            <small>{translate('Student number')}</small>
            <strong>{student.studentNumber}</strong>
          </span>
        </div>
        <div className="dashboard-baybayin" role="img" aria-label="Mindanao written in Baybayin">
          <span className="baybayin-script" lang="tl">ᜋᜒᜈ᜔ᜇᜈᜂ</span>
        </div>
      </section>

      <nav className="dashboard-quick-links" aria-label={translate('Dashboard shortcuts')}>
        <Link to="/class-schedule">{translate('Class Schedule')}</Link>
        <Link to="/grades">{translate('Grades')}</Link>
        <Link to="/fees">{translate('Fees & Documents')}</Link>
        <Link to="/prospectus">{translate('Prospectus')}</Link>
      </nav>

      <section className="portal-card" aria-labelledby="classes-title">
        <h2 id="classes-title">{translate('Saved class schedule')} · {student.semester}</h2>
        <div className="day-tabs" role="group" aria-label={translate('Day of the week')}>
          {weekdays.map((day) => (
            <button
              key={day}
              type="button"
              aria-pressed={day === selectedDay}
              onClick={() => setSelectedDay(day)}
            >
              {day}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <p className="up-next">
            <strong>{translate('Up next:')}</strong>{' '}
            {nextClass
              ? `${nextClass.course} · ${nextClass.time} · ${translate('Section')} ${nextClass.section}`
              : registeredCourses.length
                ? translate('No classes scheduled for this day.')
                : translate('Save your registration to see your class schedule.')}
          </p>
          {selectedDaySchedule.length > 0 && (
            <ul className="portal-list">
              {selectedDaySchedule.map((item) => (
                <li key={`${item.course}-${item.section}`}>
                  <strong>{item.course}</strong> · {item.scheduleType}<br />
                  {item.time} · {translate('Section')} {item.section}
                </li>
              ))}
            </ul>
          )}
        </div>
        <Link className="card-link" to="/class-schedule">{translate('View full schedule')}</Link>
      </section>

      <section className="portal-card" aria-labelledby="attention-title">
        <h2 id="attention-title">{translate('Needs your attention')}</h2>
        <ul className="portal-list">
          <li><strong>Tuition and fee transparency</strong><br />Review government-funded school fees and request student documents.<br /><Link to="/fees">{translate('View fees & documents')}</Link></li>
          <li><strong>{translate('Current term registration')}</strong><br />{translate('Review your second-semester course plan. This prototype does not submit enrollment to SAIS.')}<br /><Link to="/registration">{translate('Review registration')}</Link></li>
          <li><strong>{translate('Previous semester grades')}</strong><br />{translate('Your first-semester grades are available in this demo profile.')}<br /><Link to="/grades">{translate('View grades')}</Link></li>
        </ul>
      </section>

      <section id="dashboard-announcements" className="portal-card announcements-card" aria-labelledby="announcements-title">
        <h2 id="announcements-title" tabIndex="-1">{translate('Announcements')} ({announcements.length})</h2>
        {recentAnnouncements.map((item) => {
          const config = categoryConfig[item.category];
          const cardStyle = { borderLeftColor: config.color, background: config.bg, color: config.textColor };
          const badgeStyle = { background: config.color, color: '#fff' };
          const buttonStyle = { background: config.color, color: '#fff' };
          const expiryStyle = { color: config.color };
          return (
            <article key={item.id} className={`announcement-card ${item.category}`} style={cardStyle}>
              <div className="announcement-header">
                <span className="announcement-badge" style={badgeStyle}>
                  {config.icon} {config.label}
                </span>
                <time className="announcement-date" dateTime={item.date} style={{ color: config.textColor }}>
                  {new Date(item.date).toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })}
                </time>
              </div>
              <h3 style={{ color: config.textColor }}>{item.title}</h3>
              <p style={{ color: config.textColor }}>{item.text}</p>
              <div className="announcement-footer">
                <span className="announcement-office" style={{ color: config.textColor }}>{item.office}</span>
                {item.actionRequired && item.actionLink && (
                  <Link to={item.actionLink} className="btn btn-sm announcement-action-btn" style={buttonStyle}>
                    {item.actionText || translate('View Details')}
                  </Link>
                )}
              </div>
              {item.expiryDate && (
                <div className="announcement-expiry" style={expiryStyle}>
                  ⏰ {translate('Deadline')}: {new Date(item.expiryDate).toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })}
                </div>
              )}
            </article>
          );
        })}
        <Link className="card-link" to="/announcements">{translate('View all announcements')}</Link>
      </section>

      <section className="portal-card progress-card" aria-labelledby="degree-title">
        <h2 id="degree-title">{translate('Completion of Degree')}</h2>
        <dl className="degree-list">
          <dt>{translate('Cumulative GWA')}</dt><dd>{cumulativeGwa}</dd>
          <dt>{translate('Completed units')}</dt><dd>{completedUnits}</dd>
          <dt>{translate('Degree progress')}</dt>
          <dd>
            <div
              className="progress progress-custom"
              role="progressbar"
              aria-label={translate('Degree progress')}
              aria-valuenow={degreeProgress}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div className="progress-bar" style={{ width: `${degreeProgress}%` }} />
            </div>
            <span>{completedUnits} of {student.programTotalUnits} units ({degreeProgress}%)</span>
          </dd>
        </dl>
      </section>
    </>
  );
};

export default Dashboard;
