import { useState, useCallback } from 'react';
import { useTranslation } from '../context/TranslationContext.jsx';
import { facilities as campusFacilities } from '../data/campusFacilities.js';

const TEACHER_CATEGORIES = [
  {
    key: 'instruction',
    label: 'Instruction & Delivery',
    criteria: [
      { key: 'subjectKnowledge', label: 'The instructor demonstrates strong knowledge of the subject matter.', short: 'Subject knowledge' },
      { key: 'clearExplanations', label: 'Course concepts are explained clearly and in an organized manner.', short: 'Clear explanations' },
      { key: 'teachingMethods', label: 'Teaching methods and examples support my understanding.', short: 'Teaching methods' },
    ],
  },
  {
    key: 'classroom',
    label: 'Classroom Environment & Management',
    criteria: [
      { key: 'inclusiveEnvironment', label: 'The instructor creates an inclusive and respectful classroom environment.', short: 'Inclusive environment' },
      { key: 'classTime', label: 'Class time is managed effectively and encourages participation.', short: 'Class management' },
    ],
  },
  {
    key: 'assessment',
    label: 'Assessment & Feedback',
    criteria: [
      { key: 'assessmentAlignment', label: 'Assessments align with the course learning objectives and content.', short: 'Assessment alignment' },
      { key: 'gradingFairness', label: 'Grading criteria are clear and applied fairly.', short: 'Fair grading' },
      { key: 'feedback', label: 'Feedback is constructive and returned in a timely manner.', short: 'Feedback' },
    ],
  },
  {
    key: 'communication',
    label: 'Communication & Professionalism',
    criteria: [
      { key: 'courseCommunication', label: 'The instructor communicates course expectations and updates clearly.', short: 'Communication' },
      { key: 'respectfulProfessionalism', label: 'The instructor treats students respectfully and is approachable for academic questions.', short: 'Professionalism' },
    ],
  },
];

const TEACHER_CRITERIA = TEACHER_CATEGORIES.flatMap(category =>
  category.criteria.map(criterion => ({ ...criterion, category: category.label }))
);

const LEGACY_TEACHER_CRITERIA = [
  { key: 'knowledge', label: 'Subject Knowledge & Expertise', short: 'Knowledge' },
  { key: 'teaching', label: 'Teaching Effectiveness & Clarity', short: 'Teaching' },
  { key: 'engagement', label: 'Student Engagement & Interaction', short: 'Engagement' },
  { key: 'availability', label: 'Availability for Consultation', short: 'Availability' },
  { key: 'fairness', label: 'Fairness in Grading & Assessment', short: 'Fairness' },
  { key: 'organization', label: 'Course Organization & Structure', short: 'Organization' },
];

const LEGACY_SERVICE_CRITERIA = [
  { key: 'responsiveness', short: 'Responsiveness' },
  { key: 'courtesy', short: 'Courtesy' },
  { key: 'knowledge', short: 'Knowledge' },
  { key: 'process', short: 'Process' },
  { key: 'accessibility', short: 'Accessibility' },
  { key: 'resolution', short: 'Resolution' },
];

const SERVICE_CATEGORIES = [
  {
    key: 'service-access',
    label: 'Access & Availability',
    criteria: [
      { key: 'serviceAvailability', label: 'This service is available at times and through channels that work for me.', short: 'Availability' },
      { key: 'serviceAccess', label: 'It is easy to access this service in person or online.', short: 'Access' },
      { key: 'serviceInstructions', label: 'The steps for requesting or receiving this service are clearly explained.', short: 'Clear steps' },
    ],
  },
  {
    key: 'service-staff',
    label: 'Staff & Communication',
    criteria: [
      { key: 'staffCourtesy', label: 'Staff treat me with courtesy and respect.', short: 'Courtesy' },
      { key: 'staffCommunication', label: 'Staff listen carefully and communicate clearly.', short: 'Communication' },
    ],
  },
  {
    key: 'service-process',
    label: 'Process & Efficiency',
    criteria: [
      { key: 'serviceTimeliness', label: 'Requests are handled within a reasonable amount of time.', short: 'Timeliness' },
      { key: 'serviceEfficiency', label: 'The steps and forms involved are straightforward and efficiently organized.', short: 'Efficiency' },
      { key: 'serviceUpdates', label: 'I receive clear updates about the status of my request.', short: 'Updates' },
    ],
  },
  {
    key: 'service-information',
    label: 'Information & Resolution',
    criteria: [
      { key: 'serviceInformation', label: 'The information provided is accurate and helpful.', short: 'Information' },
      { key: 'serviceResolution', label: 'My questions or concerns are addressed effectively.', short: 'Resolution' },
    ],
  },
];

const SERVICE_CRITERIA = SERVICE_CATEGORIES.flatMap(category =>
  category.criteria.map(criterion => ({ ...criterion, category: category.label }))
);

const LEGACY_FACILITY_SURVEY_CRITERIA = [
  { key: 'condition', label: 'Facility Condition & Maintenance' },
  { key: 'cleanliness', label: 'Cleanliness' },
  { key: 'accessibility', label: 'Accessibility' },
  { key: 'safety', label: 'Safety & Security' },
  { key: 'amenities', label: 'Equipment & Amenities' },
];

const PREVIOUS_FACILITY_SURVEY_CRITERIA = [
  { key: 'condition', short: 'Condition' },
  { key: 'cleanliness', short: 'Cleanliness' },
  { key: 'maintenanceResponse', short: 'Maintenance' },
  { key: 'accessibility', short: 'Accessibility' },
  { key: 'safety', short: 'Safety' },
  { key: 'wayfinding', short: 'Signage' },
  { key: 'amenities', short: 'Availability' },
  { key: 'equipmentCondition', short: 'Equipment' },
  { key: 'lighting', short: 'Lighting' },
  { key: 'ventilation', short: 'Comfort' },
];

const FACILITY_CATEGORIES = [
  {
    key: 'facility-condition',
    label: 'Condition & Cleanliness',
    criteria: [
      { key: 'condition', label: 'The facility structures and surfaces are in good repair.', short: 'Condition' },
      { key: 'cleanliness', label: 'The facility is clean and hygienic.', short: 'Cleanliness' },
      { key: 'maintenanceResponse', label: 'Maintenance concerns appear to be addressed promptly.', short: 'Maintenance' },
    ],
  },
  {
    key: 'facility-access',
    label: 'Accessibility & Layout',
    criteria: [
      { key: 'accessibility', label: 'The facility is easy to access and navigate for people with different mobility needs.', short: 'Accessibility' },
      { key: 'wayfinding', label: 'Signs make it easy to find and use areas in this facility.', short: 'Signage' },
      { key: 'facilityLayout', label: 'The layout makes it easy to move between areas of this facility.', short: 'Facility layout' },
    ],
  },
  {
    key: 'facility-amenities',
    label: 'Equipment & Amenities',
    criteria: [
      { key: 'amenities', label: 'The equipment and amenities I need are available.', short: 'Availability' },
      { key: 'equipmentCondition', label: 'The equipment and amenities are in good working condition.', short: 'Equipment' },
    ],
  },
  {
    key: 'facility-environment',
    label: 'Campus Environment',
    criteria: [
      { key: 'lighting', label: 'Lighting is adequate for the activities this facility is used for.', short: 'Lighting' },
      { key: 'ventilation', label: 'The facility has comfortable ventilation and temperature.', short: 'Comfort' },
    ],
  },
];

