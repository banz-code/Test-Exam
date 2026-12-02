const calendarNoticeDate = '2026-03-19';
const calendarOffice = 'Proposed AY 2026–2027 Academic Calendar';
const calendarStatus = 'These dates come from the proposed calendar and remain subject to Board of Regents approval. Confirm updates with the University Registrar.';

export const announcements = [
  {
    id: 'calendar-first-semester-classes-end',
    category: 'info',
    categoryLabel: 'ANNOUNCEMENT',
    date: calendarNoticeDate,
    title: 'First-semester classes end',
    text: `The proposed calendar lists December 5, 2026 as the last day of First Semester classes. ${calendarStatus}`,
    office: calendarOffice,
    actionRequired: false,
  },
  {
    id: 'calendar-first-semester-exams',
    category: 'info',
    categoryLabel: 'ANNOUNCEMENT',
    date: calendarNoticeDate,
    title: 'First-semester final examinations',
    text: `The proposed calendar lists December 9–16, 2026 for First Semester final examinations. ${calendarStatus}`,
    office: calendarOffice,
    actionRequired: false,
  },
  {
    id: 'calendar-first-semester-grades',
    category: 'info',
    categoryLabel: 'ANNOUNCEMENT',
    date: calendarNoticeDate,
    title: 'First-semester grade submission',
    text: `The proposed calendar lists December 23, 2026 as the deadline for grades to be submitted in CSRS. This prototype does not receive or display official grades. ${calendarStatus}`,
    office: calendarOffice,
    actionRequired: false,
  },
  {
    id: 'calendar-first-year-registration',
    category: 'info',
    categoryLabel: 'ANNOUNCEMENT',
    date: calendarNoticeDate,
    title: 'First-year second-semester registration',
    text: `The proposed calendar lists January 11, 2027 for general registration for first-year students. The registration page in this prototype does not submit enrollment to SAIS. ${calendarStatus}`,
    office: calendarOffice,
    actionRequired: false,
  },
  {
    id: 'calendar-second-semester-classes',
    category: 'info',
    categoryLabel: 'ANNOUNCEMENT',
    date: calendarNoticeDate,
    title: 'Second-semester classes begin',
    text: `The proposed calendar lists January 18, 2027 as the first day of Second Semester classes. ${calendarStatus}`,
    office: calendarOffice,
    actionRequired: false,
  },
  {
    id: 'calendar-second-semester-drop-deadline',
    category: 'info',
    categoryLabel: 'ANNOUNCEMENT',
    date: calendarNoticeDate,
    title: 'Second-semester course-dropping deadline',
    text: `The proposed calendar lists April 15, 2027 as the deadline for dropping subjects in Second Semester. ${calendarStatus}`,
    office: calendarOffice,
    actionRequired: false,
  },
  {
    id: 'calendar-second-semester-loa-deadline',
    category: 'info',
    categoryLabel: 'ANNOUNCEMENT',
    date: calendarNoticeDate,
    title: 'Second-semester leave-of-absence deadline',
    text: `The proposed calendar lists April 26, 2027 as the deadline for filing a Leave of Absence in Second Semester. ${calendarStatus}`,
    office: calendarOffice,
    actionRequired: false,
  },
];

export const getAnnouncementsByCategory = (category) => announcements.filter((item) => item.category === category);

export const getUrgentAnnouncements = () => getAnnouncementsByCategory('urgent');
export const getActionAnnouncements = () => getAnnouncementsByCategory('action');
export const getInfoAnnouncements = () => getAnnouncementsByCategory('info');

export const getAllAnnouncements = () => [...announcements];

export const getRecentAnnouncements = (limit = 5) => (
  [...announcements]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit)
);
