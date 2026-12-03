import { useState, useEffect, useRef } from 'react';
import { useTranslation } from '../context/TranslationContext.jsx';

const FAQ_DATA = [
  {
    category: 'ACCOUNT',
    questions: [
      {
        q: 'How do I log in to KAPLAG?',
        a: 'Use your UP Mail credentials via the "Sign in with Google" button, or use the demo account provided on the login page for testing purposes.'
      },
      {
        q: 'I forgot my password. What should I do?',
        a: 'KAPLAG uses UP\'s centralized authentication. Reset your password through the UP Mail portal or contact UP ICT Support.'
      },
      {
        q: 'Can I change my student information after saving?',
        a: 'Yes. Go to Student Information, make your changes, and click "Save Information". Note: Some fields like Student Number are read-only.'
      }
    ]
  },
  {
    category: 'REGISTRATION',
    questions: [
      {
        q: 'When is the registration period?',
        a: 'Registration periods are announced by the Office of the University Registrar (OUR). Check Announcements for official dates.'
      },
      {
        q: 'How do I add/drop subjects after registration?',
        a: 'Use the Change of Matriculation (CoM) process through SAIS during the official CoM period. KAPLAG shows your saved plan only.'
      },
      {
        q: 'Why can\'t I see my block/PE/NSTP options?',
        a: 'Options are filtered by your program and year level. Contact your College Secretary if options are missing.'
      },
      {
        q: 'Does saving in KAPLAG officially enroll me?',
        a: '<strong>No.</strong> KAPLAG is a planning tool only. You must complete enrollment in SAIS (Student Academic Information System) during the official registration period.'
      }
    ]
  },
  {
    category: 'GRADES & RECORDS',
    questions: [
      {
        q: 'When are grades posted?',
        a: 'Grade submission deadlines are set by OUR. Midterm grades typically appear 2-3 weeks after exams; final grades 3-4 weeks after finals week.'
      },
      {
        q: 'How is GWA calculated?',
        a: 'General Weighted Average = Σ(Grade × Units) / Σ(Units). Only courses with numeric grades are included. See the Grades page for your computed GWA.'
      },
      {
        q: 'I see an error in my grades. Who do I contact?',
        a: 'Contact your course instructor first. For official grade corrections, file a Grade Correction Request through your College Secretary.'
      }
    ]
  },
  {
    category: 'FEES & DOCUMENTS',
    questions: [
      {
        q: 'How do I request a document (TOR, Certifications, etc.)?',
        a: 'Go to Fees & Documents → Document Requests, select the document type, fill in the purpose, and submit. Pay the fee at the Cashier\'s Office.'
      },
      {
        q: 'What are the processing times?',
        a: 'Certificate of Registration: 1-2 days. Transcript of Records: 5-10 working days. Certifications: 2-3 working days. Rush requests may be available for a fee.'
      },
      {
        q: 'Can I pay fees online?',
        a: 'Online payment integration is being developed. Currently, pay at the UP Mindanao Cashier\'s Office or through authorized payment channels announced by the Accounting Office.'
      }
    ]
  },
  {
    category: 'TECHNICAL',
    questions: [
      {
        q: 'The page isn\'t loading / looks broken. What should I do?',
        a: 'Try: (1) Hard refresh (Ctrl+Shift+R), (2) Clear browser cache, (3) Try a different browser. If persistent, report via the chat below.'
      },
      {
        q: 'Does KAPLAG work on mobile?',
        a: 'Yes, KAPLAG is responsive and works on mobile browsers. For best experience, use Chrome, Firefox, or Safari (latest versions).'
      },
      {
        q: 'Is my data saved if I close the browser?',
        a: 'KAPLAG uses session storage. Your data persists across page reloads but is cleared when you close the browser tab/window or log out. For official records, use SAIS.'
      },
      {
        q: 'How do I switch languages?',
        a: 'Click the language toggle (Fil/Eng) in the top header. This switches between English and Tagalog for all interface text.'
      }
    ]
  }
];

