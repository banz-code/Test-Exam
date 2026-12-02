const firstYearSecondSemesterSchedule = [
  {
    course: 'CMSC 126',
    section: 'G-2L',
    days: ['Th'],
    dayLabel: 'Th',
    start: 10 * 60,
    end: 13 * 60,
    time: '10:00 AM–1:00 PM',
  },
  {
    course: 'CMSC 126',
    section: 'G',
    days: ['T', 'Th'],
    dayLabel: 'TTh',
    start: 16 * 60,
    end: 17 * 60,
    time: '4:00–5:00 PM',
  },
  {
    course: 'CMSC 130',
    section: 'B-1L',
    days: ['T'],
    dayLabel: 'T',
    start: 10 * 60,
    end: 13 * 60,
    time: '10:00 AM–1:00 PM',
  },
  {
    course: 'CMSC 130',
    section: 'B',
    days: ['T', 'Th'],
    dayLabel: 'TTh',
    start: 9 * 60,
    end: 10 * 60,
    time: '9:00–10:00 AM',
  },
  {
    course: 'CMSC 28',
    section: 'O-3L',
    days: ['F'],
    dayLabel: 'F',
    start: 10 * 60,
    end: 13 * 60,
    time: '10:00 AM–1:00 PM',
  },
  {
    course: 'CMSC 28',
    section: 'O',
    days: ['W', 'F'],
    dayLabel: 'WF',
    start: 16 * 60,
    end: 17 * 60,
    time: '4:00–5:00 PM',
  },
  {
    course: 'CMSC 57',
    section: 'N',
    days: ['W', 'F'],
    dayLabel: 'WF',
    start: 14 * 60 + 30,
    end: 16 * 60,
    time: '2:30–4:00 PM',
  },
];

export const blockSchedules = [
  { id: '1BSCS-A', year: 'Year 1', courses: firstYearSecondSemesterSchedule },
  { id: '1BSCS-B', year: 'Year 1', courses: firstYearSecondSemesterSchedule },
];

export const peCourseNames = {
  'PE 2 BT': 'Badminton',
  'PE 2 INT': 'Interval Training',
  'PE 2 JU': 'Judo',
  'PE 2 PB': 'Pickleball',
  'PE 2 PFD': 'Philippine Folk Dance',
  'PE 2 PG': 'Philippine Games',
  'PE 2 SD': 'Basic Social Dance',
  'PE 2 TR': 'Touch Rugby',
  'PE 2 TT': 'Table Tennis',
  'PE 2 VB': 'Basic Volleyball',
  'PE 2 WT': 'Weight Training',
};