const FACILITY_SURVEY_CRITERIA = FACILITY_CATEGORIES.flatMap(category =>
  category.criteria.map(criterion => ({ ...criterion, category: category.label }))
);

const CAMPUS_SAFETY_CATEGORIES = [
  {
    key: 'campus-safety-movement',
    label: 'Campus Grounds & Movement',
    criteria: [
      { key: 'campusLighting', label: 'Campus walkways and outdoor areas are adequately lit when I use them.', short: 'Lighting' },
      { key: 'clearWalkways', label: 'Walkways and shared outdoor areas are clear and easy to move through.', short: 'Walkways' },
      { key: 'campusMovement', label: 'I feel safe traveling between campus locations during the times I am on campus.', short: 'Moving around campus' },
    ],
  },
  {
    key: 'campus-safety-access',
    label: 'Campus Access & Security',
    criteria: [
      { key: 'campusEntrances', label: 'Campus entrances and exits feel appropriately monitored.', short: 'Entrances and exits' },
      { key: 'securityPresence', label: 'Security personnel are visible and approachable when I need assistance.', short: 'Security assistance' },
      { key: 'campusAccess', label: 'Campus access procedures help me feel secure while entering and leaving.', short: 'Access procedures' },
    ],
  },
  {
    key: 'campus-safety-emergency',
    label: 'Emergency Preparedness',
    criteria: [
      { key: 'campusExits', label: 'Emergency exits and evacuation routes are clearly marked in campus spaces.', short: 'Emergency routes' },
      { key: 'campusGuidance', label: 'I know where to find campus emergency guidance or contacts.', short: 'Emergency guidance' },
    ],
  },
  {
    key: 'campus-safety-reporting',
    label: 'Reporting & Response',
    criteria: [
      { key: 'campusReporting', label: 'I know how to report a safety concern on campus.', short: 'Reporting concerns' },
      { key: 'campusFollowup', label: 'I feel my campus safety concerns would be taken seriously and addressed.', short: 'Concern follow-up' },
    ],
  },
];

const COLLEGE_SAFETY_CATEGORIES = [
  {
    key: 'college-safety-spaces',
    label: 'College Buildings & Movement',
    criteria: [
      { key: 'collegeLighting', label: 'College classrooms and common areas are adequately lit when in use.', short: 'Lighting' },
      { key: 'collegeWalkways', label: 'Hallways, stairs, and shared spaces in my college are clear and maintained.', short: 'Shared spaces' },
      { key: 'collegeMovement', label: 'I feel safe while using college buildings and shared spaces.', short: 'College spaces' },
    ],
  },
  {
    key: 'college-safety-access',
    label: 'Access & Supervision',
    criteria: [
      { key: 'collegeEntrances', label: 'Entrances to college buildings feel appropriately controlled.', short: 'Building access' },
      { key: 'collegeStaff', label: 'College staff are visible and approachable when safety assistance is needed.', short: 'College support' },
      { key: 'collegeVisitors', label: 'Visitors and after-hours access to college spaces are managed safely.', short: 'Visitor access' },
    ],
  },
  {
    key: 'college-safety-emergency',
    label: 'Emergency Preparedness',
    criteria: [
      { key: 'collegeExits', label: 'Emergency exits and evacuation routes in college spaces are clearly marked.', short: 'Emergency routes' },
      { key: 'collegeInstructions', label: 'Safety instructions for classes and college activities are clearly communicated.', short: 'Safety instructions' },
    ],
  },
  {
    key: 'college-safety-reporting',
    label: 'Reporting & Support',
    criteria: [
      { key: 'collegeReporting', label: 'I know how to report a safety concern involving my college.', short: 'Reporting concerns' },
      { key: 'collegeContact', label: 'I know whom to contact in my college if I need safety support.', short: 'Finding support' },
    ],
  },
];

const SAFETY_EVALUATIONS = [
  {
    id: 'campusSafety',
    tabLabel: 'Campus Safety Evaluation',
    title: 'Campus Safety Evaluation',
    description: 'Share feedback about safety across campus by answering 10 Likert-scale statements and two optional open-ended questions.',
    strengthsQuestion: 'What safety features or practices on campus help you feel secure?',
    improvementQuestion: 'What is one change that could improve safety across campus?',
    categories: CAMPUS_SAFETY_CATEGORIES,
  },
  {
    id: 'collegeSafety',
    tabLabel: 'College Safety Evaluation',
    title: 'College Safety Evaluation',
    description: 'Share feedback about safety in your college by answering 10 Likert-scale statements and two optional open-ended questions.',
    strengthsQuestion: 'What safety features or practices in your college help you feel secure?',
    improvementQuestion: 'What is one change that could improve safety in your college?',
    categories: COLLEGE_SAFETY_CATEGORIES,
  },
];

const SAFETY_CRITERIA = Object.fromEntries(SAFETY_EVALUATIONS.map(({ id, categories }) => [
  id,
  categories.flatMap(category => category.criteria),
]));

const loadSafetyEvaluations = () => {
  const saved = sessionStorage.getItem('kaplag-safety-evaluations');
  return saved ? JSON.parse(saved) : {};
};

const createSafetyDrafts = () => {
  const saved = loadSafetyEvaluations();
  return Object.fromEntries(SAFETY_EVALUATIONS.map(({ id }) => {
    const response = saved[id] || {};
    return [id, {
      ratings: response.ratings ?? {},
      strengths: response.strengths ?? '',
      improvement: response.improvement ?? '',
    }];
  }));
};

const withoutFacilitySafetyRating = (ratings = {}) => {
  const facilityRatings = { ...ratings };
  delete facilityRatings.safety;
  return facilityRatings;
};

// Sample teachers (in real app, would come from enrollment data)
const SAMPLE_TEACHERS = [
  { id: 't1', name: 'Dr. Maria Santos', subject: 'CS 130 - Data Structures & Algorithms', department: 'Computer Science' },
  { id: 't2', name: 'Prof. Juan Dela Cruz', subject: 'MATH 55 - Calculus I', department: 'Mathematics' },
  { id: 't3', name: 'Dr. Ana Reyes', subject: 'PHYS 10 - General Physics', department: 'Physics' },
  { id: 't4', name: 'Prof. Carlos Mendoza', subject: 'ENG 10 - Technical Writing', department: 'Humanities' },
  { id: 't5', name: 'Dr. Patricia Lim', subject: 'CS 132 - Operating Systems', department: 'Computer Science' },
  { id: 't6', name: 'Prof. Roberto Garcia', subject: 'MATH 56 - Calculus II', department: 'Mathematics' },
  { id: 't7', name: 'Dr. Susan Tan', subject: 'PHYS 11 - General Physics II', department: 'Physics' },
  { id: 't8', name: 'Prof. Eduardo Ramos', subject: 'CHEM 16 - General Chemistry I', department: 'Chemistry' },
  { id: 't9', name: 'Dr. Grace Villanueva', subject: 'BIO 10 - General Biology', department: 'Biology' },
  { id: 't10', name: 'Prof. Miguel Torres', subject: 'STAT 101 - Elementary Statistics', department: 'Mathematics' },
  { id: 't11', name: 'Dr. Lourdes Cruz', subject: 'CS 140 - Database Systems', department: 'Computer Science' },
  { id: 't12', name: 'Prof. Antonio Reyes', subject: 'HIST 1 - Philippine History', department: 'Social Sciences' },
  { id: 't13', name: 'Dr. Elena Gomez', subject: 'PSY 10 - General Psychology', department: 'Social Sciences' },
  { id: 't14', name: 'Prof. Fernando Lopez', subject: 'CS 150 - Software Engineering', department: 'Computer Science' },
  { id: 't15', name: 'Dr. Cecilia Cruz', subject: 'ENG 11 - Speech & Oral Communication', department: 'Humanities' },
];