const HOTLINES = [
  {
    category: 'ACADEMIC',
    items: [
      { name: 'Office of the University Registrar (OUR)', phone: '+63 (82) 293 0016', email: 'our@upmin.edu.ph', hours: 'Mon-Fri, 8:00 AM - 5:00 PM' },
      { name: 'Office of Student Affairs (OSA)', phone: '+63 (82) 293 0016 local 103', email: 'osa@upmin.edu.ph', hours: 'Mon-Fri, 8:00 AM - 5:00 PM' },
      { name: 'College of Science and Mathematics (CSM)', phone: '+63 (82) 293 0016 local 201', email: 'csm@upmin.edu.ph', hours: 'Mon-Fri, 8:00 AM - 5:00 PM' },
      { name: 'College of Humanities and Social Sciences (CHSS)', phone: '+63 (82) 293 0016 local 202', email: 'chss@upmin.edu.ph', hours: 'Mon-Fri, 8:00 AM - 5:00 PM' },
      { name: 'School of Management (SOM)', phone: '+63 (82) 293 0016 local 203', email: 'som@upmin.edu.ph', hours: 'Mon-Fri, 8:00 AM - 5:00 PM' }
    ]
  },
  {
    category: 'SUPPORT SERVICES',
    items: [
      { name: 'UP Mindanao Cashier\'s Office', phone: '+63 (82) 293 0016 local 105', email: 'cashier@upmin.edu.ph', hours: 'Mon-Fri, 8:00 AM - 4:00 PM' },
      { name: 'University Library', phone: '+63 (82) 293 0016 local 106', email: 'library@upmin.edu.ph', hours: 'Mon-Fri, 8:00 AM - 7:00 PM; Sat, 8:00 AM - 5:00 PM' },
      { name: 'Health Services Unit', phone: '+63 (82) 293 0016 local 107', email: 'hsu@upmin.edu.ph', hours: 'Mon-Fri, 8:00 AM - 5:00 PM' },
      { name: 'Guidance and Counseling Office', phone: '+63 (82) 293 0016 local 108', email: 'guidance@upmin.edu.ph', hours: 'Mon-Fri, 8:00 AM - 5:00 PM' },
      { name: 'ICT Support (Technical Issues)', phone: '+63 (82) 293 0016 local 110', email: 'ict@upmin.edu.ph', hours: 'Mon-Fri, 8:00 AM - 5:00 PM' }
    ]
  },
  {
    category: 'EMERGENCY',
    items: [
      { name: 'UP Mindanao Security Office', phone: '+63 (82) 293 0016 local 109', email: 'security@upmin.edu.ph', hours: '24/7' },
      { name: 'Campus Emergency Hotline', phone: '+63 (82) 293 0016 local 911', email: '', hours: '24/7' },
      { name: 'Philippine National Police (Mintal)', phone: '+63 (82) 293 0111', email: '', hours: '24/7' },
      { name: 'Bureau of Fire Protection (Davao)', phone: '+63 (82) 227 2777', email: '', hours: '24/7' }
    ]
  }
];

const INITIAL_CHAT_MESSAGES = [
  {
    id: 1,
    sender: 'bot',
    text: 'Hi! 👋 Welcome to KAPLAG Help. I\'m your virtual assistant. How can I help you today?',
    time: new Date()
  },
  {
    id: 2,
    sender: 'bot',
    text: 'You can ask me about:\n• Registration & enrollment\n• Grades & GWA\n• Document requests\n• Fees & payments\n• Technical issues\n\nOr type "agent" to connect with a live operator (demo).',
    time: new Date(Date.now() + 1000)
  }
];

const BOT_RESPONSES = {
  registration: 'For registration concerns, check the Registration page for your saved plan. Official enrollment is done in SAIS during the announced period. Need the registration schedule? Check Announcements!',
  grades: 'Your grades and GWA are on the Grades page. Grades are posted after the faculty submission deadline. For grade corrections, contact your instructor or College Secretary.',
  fees: 'Document requests and fee breakdowns are on the Fees & Documents page. Processing times vary by document type. Payments are currently made at the Cashier\'s Office.',
  schedule: 'Your class schedule is on the Class Schedule page. You can view by day and see room assignments. For conflicts, consult your College Secretary.',
  documents: 'TOR, Certifications, and other documents can be requested via Fees & Documents → Document Requests. Bring your UP ID when claiming.',
  technical: 'Try: (1) Hard refresh (Ctrl+Shift+R), (2) Clear cache, (3) Different browser. If the issue persists, describe it here and I\'ll log it for the dev team.',
  default: 'I\'m a demo bot with limited responses. For detailed help, check the FAQ tab or contact the relevant office via the Hotline tab. Type "agent" to simulate connecting to a live operator.',
  agent: '🔄 Connecting you to a live operator... (Demo mode: In production, this would route to a real support agent via chat widget integration like Intercom, Crisp, or custom WebSocket.)'
};