export const peSections = [
  { id: 'arnis-qr', course: 'PE 2 Arnis', section: 'QR', days: ['M'], dayLabel: 'M', start: 8 * 60, end: 10 * 60, time: '8:00–10:00 AM', capacity: 25, enrolled: 25 },
  { id: 'arnis-i', course: 'PE 2 Arnis', section: 'I', days: ['W', 'F'], dayLabel: 'WF', start: 7 * 60, end: 8 * 60, time: '7:00–8:00 AM', capacity: 25, enrolled: 3 },
  { id: 'arnis-j', course: 'PE 2 Arnis', section: 'J', days: ['W', 'F'], dayLabel: 'WF', start: 8 * 60, end: 9 * 60, time: '8:00–9:00 AM', capacity: 25, enrolled: 0 },
  { id: 'bt-v', course: 'PE 2 BT', section: 'V', days: ['M'], dayLabel: 'M', start: 15 * 60, end: 17 * 60, time: '3:00–5:00 PM', capacity: 25, enrolled: 25 },
  { id: 'bt-uv', course: 'PE 2 BT', section: 'UV', days: ['M'], dayLabel: 'M', start: 13 * 60, end: 15 * 60, time: '1:00–3:00 PM', capacity: 25, enrolled: 25 },
  { id: 'bt-j', course: 'PE 2 BT', section: 'J', days: ['W', 'F'], dayLabel: 'WF', start: 9 * 60, end: 10 * 60, time: '9:00–10:00 AM', capacity: 25, enrolled: 16 },
  { id: 'int-n', course: 'PE 2 INT', section: 'N', days: ['W', 'F'], dayLabel: 'WF', start: 15 * 60, end: 17 * 60, time: '3:00–5:00 PM', capacity: 25, enrolled: 1 },
  { id: 'ju-ij', course: 'PE 2 JU', section: 'IJ', days: ['W', 'F'], dayLabel: 'WF', start: 7 * 60, end: 9 * 60, time: '7:00–9:00 AM', capacity: 25, enrolled: 5 },
  { id: 'ju-g2', course: 'PE 2 JU', section: 'G-2', days: ['T'], dayLabel: 'T', start: 16 * 60, end: 18 * 60, time: '4:00–6:00 PM', capacity: 25, enrolled: 8 },
  { id: 'ju-g1', course: 'PE 2 JU', section: 'G-1', days: ['Th'], dayLabel: 'Th', start: 16 * 60, end: 18 * 60, time: '4:00–6:00 PM', capacity: 25, enrolled: 0 },
  { id: 'pb-a', course: 'PE 2 PB', section: 'A', days: ['T', 'Th'], dayLabel: 'TTh', start: 7 * 60, end: 8 * 60, time: '7:00–8:00 AM', capacity: 25, enrolled: 10 },
  { id: 'pb-ab', course: 'PE 2 PB', section: 'AB', days: ['T', 'Th'], dayLabel: 'TTh', start: 8 * 60, end: 9 * 60, time: '8:00–9:00 AM', capacity: 25, enrolled: 6 },
  { id: 'pb-g', course: 'PE 2 PB', section: 'G', days: ['T', 'Th'], dayLabel: 'TTh', start: 16 * 60, end: 17 * 60, time: '4:00–5:00 PM', capacity: 25, enrolled: 25 },
  { id: 'pb-v', course: 'PE 2 PB', section: 'V', days: ['W', 'F'], dayLabel: 'WF', start: 7 * 60, end: 9 * 60, time: '7:00–9:00 AM', capacity: 25, enrolled: 6 },
  { id: 'pb-ij', course: 'PE 2 PB', section: 'IJ', days: ['W', 'F'], dayLabel: 'WF', start: 8 * 60, end: 9 * 60, time: '8:00–9:00 AM', capacity: 25, enrolled: 0 },
  { id: 'pfd-uv', course: 'PE 2 PFD', section: 'UV', days: ['M'], dayLabel: 'M', start: 13 * 60, end: 15 * 60, time: '1:00–3:00 PM', capacity: 25, enrolled: 4 },
  { id: 'pfd-st', course: 'PE 2 PFD', section: 'ST', days: ['M'], dayLabel: 'M', start: 10 * 60, end: 12 * 60, time: '10:00 AM–12:00 NN', capacity: 25, enrolled: 22 },
  { id: 'pfd-qr', course: 'PE 2 PFD', section: 'QR', days: ['M'], dayLabel: 'M', start: 8 * 60, end: 10 * 60, time: '8:00–10:00 AM', capacity: 25, enrolled: 13 },
  { id: 'pg-o', course: 'PE 2 PG', section: 'O', days: ['W', 'F'], dayLabel: 'WF', start: 16 * 60, end: 17 * 60, time: '4:00–5:00 PM', capacity: 25, enrolled: 10 },
  { id: 'pg-g', course: 'PE 2 PG', section: 'G', days: ['T', 'Th'], dayLabel: 'TTh', start: 16 * 60, end: 17 * 60, time: '4:00–5:00 PM', capacity: 25, enrolled: 19 },
  { id: 'sd-st', course: 'PE 2 SD', section: 'ST', days: ['M'], dayLabel: 'M', start: 10 * 60, end: 12 * 60, time: '10:00 AM–12:00 NN', capacity: 25, enrolled: 14 },
  { id: 'tr-qr', course: 'PE 2 TR', section: 'QR', days: ['M'], dayLabel: 'M', start: 7 * 60, end: 9 * 60, time: '7:00–9:00 AM', capacity: 25, enrolled: 0 },
  { id: 'tt-st', course: 'PE 2 TT', section: 'ST', days: ['M'], dayLabel: 'M', start: 10 * 60, end: 12 * 60, time: '10:00 AM–12:00 NN', capacity: 25, enrolled: 12 },
  { id: 'tt-uv', course: 'PE 2 TT', section: 'UV', days: ['M'], dayLabel: 'M', start: 13 * 60, end: 15 * 60, time: '1:00–3:00 PM', capacity: 25, enrolled: 14 },
  { id: 'tt-qr', course: 'PE 2 TT', section: 'QR', days: ['M'], dayLabel: 'M', start: 8 * 60, end: 10 * 60, time: '8:00–10:00 AM', capacity: 25, enrolled: 20 },
  { id: 'vb-b', course: 'PE 2 VB', section: 'B', days: ['T', 'Th'], dayLabel: 'TTh', start: 8 * 60, end: 9 * 60, time: '8:00–9:00 AM', capacity: 25, enrolled: 14 },
  { id: 'vb-a', course: 'PE 2 VB', section: 'A', days: ['T', 'Th'], dayLabel: 'TTh', start: 7 * 60, end: 8 * 60, time: '7:00–8:00 AM', capacity: 25, enrolled: 4 },
  { id: 'wt-b', course: 'PE 2 WT', section: 'B', days: ['T', 'Th'], dayLabel: 'TTh', start: 7 * 60 + 30, end: 8 * 60 + 30, time: '7:30–8:30 AM', capacity: 25, enrolled: 10 },
  { id: 'wt-l', course: 'PE 2 WT', section: 'L', days: ['W', 'F'], dayLabel: 'WF', start: 11 * 60, end: 12 * 60, time: '11:00 AM–12:00 NN', capacity: 25, enrolled: 0 },
  { id: 'wt-k', course: 'PE 2 WT', section: 'K', days: ['W', 'F'], dayLabel: 'WF', start: 10 * 60, end: 11 * 60, time: '10:00–11:00 AM', capacity: 25, enrolled: 2 },
  { id: 'basketball-st', course: 'PE 2 Basketball', section: 'ST', days: ['M'], dayLabel: 'M', start: 10 * 60, end: 12 * 60, time: '10:00 AM–12:00 NN', capacity: 25, enrolled: 6 },
];

