import { useTranslation } from '../context/TranslationContext.jsx';

const HOUSING_SERVICES_URL = 'https://upmin.edu.ph/student-housing-services';
const EBL_DORMITORY_FACEBOOK_URL = 'https://www.facebook.com/p/EBL-DORM-61550564162328';

const StudentHousing = () => {
  const { translate } = useTranslation();

  return (
    <div className="student-housing-page card-full">
      <section className="portal-card card-full student-housing-heading">
        <div>
          <p className="student-housing-eyebrow">{translate('UP Mindanao · Elias B. Lopez Hall')}</p>
          <h1 tabIndex="-1">{translate('Student Housing')}</h1>
          <p>{translate('A housing guide for students looking for a place to stay at the Elias B. Lopez (EBL) Dormitory.')}</p>
        </div>
        <a
          className="btn btn-primary"
          href={HOUSING_SERVICES_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {translate('Official Student Housing Services page')}
        </a>
      </section>

      <section className="portal-card student-housing-rate" aria-labelledby="housing-rate-title">
        <h2 id="housing-rate-title">{translate('Published bed-space rate')}</h2>
        <p className="student-housing-rate-value">PHP 500.00</p>
        <p>{translate('The official UP Mindanao housing listing shows PHP 500.00 per bed space. It does not specify the billing period. Confirm the current rate and payment schedule with Student Housing Services before applying.')}</p>
        <p className="student-housing-rate-note">
          {translate('Electrical appliance charges may apply. Confirm current rates and which appliances are allowed before bringing one.')}
        </p>
      </section>

      <section className="portal-card" aria-labelledby="housing-admission-title">
        <h2 id="housing-admission-title">{translate('Application and admission')}</h2>
        <p>
          {translate('The official page says applicants are bound by the dorm rules after approval and admission by the Dormitory Manager or an authorized representative.')}
        </p>
        <p>
          {translate('Contact Student Housing Services for the current application period, eligibility, required documents, and available bed spaces.')}
        </p>
      </section>

      <section className="portal-card card-full" aria-labelledby="housing-rules-title">
        <h2 id="housing-rules-title">{translate('House rules and re-admission')}</h2>
        <p>
          {translate('Residents are expected to follow the dormitory house rules. Re-admission decisions are based on observance of those rules. Ask the Dormitory Manager for the current complete rules.')}
        </p>
      </section>

      <section className="portal-card card-full" aria-labelledby="housing-confirm-title">
        <h2 id="housing-confirm-title">{translate('Details to confirm before applying')}</h2>
        <ul>
          <li>{translate('Current rate and billing period')}</li>
          <li>{translate('Application dates, eligibility, and bed availability')}</li>
          <li>{translate('Required documents and submission instructions')}</li>
          <li>{translate('Electrical appliance and utility charges')}</li>
        </ul>
      </section>

      <section className="portal-card card-full" aria-labelledby="housing-sources-title">
        <h2 id="housing-sources-title">{translate('Official updates and contacts')}</h2>
        <p>
          {translate('Use the official pages for current announcements, full rules, application instructions, and contact details. This guide summarizes public information and does not replace instructions from Student Housing Services.')}
        </p>
        <div className="student-housing-source-links">
          <a href={HOUSING_SERVICES_URL} target="_blank" rel="noopener noreferrer">
            {translate('UP Mindanao Student Housing Services')}
          </a>
          <a href={EBL_DORMITORY_FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
            {translate('EBL Dormitory Facebook page')}
          </a>
        </div>
      </section>
    </div>
  );
};

export default StudentHousing;