// Sample services
const SAMPLE_SERVICES = [
  { id: 's1', name: 'Office of the University Registrar (OUR)', category: 'Registrar', icon: '📋' },
  { id: 's2', name: 'Accounting Office', category: 'Finance', icon: '💰' },
  { id: 's3', name: 'Office of Student Affairs (OSA)', category: 'Student Services', icon: '👥' },
  { id: 's4', name: 'University Library', category: 'Academic Support', icon: '📚' },
  { id: 's5', name: 'Information Technology Office (ITO)', category: 'Tech Support', icon: '💻' },
  { id: 's6', name: 'Cashier\'s Office', category: 'Finance', icon: '🏦' },
  { id: 's7', name: 'Health Services Unit', category: 'Health', icon: '🏥' },
  { id: 's8', name: 'Guidance & Counseling Office', category: 'Student Services', icon: '🧠' },
];

// Grievance form URL
const GRIEVANCE_FORM_URL = 'https://forms.gle/RgnvVgaF2TzCRggk6';

const LIKERT_LABELS = ['Strongly Disagree', 'Disagree', 'Neither Agree nor Disagree', 'Agree', 'Strongly Agree'];

const LikertScale = ({ name, labelId, value, onChange, translate }) => (
  <div className="likert-options" role="radiogroup" aria-labelledby={labelId}>
    {LIKERT_LABELS.map((label, index) => {
      const score = index + 1;
      const translatedLabel = translate(label);
      return (
        <label key={label} className={`likert-option ${value === score ? 'selected' : ''}`} title={`${score} - ${translatedLabel}`}>
          <input
            type="radio"
            name={name}
            value={score}
            checked={value === score}
            onChange={() => onChange(score)}
            aria-label={`${score} - ${translatedLabel}`}
            required
          />
          <span className="likert-option-number">{score}</span>
          <span className="likert-option-text">{translatedLabel}</span>
        </label>
      );
    })}
  </div>
);

const SafetyEvaluationForm = ({
  evaluation,
  response,
  submittedAt,
  onRatingChange,
  onTextChange,
  onSubmit,
  translate,
}) => (
  <section className="portal-card card-full facility-survey safety-survey" aria-labelledby={`${evaluation.id}-title`}>
    <h2 id={`${evaluation.id}-title`}>{translate(evaluation.title)}</h2>
    <p className="evaluation-intro">{translate(evaluation.description)}</p>
    <p className="facility-survey-note">
      {translate('Your response is saved only in this browser session and is not sent to the university.')}
    </p>
    <form className="facility-survey-form" onSubmit={onSubmit}>
      <p className="likert-instructions">{translate('Scale: 1 Strongly Disagree, 2 Disagree, 3 Neither Agree nor Disagree, 4 Agree, 5 Strongly Agree. Choose one answer per statement.')}</p>
      <div className="teacher-questionnaire">
        {evaluation.categories.map((category) => (
          <fieldset key={category.key} className="likert-category">
            <legend>{translate(category.label)}</legend>
            {category.criteria.map((criterion) => {
              const questionId = `${evaluation.id}-${criterion.key}`;
              return (
                <fieldset key={criterion.key} className="likert-question">
                  <legend id={questionId}>{translate(criterion.label)}</legend>
                  <LikertScale
                    name={questionId}
                    labelId={questionId}
                    value={response.ratings[criterion.key] ?? null}
                    onChange={(value) => onRatingChange(evaluation.id, criterion.key, value)}
                    translate={translate}
                  />
                </fieldset>
              );
            })}
          </fieldset>
        ))}
      </div>

      <h3 className="open-ended-heading">{translate('Open-Ended Questions')}</h3>
      <p className="likert-instructions">{translate('Both open-ended questions are optional.')}</p>
      <label className="facility-survey-comments">
        {translate(evaluation.strengthsQuestion)}
        <textarea
          value={response.strengths}
          onChange={(event) => onTextChange(evaluation.id, 'strengths', event.target.value)}
          rows={3}
        />
      </label>
      <label className="facility-survey-comments">
        {translate(evaluation.improvementQuestion)}
        <textarea
          value={response.improvement}
          onChange={(event) => onTextChange(evaluation.id, 'improvement', event.target.value)}
          rows={3}
        />
      </label>
      <button
        type="submit"
        className="eval-action-btn"
        disabled={!SAFETY_CRITERIA[evaluation.id].every(({ key }) => response.ratings[key] != null)}
      >
        {translate(submittedAt ? 'Update safety evaluation' : 'Submit safety evaluation')}
      </button>
    </form>
  </section>
);

