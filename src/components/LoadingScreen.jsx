import { useTranslation } from '../context/TranslationContext.jsx';

const LoadingScreen = ({ variant = 'entry', duration = 5000 }) => {
  const { translate } = useTranslation();
  const isPageTransition = variant === 'transition';
  const isLoggingOut = variant === 'logout';
  const title = isLoggingOut
    ? translate('Signing out of KAPLAG')
    : isPageTransition
      ? translate('Opening your selected page')
      : translate('Welcome to KAPLAG');
  const message = isLoggingOut
    ? translate('Returning you to the sign-in page')
    : isPageTransition
      ? translate('Preparing this part of your student portal')
      : translate('Preparing your UP Mindanao student portal');
  const screenClass = [
    'kaplag-loading-screen',
    isPageTransition && 'kaplag-loading-screen--transition',
    isLoggingOut && 'kaplag-loading-screen--logout',
  ].filter(Boolean).join(' ');

  return (
    <div
      className={screenClass}
      style={{ '--loader-duration': `${duration}ms` }}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={title}
    >
      {isLoggingOut && (
        <div className="kaplag-logout-fluid" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      )}
      <div className="kaplag-loading-content">
        <div className="kaplag-loading-visual" aria-hidden="true">
          <span className="kaplag-loading-orbit kaplag-loading-orbit--outer" />
          <span className="kaplag-loading-orbit kaplag-loading-orbit--inner" />
          <span className="kaplag-loading-spark kaplag-loading-spark--one" />
          <span className="kaplag-loading-spark kaplag-loading-spark--two" />
          <span className="kaplag-loading-spark kaplag-loading-spark--three" />
          <span className="kaplag-loading-spark kaplag-loading-spark--four" />
          <svg className="kaplag-loading-seal" viewBox="0 0 160 160" aria-hidden="true">
            <defs>
              <linearGradient id="kaplag-loading-logo-shine" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.8" />
                <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle className="kaplag-loading-svg-ring kaplag-loading-svg-ring--outer" cx="80" cy="80" r="74" />
            <circle className="kaplag-loading-svg-ring kaplag-loading-svg-ring--inner" cx="80" cy="80" r="64" />
            <g className="kaplag-loading-svg-mark">
              <circle className="kaplag-loading-svg-disc" cx="80" cy="80" r="49" />
              <image
                href={`${import.meta.env.BASE_URL}img/Logo.png`}
                x="39"
                y="39"
                width="82"
                height="82"
                preserveAspectRatio="xMidYMid meet"
              />
            </g>
            <rect
              className="kaplag-loading-svg-shine"
              x="34"
              y="28"
              width="22"
              height="104"
              rx="11"
              fill="url(#kaplag-loading-logo-shine)"
            />
            <circle className="kaplag-loading-svg-beacon" cx="80" cy="6" r="3" />
          </svg>
        </div>
        <span className="kaplag-loading-baybayin" lang="tl" aria-hidden="true">ᜃᜉ᜔ᜎᜄ · ᜂᜉ</span>
        <p className="kaplag-loading-kicker">UP MINDANAO · KAPLAG</p>
        <h1>{title}</h1>
        <p className="kaplag-loading-message">{message}</p>
        <div className="kaplag-loading-progress" aria-hidden="true">
          <span />
        </div>
        <p className="kaplag-loading-caption">{translate('Please wait a moment')}</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