function HelpButton({ onOpen }) {
  const { translate } = useTranslation();

  return (
    <button
      type="button"
      className="btn-floating help-fab"
      onClick={onOpen}
      aria-label={translate('Help & Support')}
      title={translate('Help & Support')}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
      <span className="help-fab-pulse" aria-hidden="true"></span>
    </button>
  );
}

function HelpModal({ isOpen, onClose }) {
  const { translate, language } = useTranslation();
  const [activeTab, setActiveTab] = useState('faq');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [chatMessages, setChatMessages] = useState(INITIAL_CHAT_MESSAGES);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const modalRef = useRef(null);
  const previousActiveElement = useRef(null);

  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement;
      modalRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      previousActiveElement.current?.focus();
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'Tab') {
      const focusable = modalRef.current?.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    }
  };

  const filteredFaqs = FAQ_DATA.flatMap(cat => cat.questions.map(q => ({ ...q, category: cat.category })))
    .filter(faq => faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || faq.a.toLowerCase().includes(searchQuery.toLowerCase()));

  const sendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = { id: Date.now(), sender: 'user', text: chatInput.trim(), time: new Date() };
    setChatMessages(prev => [...prev, userMsg]);
    const input = chatInput.trim().toLowerCase();
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      let response = BOT_RESPONSES.default;
      if (input.includes('regist')) response = BOT_RESPONSES.registration;
      else if (input.includes('grade') || input.includes('gwa')) response = BOT_RESPONSES.grades;
      else if (input.includes('fee') || input.includes('payment') || input.includes('pay')) response = BOT_RESPONSES.fees;
      else if (input.includes('sched') || input.includes('class')) response = BOT_RESPONSES.schedule;
      else if (input.includes('document') || input.includes('tor') || input.includes('certif')) response = BOT_RESPONSES.documents;
      else if (input.includes('technical') || input.includes('bug') || input.includes('error') || input.includes('broken')) response = BOT_RESPONSES.technical;
      else if (input === 'agent') response = BOT_RESPONSES.agent;

      setChatMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: response, time: new Date() }]);
      setIsTyping(false);
    }, 800 + Math.random() * 600);
  };

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  if (!isOpen) return null;

  return (
    <div className="help-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="help-modal-title">
      <div className="help-modal" ref={modalRef} onClick={e => e.stopPropagation()} tabIndex="-1" onKeyDown={handleKeyDown}>
        <header className="help-modal-header">
          <div className="help-modal-brand">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <span>{translate('Help & Support')}</span>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label={translate('Close help')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </header>

        <nav className="help-tabs" role="tablist" aria-label={translate('Help categories')}>
          <button
            role="tab"
            aria-selected={activeTab === 'faq'}
            aria-controls="faq-panel"
            id="faq-tab"
            className={`help-tab ${activeTab === 'faq' ? 'active' : ''}`}
            onClick={() => setActiveTab('faq')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <span>{translate('FAQ')}</span>
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'hotline'}
            aria-controls="hotline-panel"
            id="hotline-tab"
            className={`help-tab ${activeTab === 'hotline' ? 'active' : ''}`}
            onClick={() => setActiveTab('hotline')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>{translate('Hotlines')}</span>
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'chat'}
            aria-controls="chat-panel"
            id="chat-tab"
            className={`help-tab ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span>{translate('Live Chat')}</span>
            <span className="chat-badge">DEMO</span>
          </button>
        </nav>

        <div className="help-tab-panels">
          <div role="tabpanel" id="faq-panel" aria-labelledby="faq-tab" className={`help-tab-panel ${activeTab === 'faq' ? 'active' : ''}`}>
            <div className="faq-search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="search"
                placeholder={translate('Search FAQ...')}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                aria-label={translate('Search FAQ')}
                className="faq-search-input"
              />
            </div>
            <div className="faq-list">
              {filteredFaqs.length === 0 ? (
                <div className="faq-empty">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="8" y1="8" x2="14" y2="14" />
                    <line x1="14" y1="8" x2="8" y2="14" />
                  </svg>
                  <p>{translate('No matching questions found.')}</p>
                  <button type="button" className="btn-link" onClick={() => setSearchQuery('')}>{translate('Clear search')}</button>
                </div>
              ) : (
                filteredFaqs.map((faq, idx) => (
                  <details key={idx} className="faq-item" open={expandedFaq === idx}>
                    <summary onClick={() => toggleFaq(idx)} className="faq-question">
                      <span className="faq-category">{faq.category}</span>
                      <span>{faq.q}</span>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </summary>
                    <div className="faq-answer" dangerouslySetInnerHTML={{ __html: faq.a }} />
                  </details>
                ))
              )}
            </div>
          </div>

          <div role="tabpanel" id="hotline-panel" aria-labelledby="hotline-tab" className={`help-tab-panel ${activeTab === 'hotline' ? 'active' : ''}`}>
            <div className="hotline-list">
              {HOTLINES.map((cat, catIdx) => (
                <section key={catIdx} className="hotline-category">
                  <h3 className="hotline-category-title">{cat.category}</h3>
                  <div className="hotline-cards">
                    {cat.items.map((item, itemIdx) => (
                      <article key={itemIdx} className="hotline-card">
                        <header>
                          <h4>{item.name}</h4>
                          <span className="hotline-hours">{item.hours}</span>
                        </header>
                        <div className="hotline-contact">
                          <a href={`tel:${item.phone.replace(/\s/g, '')}`} className="hotline-phone">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                            <span>{item.phone}</span>
                          </a>
                          {item.email && (
                            <a href={`mailto:${item.email}`} className="hotline-email">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                <polyline points="22,6 12,13 2,6" />
                              </svg>
                              <span>{item.email}</span>
                            </a>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>

          <div role="tabpanel" id="chat-panel" aria-labelledby="chat-tab" className={`help-tab-panel ${activeTab === 'chat' ? 'active' : ''}`}>
            <div className="chat-container">
              <div className="chat-messages" role="log" aria-live="polite" aria-label={translate('Chat messages')}>
                {chatMessages.map(msg => (
                  <div key={msg.id} className={`chat-message ${msg.sender}`}>
                    <div className="chat-bubble">
                      <p style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{msg.text}</p>
                      <time className="chat-time">{msg.time.toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit' })}</time>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="chat-message bot typing-indicator">
                    <div className="chat-bubble">
                      <span className="typing-dots"><span></span><span></span><span></span></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
              <form onSubmit={sendMessage} className="chat-input-form">
                <input
                  type="text"
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  placeholder={translate('Type your message...')}
                  aria-label={translate('Chat input')}
                  className="chat-input"
                  disabled={isTyping}
                  autoComplete="off"
                />
                <button type="submit" className="btn-primary chat-send" disabled={!chatInput.trim() || isTyping} aria-label={translate('Send message')}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </form>
              <p className="chat-disclaimer">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {translate('Demo mode: Responses are simulated. In production, this connects to a live support agent.')}
              </p>
            </div>
          </div>
        </div>

        <footer className="help-modal-footer">
          <p className="help-footer-note">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            {translate('KAPLAG is a student portal prototype. For official transactions, use SAIS or visit the relevant UP Mindanao office.')}
          </p>
        </footer>
      </div>
    </div>
  );
}

export function HelpWidget({ isOpen, onOpen, onClose, showFloatingButton = true }) {
  return (
    <>
      {showFloatingButton && <HelpButton onOpen={onOpen} />}
      <HelpModal isOpen={isOpen} onClose={onClose} />
    </>
  );
}

export default HelpWidget;