export const nstpSections = [
  {
    id: 'nstp-2-esfs-3',
    course: 'NSTP 2-CWTS DHK',
    section: 'ESFS-3',
    days: ['S'],
    dayLabel: 'Saturday',
    start: 13 * 60,
    end: 16 * 60,
    time: '1:00–4:00 PM',
  },
];

export const getRegisteredSchedule = (registration, year) => {
  const selectedBlock = blockSchedules.find((block) => (
    block.id === registration?.blockId && block.year === year
  ));
  const selectedPE = peSections.find((section) => section.id === registration?.peSectionId);
  const selectedNSTP = nstpSections.find((section) => section.id === registration?.nstpSectionId);
  const peConflictsWithBlock = selectedBlock && selectedPE && selectedBlock.courses.some((course) => (
    course.days.some((day) => selectedPE.days.includes(day))
    && selectedPE.start < course.end
    && course.start < selectedPE.end
  ));

  if (
    !selectedBlock
    || !selectedPE
    || selectedPE.enrolled >= selectedPE.capacity
    || peConflictsWithBlock
    || (year === 'Year 1' && !selectedNSTP)
  ) {
    return { block: null, courses: [] };
  }

  return {
    block: selectedBlock,
    courses: [
      ...selectedBlock.courses.map((course) => ({ ...course, scheduleType: 'Block course' })),
      {
        ...selectedPE,
        course: peCourseNames[selectedPE.course]
          ? `${selectedPE.course} (${peCourseNames[selectedPE.course]})`
          : selectedPE.course,
        scheduleType: 'PE selection',
      },
      ...(year === 'Year 1'
        ? [{ ...selectedNSTP, scheduleType: 'NSTP selection' }]
        : []),
    ],
  };
};