const Evaluations = () => {
  const { translate } = useTranslation();
  const [activeTab, setActiveTab] = useState('teacher');
  const [teacherRatings, setTeacherRatings] = useState(() => {
    const saved = sessionStorage.getItem('kaplag-teacher-evaluations');
    return saved ? JSON.parse(saved) : {};
  });
  const [serviceRatings, setServiceRatings] = useState(() => {
    const saved = sessionStorage.getItem('kaplag-service-evaluations');
    return saved ? JSON.parse(saved) : {};
  });
  const [facilityRatings, setFacilityRatings] = useState(() => {
    const saved = sessionStorage.getItem('kaplag-facility-surveys');
    return saved ? JSON.parse(saved) : {};
  });
  const [selectedFacilityId, setSelectedFacilityId] = useState(campusFacilities[0]?.id ?? '');
  const [facilityDraft, setFacilityDraft] = useState(() => {
    const saved = sessionStorage.getItem('kaplag-facility-surveys');
    const ratings = saved ? JSON.parse(saved) : {};
    return withoutFacilitySafetyRating(ratings[campusFacilities[0]?.id]?.ratings);
  });
  const [facilityComments, setFacilityComments] = useState(() => {
    const saved = sessionStorage.getItem('kaplag-facility-surveys');
    const ratings = saved ? JSON.parse(saved) : {};
    const response = ratings[campusFacilities[0]?.id];
    return response?.questionnaireVersion >= 2 ? response.comments ?? '' : '';
  });
  const [facilityStrengths, setFacilityStrengths] = useState(() => {
    const saved = sessionStorage.getItem('kaplag-facility-surveys');
    const ratings = saved ? JSON.parse(saved) : {};
    const response = ratings[campusFacilities[0]?.id];
    return response?.questionnaireVersion >= 2 ? response.strengths ?? '' : '';
  });
  const [safetyEvaluations, setSafetyEvaluations] = useState(loadSafetyEvaluations);
  const [safetyDrafts, setSafetyDrafts] = useState(createSafetyDrafts);
  // Track which services the student has actually used
  const [servicesUsed, setServicesUsed] = useState(() => {
    const saved = sessionStorage.getItem('kaplag-services-used');
    return saved ? JSON.parse(saved) : {};
  });
  const [currentTeacherId, setCurrentTeacherId] = useState(null);
  const [currentServiceId, setCurrentServiceId] = useState(null);
  const [showRemarks, setShowRemarks] = useState(false);
  const [remarks, setRemarks] = useState('');
  const [strengths, setStrengths] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  // Save to sessionStorage whenever ratings change
  const saveTeacherRatings = useCallback((ratings) => {
    setTeacherRatings(ratings);
    sessionStorage.setItem('kaplag-teacher-evaluations', JSON.stringify(ratings));
  }, []);

  const saveServiceRatings = useCallback((ratings) => {
    setServiceRatings(ratings);
    sessionStorage.setItem('kaplag-service-evaluations', JSON.stringify(ratings));
  }, []);

  const toggleServiceUsed = useCallback((serviceId) => {
    setServicesUsed(prev => {
      const next = { ...prev, [serviceId]: !prev[serviceId] };
      sessionStorage.setItem('kaplag-services-used', JSON.stringify(next));
      return next;
    });
  }, []);

  const handleTeacherRatingChange = (teacherId, criterionKey, value) => {
    setTeacherRatings(prev => ({
      ...prev,
      [teacherId]: {
        ...prev[teacherId],
        [criterionKey]: value,
        updatedAt: new Date().toISOString(),
      },
    }));
  };

  const handleServiceRatingChange = (serviceId, criterionKey, value) => {
    setServiceRatings(prev => ({
      ...prev,
      [serviceId]: {
        ...prev[serviceId],
        [criterionKey]: value,
        updatedAt: new Date().toISOString(),
      },
    }));
  };

  const handleSafetyRatingChange = (evaluationId, criterionKey, value) => {
    setSafetyDrafts(prev => ({
      ...prev,
      [evaluationId]: {
        ...prev[evaluationId],
        ratings: {
          ...prev[evaluationId].ratings,
          [criterionKey]: value,
        },
      },
    }));
  };

  const handleSafetyTextChange = (evaluationId, field, value) => {
    setSafetyDrafts(prev => ({
      ...prev,
      [evaluationId]: {
        ...prev[evaluationId],
        [field]: value,
      },
    }));
  };

  const getAverageRating = (ratings, criteriaKeys) => {
    if (!ratings) return 0;
    const values = criteriaKeys.map(k => ratings[k]).filter(v => v != null);
    if (values.length === 0) return 0;
    return values.reduce((a, b) => a + b, 0) / values.length;
  };

  const getCompletedCount = (ratings, items, criteriaKeys) => {
    return items.filter(item => {
      const r = ratings[item.id];
      return r && criteriaKeys.every(k => r[k] != null);
    }).length;
  };

  const openTeacherEval = (teacherId) => {
    setCurrentTeacherId(teacherId);
    const existing = teacherRatings[teacherId] || {};
    setRemarks(existing.remarks || '');
    setStrengths(existing.strengths || '');
    setShowRemarks(true);
  };

  const openServiceEval = (serviceId) => {
    // Check if student has used this service
    if (!servicesUsed[serviceId]) {
      // Auto-mark as used and open
      toggleServiceUsed(serviceId);
    }
    setCurrentServiceId(serviceId);
    const existing = serviceRatings[serviceId] || {};
    setRemarks(existing.remarks || '');
    setStrengths(existing.strengths || '');
    setShowRemarks(true);
  };

  const closeRemarks = () => {
    setCurrentTeacherId(null);
    setCurrentServiceId(null);
    setShowRemarks(false);
    setRemarks('');
    setStrengths('');
  };

  const submitTeacherEval = async () => {
    if (!currentTeacherId) return;
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 300));
    saveTeacherRatings({
      ...teacherRatings,
      [currentTeacherId]: {
        ...teacherRatings[currentTeacherId],
        remarks,
        strengths,
        questionnaireVersion: 2,
        submittedAt: new Date().toISOString(),
        completed: true,
      },
    });
    setToast({ type: 'success', message: translate('Evaluation submitted successfully') });
    closeRemarks();
    setSubmitting(false);
  };

  const submitServiceEval = async () => {
    if (!currentServiceId) return;
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 300));
    saveServiceRatings({
      ...serviceRatings,
      [currentServiceId]: {
        ...serviceRatings[currentServiceId],
        remarks,
        strengths,
        questionnaireVersion: 2,
        submittedAt: new Date().toISOString(),
        completed: true,
      },
    });
    setToast({ type: 'success', message: translate('Evaluation submitted successfully') });
    closeRemarks();
    setSubmitting(false);
  };

  const teacherCriteriaKeys = TEACHER_CRITERIA.map(c => c.key);
  const serviceCriteriaKeys = SERVICE_CRITERIA.map(c => c.key);
  const facilityCriteriaKeys = FACILITY_SURVEY_CRITERIA.map(c => c.key);

  const completedTeachers = getCompletedCount(teacherRatings, SAMPLE_TEACHERS, teacherCriteriaKeys);
  const completedServices = getCompletedCount(serviceRatings, SAMPLE_SERVICES, serviceCriteriaKeys);
  const completedFacilities = Object.values(facilityRatings)
    .filter((rating) => rating.submittedAt && rating.questionnaireVersion === 3).length;
  const completedSafetyEvaluations = SAFETY_EVALUATIONS
    .filter(({ id }) => safetyEvaluations[id]?.submittedAt).length;

  const submitSafetyEvaluation = (evaluationId, event) => {
    event.preventDefault();
    const updatedEvaluations = {
      ...safetyEvaluations,
      [evaluationId]: {
        ...safetyDrafts[evaluationId],
        questionnaireVersion: 1,
        submittedAt: new Date().toISOString(),
      },
    };
    setSafetyEvaluations(updatedEvaluations);
    sessionStorage.setItem('kaplag-safety-evaluations', JSON.stringify(updatedEvaluations));
    setToast({ type: 'success', message: translate('Safety evaluation saved for this session.') });
  };

  const submitFacilitySurvey = (event) => {
    event.preventDefault();
    const previousResponse = facilityRatings[selectedFacilityId];
    const legacyComments = previousResponse?.questionnaireVersion === 2
      ? previousResponse.legacyComments ?? previousResponse.comments ?? ''
      : previousResponse?.questionnaireVersion === 3
        ? previousResponse.legacyComments ?? ''
        : previousResponse?.comments ?? '';
    const updatedRatings = {
      ...facilityRatings,
      [selectedFacilityId]: {
        ratings: Object.fromEntries(
          FACILITY_SURVEY_CRITERIA
            .filter(({ key }) => facilityDraft[key] != null)
            .map(({ key }) => [key, facilityDraft[key]])
        ),
        strengths: facilityStrengths.trim(),
        comments: facilityComments.trim(),
        legacyComments,
        legacyRatings: previousResponse && previousResponse.questionnaireVersion !== 3
          ? previousResponse.ratings
          : previousResponse?.legacyRatings,
        questionnaireVersion: 3,
        submittedAt: new Date().toISOString(),
      },
    };
    setFacilityRatings(updatedRatings);
    sessionStorage.setItem('kaplag-facility-surveys', JSON.stringify(updatedRatings));
    setToast({ type: 'success', message: translate('Facility survey saved for this session.') });
  };

  return (
    <>
      {/* Header */}
      <section className="portal-card card-full evaluations-heading">
        <div>
          <p className="schedule-kicker">{translate('Evaluations')}</p>
          <h1 tabIndex="-1">{translate('Evaluations')}</h1>
          <p>{translate('Help improve teaching, university services, campus facilities, and safety by sharing your feedback.')}</p>
        </div>
        <div className="evaluation-stats" role="status" aria-live="polite">
          <span className="stat stat-teacher">
            <span className="stat-icon">👨‍🏫</span>
            <span className="stat-count">{completedTeachers}/{SAMPLE_TEACHERS.length}</span>
            <span className="stat-label">{translate('Teachers Evaluated')}</span>
          </span>
          <span className="stat stat-service">
            <span className="stat-icon">🏢</span>
            <span className="stat-count">{completedServices}/{SAMPLE_SERVICES.length}</span>
            <span className="stat-label">{translate('Services Evaluated')}</span>
          </span>
          <span className="stat stat-facility">
            <span className="stat-icon">🏫</span>
            <span className="stat-count">{completedFacilities}/{campusFacilities.length}</span>
            <span className="stat-label">{translate('Facilities Surveyed')}</span>
          </span>
          <span className="stat stat-safety">
            <span className="stat-icon">🛡️</span>
            <span className="stat-count">{completedSafetyEvaluations}/{SAFETY_EVALUATIONS.length}</span>
            <span className="stat-label">{translate('Safety Evaluations')}</span>
          </span>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="portal-card card-full evaluation-tabs">
        <div role="tablist" aria-label={translate('Evaluation types')}>
          <button
            role="tab"
            aria-selected={activeTab === 'teacher'}
            onClick={() => setActiveTab('teacher')}
            className={activeTab === 'teacher' ? 'active' : ''}
          >
            👨‍🏫 {translate('Teacher Evaluation')}
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'service'}
            onClick={() => setActiveTab('service')}
            className={activeTab === 'service' ? 'active' : ''}
          >
            🏢 {translate('Service Evaluation')}
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'facility'}
            onClick={() => setActiveTab('facility')}
            className={activeTab === 'facility' ? 'active' : ''}
          >
            🏫 {translate('Campus Facilities Survey')}
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'campusSafety'}
            onClick={() => setActiveTab('campusSafety')}
            className={activeTab === 'campusSafety' ? 'active' : ''}
          >
            🛡️ {translate('Campus Safety Evaluation')}
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'collegeSafety'}
            onClick={() => setActiveTab('collegeSafety')}
            className={activeTab === 'collegeSafety' ? 'active' : ''}
          >
            🏢 {translate('College Safety Evaluation')}
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'history'}
            onClick={() => setActiveTab('history')}
            className={activeTab === 'history' ? 'active' : ''}
          >
            📋 {translate('My Evaluations')}
          </button>
        </div>
      </section>

      {/* Teacher Evaluation Tab */}
      {activeTab === 'teacher' && (
        <section className="portal-card card-full teacher-evaluation-list" aria-labelledby="teacher-eval-title">
          <h2 id="teacher-eval-title">{translate('Teacher & Subject Evaluation')}</h2>
          <p className="evaluation-intro">{translate('Answer 10 Likert-scale statements about each instructor. Click a teacher to complete the questionnaire.')}</p>

          <div className="evaluation-grid">
            {SAMPLE_TEACHERS.map((teacher) => {
              const rating = teacherRatings[teacher.id];
              const avg = rating ? getAverageRating(rating, teacherCriteriaKeys) : 0;
              const isComplete = rating && teacherCriteriaKeys.every(k => rating[k] != null);
              const hasRemarks = rating?.remarks;

              return (
                <article
                  key={teacher.id}
                  className={`evaluation-card teacher-card ${isComplete ? 'completed' : ''}`}
                  onClick={() => openTeacherEval(teacher.id)}
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openTeacherEval(teacher.id); } }}
                >
                  <div className="card-header">
                    <div className="teacher-info">
                      <strong>{teacher.name}</strong>
                      <span className="teacher-subject">{teacher.subject}</span>
                      <span className="teacher-dept">{teacher.department}</span>
                    </div>
                    <div className="card-status">
                      {isComplete ? (
                        <span className="status-badge completed">
                          ✓ {translate('Completed')}
                        </span>
                      ) : (
                        <span className="status-badge pending">
                          {translate('Pending')}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="criteria-preview">
                    {TEACHER_CATEGORIES.map((category) => {
                      const average = getAverageRating(rating, category.criteria.map(({ key }) => key));
                      return (
                        <div key={category.key} className="criterion-mini" title={`${translate(category.label)}: ${average ? `${average.toFixed(1)}/5` : translate('Not rated')}`}>
                          <span className="criterion-label">{translate(category.label)}</span>
                          <div className="star-row" aria-label={`${translate(category.label)}: ${average ? `${average.toFixed(1)}/5` : translate('Not rated')}`}>
                            {[1,2,3,4,5].map((star) => (
                              <span key={star} className={star <= Math.round(average) ? 'filled' : ''}>★</span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="card-footer">
                    <div className="avg-rating">
                      {avg > 0 ? (
                        <>
                          <span className="avg-value">{avg.toFixed(1)}</span>
                          <span className="avg-label">/5.0</span>
                        </>
                      ) : (
                        <span className="no-rating">{translate('Not rated yet')}</span>
                      )}
                    </div>
                    {hasRemarks && (
                      <span className="remarks-indicator" title={rating.remarks}>
                        💬 {translate('Has remarks')}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Service Evaluation Tab */}
      {activeTab === 'service' && (
        <section className="portal-card card-full service-evaluation-list" aria-labelledby="service-eval-title">
          <div className="service-eval-header">
            <div>
              <h2 id="service-eval-title">{translate('University Service Evaluation')}</h2>
              <p className="evaluation-intro">{translate('For services you have personally used, answer 10 Likert-scale statements and two optional open-ended questions.')}</p>
            </div>
            {/* Grievance Form Link */}
            <a
              href={GRIEVANCE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="grievance-link"
              aria-label={translate('Open grievance form for complaints')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              <span>{translate('File a Grievance / Complaint')}</span>
            </a>
          </div>

          <div className="evaluation-grid">
            {SAMPLE_SERVICES.map((service) => {
              const rating = serviceRatings[service.id];
              const avg = rating ? getAverageRating(rating, serviceCriteriaKeys) : 0;
              const isComplete = rating && serviceCriteriaKeys.every(k => rating[k] != null);
              const hasRemarks = rating?.remarks;
              const isUsed = servicesUsed[service.id];

              return (
                <article
                  key={service.id}
                  className={`evaluation-card service-card ${isComplete ? 'completed' : ''} ${isUsed ? 'used' : 'not-used'}`}
                >
                  <div className="card-header">
                    <div className="service-info">
                      <span className="service-icon" aria-hidden="true">{service.icon}</span>
                      <div>
                        <strong>{service.name}</strong>
                        <span className="service-category">{service.category}</span>
                      </div>
                    </div>
                    <div className="card-status">
                      {isComplete ? (
                        <span className="status-badge completed">
                          ✓ {translate('Completed')}
                        </span>
                      ) : isUsed ? (
                        <span className="status-badge pending">
                          {translate('In Progress')}
                        </span>
                      ) : (
                        <span className="status-badge not-used">
                          {translate('Not Used')}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* "I used this service" toggle */}
                  <div className="service-used-toggle">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={Boolean(isUsed)}
                        onChange={() => toggleServiceUsed(service.id)}
                        aria-label={`${translate('I used this service')} ${service.name}`}
                      />
                      <span className="checkbox-custom" aria-hidden="true"></span>
                      <span>{translate('I used this service')}</span>
                    </label>
                  </div>

                  {/* Only show evaluation content if service was used */}
                  {isUsed && (
                    <>
                      <div className="criteria-preview">
                        {SERVICE_CATEGORIES.map((category) => {
                          const categoryAverage = getAverageRating(rating, category.criteria.map(({ key }) => key));
                          return (
                            <div key={category.key} className="criterion-mini" title={`${translate(category.label)}: ${categoryAverage ? `${categoryAverage.toFixed(1)}/5` : translate('Not rated')}`}>
                              <span className="criterion-label">{translate(category.label)}</span>
                              <div className="star-row" aria-label={`${translate(category.label)}: ${categoryAverage ? `${categoryAverage.toFixed(1)}/5` : translate('Not rated')}`}>
                              {[1,2,3,4,5].map((star) => (
                                  <span key={star} className={star <= Math.round(categoryAverage) ? 'filled' : ''}>★</span>
                              ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="card-footer">
                        <div className="avg-rating">
                          {avg > 0 ? (
                            <>
                              <span className="avg-value">{avg.toFixed(1)}</span>
                              <span className="avg-label">/5.0</span>
                            </>
                          ) : (
                            <span className="no-rating">{translate('Not rated yet')}</span>
                          )}
                        </div>
                        {hasRemarks && (
                          <span className="remarks-indicator" title={rating.remarks}>
                            💬 {translate('Has remarks')}
                          </span>
                        )}
                      </div>

                      {/* Click to open evaluation modal (only when used) */}
                      <button
                        type="button"
                        className="eval-action-btn"
                        onClick={() => openServiceEval(service.id)}
                        tabIndex={0}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openServiceEval(service.id); } }}
                        aria-label={isComplete ? translate('Review evaluation') : translate('Rate this service')}
                      >
                        {isComplete ? translate('Review Evaluation') : translate('Rate This Service')}
                      </button>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {activeTab === 'facility' && (
        <section className="portal-card card-full facility-survey" aria-labelledby="facility-survey-title">
          <h2 id="facility-survey-title">{translate('Campus Facility Survey')}</h2>
          <p className="evaluation-intro">
            {translate('Share feedback about a campus facility by answering 10 Likert-scale statements and two optional open-ended questions.')}
          </p>
          <p className="facility-survey-note">
            {translate('Your response is saved only in this browser session and is not sent to the university.')}
          </p>
          <form className="facility-survey-form" onSubmit={submitFacilitySurvey}>
            <label className="facility-survey-select">
              {translate('Select a facility')}
              <select
                value={selectedFacilityId}
                onChange={(event) => {
                  const facilityId = event.target.value;
                  const saved = facilityRatings[facilityId];
                  setSelectedFacilityId(facilityId);
                  setFacilityDraft(withoutFacilitySafetyRating(saved?.ratings));
                  setFacilityComments(saved?.questionnaireVersion >= 2 ? saved.comments ?? '' : '');
                  setFacilityStrengths(saved?.questionnaireVersion >= 2 ? saved.strengths ?? '' : '');
                }}
                required
              >
                {campusFacilities.map((facility) => (
                  <option key={facility.id} value={facility.id}>{facility.name}</option>
                ))}
              </select>
            </label>

            <p className="likert-instructions">{translate('Scale: 1 Strongly Disagree, 2 Disagree, 3 Neither Agree nor Disagree, 4 Agree, 5 Strongly Agree. Choose one answer per statement.')}</p>
            <div className="teacher-questionnaire">
              {FACILITY_CATEGORIES.map((category) => (
                <fieldset key={category.key} className="likert-category">
                  <legend>{translate(category.label)}</legend>
                  {category.criteria.map((criterion) => {
                    const questionId = `facility-${selectedFacilityId}-${criterion.key}`;
                    return (
                      <fieldset key={criterion.key} className="likert-question">
                        <legend id={questionId}>{translate(criterion.label)}</legend>
                        <LikertScale
                          name={questionId}
                          labelId={questionId}
                          value={facilityDraft[criterion.key] ?? null}
                          onChange={(value) => setFacilityDraft(current => ({ ...current, [criterion.key]: value }))}
                          translate={translate}
                        />
                      </fieldset>
                    );
                  })}
                </fieldset>
              ))}
            </div>

            <h3 className="open-ended-heading">{translate('Open-Ended Questions')}</h3>
            <p className="likert-instructions">{translate('Both open-ended questions are optional.')}</p>
            <label className="facility-survey-comments">
              {translate('What do you value most about this facility?')}
              <textarea
                value={facilityStrengths}
                onChange={(event) => setFacilityStrengths(event.target.value)}
                placeholder={translate('Share what works well about this facility.')}
                rows={3}
              />
            </label>
            <label className="facility-survey-comments">
              {translate('What is one improvement that would make this facility more useful or accessible?')}
              <textarea
                value={facilityComments}
                onChange={(event) => setFacilityComments(event.target.value)}
                placeholder={translate('Share one constructive improvement.')}
                rows={3}
              />
            </label>
            <button
              type="submit"
              className="eval-action-btn"
              disabled={!facilityCriteriaKeys.every(key => facilityDraft[key] != null)}
            >
              {facilityRatings[selectedFacilityId]?.submittedAt
                ? translate('Update facility survey')
                : translate('Submit facility survey')}
            </button>
          </form>
        </section>
      )}

      {SAFETY_EVALUATIONS.map((evaluation) => activeTab === evaluation.id && (
        <SafetyEvaluationForm
          key={evaluation.id}
          evaluation={evaluation}
          response={safetyDrafts[evaluation.id]}
          submittedAt={safetyEvaluations[evaluation.id]?.submittedAt}
          onRatingChange={handleSafetyRatingChange}
          onTextChange={handleSafetyTextChange}
          onSubmit={(event) => submitSafetyEvaluation(evaluation.id, event)}
          translate={translate}
        />
      ))}

      {/* History Tab */}
      {activeTab === 'history' && (
        <section className="portal-card card-full evaluation-history" aria-labelledby="history-title">
          <h2 id="history-title">{translate('My Submitted Evaluations')}</h2>

          {/* Teacher Evaluations History */}
          {Object.entries(teacherRatings).filter(([, r]) => r.completed).length > 0 && (
            <div className="history-section">
              <h3>👨‍🏫 {translate('Teacher Evaluations')}</h3>
              <div className="history-list">
                {Object.entries(teacherRatings)
                  .filter(([, r]) => r.completed)
                  .map(([id, r]) => {
                    const teacher = SAMPLE_TEACHERS.find(t => t.id === id);
                    const hasCurrentRatings = TEACHER_CRITERIA.some(({ key }) => r[key] != null);
                    const historyCriteria = hasCurrentRatings ? TEACHER_CRITERIA : LEGACY_TEACHER_CRITERIA;
                    const avg = getAverageRating(r, historyCriteria.map(({ key }) => key));
                    return (
                      <article key={id} className="history-card">
                        <div className="history-header">
                          <div>
                            <strong>{teacher?.name || id}</strong>
                            <span className="history-meta">{teacher?.subject}</span>
                          </div>
                          <div className="history-rating">
                            <span className="avg-value">{avg.toFixed(1)}</span>
                            <span>/5.0</span>
                          </div>
                        </div>
                        <div className="history-details">
                          {historyCriteria.map(c => (
                            <span key={c.key} className="history-criterion">
                              {translate(c.short)}: {r[c.key] ?? translate('Not rated')}{r[c.key] != null && '/5'}
                            </span>
                          ))}
                        </div>
                        {r.strengths && (
                          <div className="history-remarks strengths">
                            <strong>{translate(r.questionnaireVersion === 2 ? 'What teaching practice most supported your learning?' : 'Strengths:')}</strong> {r.strengths}
                          </div>
                        )}
                        {r.remarks && (
                          <div className="history-remarks improvements">
                            <strong>{translate(r.questionnaireVersion === 2 ? 'What is one specific change that could improve your learning experience?' : 'Suggestions:')}</strong> {r.remarks}
                          </div>
                        )}
                        <div className="history-date">
                          {translate('Submitted')}: {new Date(r.submittedAt).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                      </article>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Service Evaluations History */}
          {Object.entries(serviceRatings).filter(([, r]) => r.completed).length > 0 && (
            <div className="history-section">
              <h3>🏢 {translate('Service Evaluations')}</h3>
              <div className="history-list">
                {Object.entries(serviceRatings)
                  .filter(([, r]) => r.completed)
                  .map(([id, r]) => {
                    const service = SAMPLE_SERVICES.find(s => s.id === id);
                    const hasCurrentRatings = r.questionnaireVersion === 2;
                    const historyCriteria = hasCurrentRatings ? SERVICE_CRITERIA : LEGACY_SERVICE_CRITERIA;
                    const avg = getAverageRating(r, historyCriteria.map(({ key }) => key));
                    return (
                      <article key={id} className="history-card">
                        <div className="history-header">
                          <div>
                            <span className="service-icon" aria-hidden="true">{service?.icon}</span>
                            <strong>{service?.name || id}</strong>
                          </div>
                          <div className="history-rating">
                            <span className="avg-value">{avg.toFixed(1)}</span>
                            <span>/5.0</span>
                          </div>
                        </div>
                        <div className="history-details">
                          {historyCriteria.map(c => (
                            <span key={c.key} className="history-criterion">
                              {translate(c.short)}: {r[c.key] ?? translate('Not rated')}{r[c.key] != null && '/5'}
                            </span>
                          ))}
                        </div>
                        {r.strengths && (
                          <div className="history-remarks strengths">
                            <strong>{translate(hasCurrentRatings ? 'What was most helpful about your experience with this service?' : 'What worked well:')}</strong> {r.strengths}
                          </div>
                        )}
                        {r.remarks && (
                          <div className="history-remarks improvements">
                            <strong>{translate(hasCurrentRatings ? 'What is one change that would improve this service?' : 'Suggestions:')}</strong> {r.remarks}
                          </div>
                        )}
                        <div className="history-date">
                          {translate('Submitted')}: {new Date(r.submittedAt).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                      </article>
                    );
                  })}
              </div>
            </div>
          )}

          {campusFacilities.some(({ id }) => facilityRatings[id]?.submittedAt) && (
            <div className="history-section">
              <h3>🏫 {translate('Facility Surveys')}</h3>
              <div className="history-list">
                {campusFacilities
                  .filter(({ id }) => facilityRatings[id]?.submittedAt)
                  .map((facility) => {
                    const response = facilityRatings[facility.id];
                  const historyCriteria = response.questionnaireVersion === 3
                      ? FACILITY_SURVEY_CRITERIA
                    : response.questionnaireVersion === 2
                      ? PREVIOUS_FACILITY_SURVEY_CRITERIA
                      : LEGACY_FACILITY_SURVEY_CRITERIA;
                    const average = getAverageRating(
                      response.ratings,
                      historyCriteria.map(({ key }) => key)
                    );
                    return (
                      <article key={facility.id} className="history-card">
                        <div className="history-header">
                          <div>
                            <strong>{facility.name}</strong>
                            <span className="history-meta">{facility.category}</span>
                          </div>
                          <div className="history-rating">
                            <span className="avg-value">{average.toFixed(1)}</span>
                            <span>/5.0</span>
                          </div>
                        </div>
                        <div className="history-details">
                          {historyCriteria.map((criterion) => (
                            <span key={criterion.key} className="history-criterion">
                              {translate(criterion.short || criterion.label)}: {response.ratings[criterion.key] ?? translate('Not rated')}{response.ratings[criterion.key] != null && '/5'}
                            </span>
                          ))}
                        </div>
                        {response.questionnaireVersion >= 2 && response.strengths && (
                          <div className="history-remarks strengths">
                            <strong>{translate('What do you value most about this facility?')}</strong> {response.strengths}
                          </div>
                        )}
                        {response.legacyRatings?.safety != null && (
                          <div className="history-remarks">
                            <strong>{translate('Previous facility safety rating:')}</strong> {response.legacyRatings.safety}/5
                          </div>
                        )}
                        {response.legacyComments && (
                          <div className="history-remarks">
                            <strong>{translate('Previous comments:')}</strong> {response.legacyComments}
                          </div>
                        )}
                        {response.comments && (
                          <div className="history-remarks improvements">
                            {response.questionnaireVersion >= 2 && (
                              <strong>{translate('What is one improvement that would make this facility more useful or accessible?')} </strong>
                            )}
                            {response.comments}
                          </div>
                        )}
                        <div className="history-date">
                          {translate('Submitted')}: {new Date(response.submittedAt).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                      </article>
                    );
                  })}
              </div>
            </div>
          )}

          {SAFETY_EVALUATIONS.some(({ id }) => safetyEvaluations[id]?.submittedAt) && (
            <div className="history-section">
              <h3>🛡️ {translate('Safety Evaluations')}</h3>
              <div className="history-list">
                {SAFETY_EVALUATIONS
                  .filter(({ id }) => safetyEvaluations[id]?.submittedAt)
                  .map((evaluation) => {
                    const response = safetyEvaluations[evaluation.id];
                    const criteria = SAFETY_CRITERIA[evaluation.id];
                    const average = getAverageRating(
                      response.ratings,
                      criteria.map(({ key }) => key)
                    );
                    return (
                      <article key={evaluation.id} className="history-card">
                        <div className="history-header">
                          <div>
                            <strong>{translate(evaluation.title)}</strong>
                          </div>
                          <div className="history-rating">
                            <span className="avg-value">{average.toFixed(1)}</span>
                            <span>/5.0</span>
                          </div>
                        </div>
                        <div className="history-details">
                          {criteria.map((criterion) => (
                            <span key={criterion.key} className="history-criterion">
                              {translate(criterion.short)}: {response.ratings[criterion.key] ?? translate('Not rated')}{response.ratings[criterion.key] != null && '/5'}
                            </span>
                          ))}
                        </div>
                        {response.strengths && (
                          <div className="history-remarks strengths">
                            <strong>{translate(evaluation.strengthsQuestion)}</strong> {response.strengths}
                          </div>
                        )}
                        {response.improvement && (
                          <div className="history-remarks improvements">
                            <strong>{translate(evaluation.improvementQuestion)}</strong> {response.improvement}
                          </div>
                        )}
                        <div className="history-date">
                          {translate('Submitted')}: {new Date(response.submittedAt).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                      </article>
                    );
                  })}
              </div>
            </div>
          )}

          {Object.keys(teacherRatings).filter(k => teacherRatings[k].completed).length === 0 &&
           Object.keys(serviceRatings).filter(k => serviceRatings[k].completed).length === 0 &&
           !campusFacilities.some(({ id }) => facilityRatings[id]?.submittedAt) &&
           !SAFETY_EVALUATIONS.some(({ id }) => safetyEvaluations[id]?.submittedAt) && (
            <div className="empty-page">
              <h2>{translate('No evaluations submitted yet')}</h2>
              <p>{translate('Complete a teacher, service, facility, or safety evaluation to see it here.')}</p>
            </div>
          )}
        </section>
      )}

      {/* Remarks Modal */}
      {showRemarks && (
        <div className="modal-backdrop" onClick={closeRemarks} role="dialog" aria-modal="true" aria-labelledby="remarks-title">
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 id="remarks-title">
                {currentTeacherId ? (
                  <>
                    👨‍🏫 {SAMPLE_TEACHERS.find(t => t.id === currentTeacherId)?.name}
                    <br />
                    <small>{SAMPLE_TEACHERS.find(t => t.id === currentTeacherId)?.subject}</small>
                  </>
                ) : (
                  <>
                    🏢 {SAMPLE_SERVICES.find(s => s.id === currentServiceId)?.name}
                    <br />
                    <small>{SAMPLE_SERVICES.find(s => s.id === currentServiceId)?.category}</small>
                  </>
                )}
              </h2>
              <button type="button" className="modal-close" onClick={closeRemarks} aria-label={translate('Close')}>×</button>
            </div>

            <div className="modal-body">
              {/* Quick rating summary */}
              <div className="rating-summary">
                <h3>{translate(currentTeacherId ? 'Teacher Evaluation Questions' : 'Service Evaluation Questions')}</h3>
                <p className="likert-instructions">{translate('Scale: 1 Strongly Disagree, 2 Disagree, 3 Neither Agree nor Disagree, 4 Agree, 5 Strongly Agree. Choose one answer per statement.')}</p>
                <div className="teacher-questionnaire">
                  {(currentTeacherId ? TEACHER_CATEGORIES : SERVICE_CATEGORIES).map((category) => (
                    <fieldset key={category.key} className="likert-category">
                      <legend>{translate(category.label)}</legend>
                      {category.criteria.map((criterion) => {
                        const evaluationId = currentTeacherId || currentServiceId;
                        const questionId = `${currentTeacherId ? 'teacher' : 'service'}-${evaluationId}-${criterion.key}`;
                        const ratings = currentTeacherId ? teacherRatings[currentTeacherId] : serviceRatings[currentServiceId];
                        return (
                          <fieldset key={criterion.key} className="likert-question">
                            <legend id={questionId}>{translate(criterion.label)}</legend>
                            <LikertScale
                              name={questionId}
                              labelId={questionId}
                              value={ratings?.[criterion.key] ?? null}
                              onChange={(value) => currentTeacherId
                                ? handleTeacherRatingChange(currentTeacherId, criterion.key, value)
                                : handleServiceRatingChange(currentServiceId, criterion.key, value)}
                              translate={translate}
                            />
                          </fieldset>
                        );
                      })}
                    </fieldset>
                  ))}
                </div>
              </div>

              {/* Two optional open-ended responses */}
              <div className="remarks-section">
                <h3 className="open-ended-heading">{translate('Open-Ended Questions')}</h3>
                <div className="form-group">
                  <label htmlFor="strengths">{translate(currentTeacherId ? 'What teaching practice most supported your learning?' : 'What was most helpful about your experience with this service?')}</label>
                  <textarea
                    id="strengths"
                    value={strengths}
                    onChange={(e) => setStrengths(e.target.value)}
                    placeholder={translate(currentTeacherId
                      ? 'e.g., Clear explanations, approachable, well-organized lectures...'
                      : 'e.g., Helpful staff, clear instructions, convenient access...')}
                    rows={3}
                    aria-describedby="strengths-help"
                  />
                  <div id="strengths-help" className="form-text">
                    {translate('Optional. Share an example if you wish.')}
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="remarks">{translate(currentTeacherId ? 'What is one specific change that could improve your learning experience?' : 'What is one change that would improve this service?')}</label>
                  <textarea
                    id="remarks"
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder={translate(currentTeacherId
                      ? 'e.g., More examples in lectures, faster grading return, additional office hours...'
                      : 'e.g., Shorter processing time, clearer steps, more convenient hours...')}
                    rows={3}
                    aria-describedby="remarks-help"
                  />
                  <div id="remarks-help" className="form-text">
                    {translate('Optional. Focus on one constructive suggestion.')}
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" onClick={closeRemarks}>
                {translate('Cancel')}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={currentTeacherId ? submitTeacherEval : submitServiceEval}
                disabled={submitting || Boolean(
                  (currentTeacherId && !teacherCriteriaKeys.every(key => teacherRatings[currentTeacherId]?.[key] != null)) ||
                  (currentServiceId && !serviceCriteriaKeys.every(key => serviceRatings[currentServiceId]?.[key] != null))
                )}
              >
                {submitting ? translate('Submitting...') : translate('Submit Evaluation')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className={`toast toast-${toast.type}`} role="alert" aria-live="polite">
          {toast.message}
        </div>
      )}
    </>
  );
};

export default Evaluations;