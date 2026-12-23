import { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Eye,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Smartphone,
} from 'lucide-react';
import { Lang, PROFILE, UI_COPY } from '../data/portfolio';

interface SidebarProps {
  lang: Lang;
  onOpenAvatar: () => void;
}

function formatBangkokTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: PROFILE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function Sidebar({ lang, onOpenAvatar }: SidebarProps) {
  const [contactsOpen, setContactsOpen] = useState(false);
  const [localTime, setLocalTime] = useState<string>(() => formatBangkokTime());
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLocalTime(formatBangkokTime());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <aside className="bento-card sidebar" aria-label="Developer Profile">
      <div className="sidebar-top">
        <button
          type="button"
          className="avatar-trigger"
          onClick={onOpenAvatar}
          aria-label={UI_COPY.sidebar.viewPhoto[lang]}
          title={UI_COPY.sidebar.viewPhoto[lang]}
        >
          <img src={PROFILE.avatar} alt={PROFILE.name} />
          <span className="avatar-zoom-hint" aria-hidden="true">
            <Eye size={20} />
          </span>
        </button>

        <div className="sidebar-identity">
          <h1 className="sidebar-name">
            {lang === 'th' ? PROFILE.nameTh : PROFILE.name}
          </h1>
          <span className="role-pill">{PROFILE.role[lang]}</span>
          <div className="availability-pill">
            <span className="availability-dot" aria-hidden="true" />
            <span>{lang === 'th' ? 'พร้อมรับงาน' : 'Open for work'}</span>
          </div>
        </div>

        <button
          type="button"
          className="sidebar-toggle-btn"
          onClick={() => setContactsOpen((prev) => !prev)}
          aria-expanded={contactsOpen}
          aria-label={
            contactsOpen
              ? UI_COPY.sidebar.hideContacts[lang]
              : UI_COPY.sidebar.showContacts[lang]
          }
        >
          <span className="sidebar-toggle-text">
            {contactsOpen
              ? UI_COPY.sidebar.hideContacts[lang]
              : UI_COPY.sidebar.showContacts[lang]}
          </span>
          {contactsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      <div className={`sidebar-details ${contactsOpen ? 'open' : ''}`}>
        <div className="sidebar-divider" />

        <ul className="contact-list">
          <li className="contact-row">
            <div className="icon-box" aria-hidden="true">
              <Mail size={18} />
            </div>
            <div className="contact-meta">
              <span className="contact-label">{UI_COPY.sidebar.email[lang]}</span>
              <div className="contact-value-wrap">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="contact-value"
                  title={PROFILE.email}
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  className="copy-mini-btn"
                  onClick={handleCopyEmail}
                  aria-label={UI_COPY.contact.copyEmail[lang]}
                  title={
                    copiedEmail
                      ? UI_COPY.sidebar.copied[lang]
                      : UI_COPY.contact.copyEmail[lang]
                  }
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
            </div>
          </li>

          <li className="contact-row">
            <div className="icon-box" aria-hidden="true">
              <Phone size={18} />
            </div>
            <div className="contact-meta">
              <span className="contact-label">{UI_COPY.sidebar.phone[lang]}</span>
              <a href={`tel:${PROFILE.phone}`} className="contact-value">
                {PROFILE.phoneFormatted}
              </a>
            </div>
          </li>

          <li className="contact-row">
            <div className="icon-box" aria-hidden="true">
              <MapPin size={18} />
            </div>
            <div className="contact-meta">
              <span className="contact-label">{UI_COPY.sidebar.location[lang]}</span>
              <span className="contact-value">{PROFILE.location[lang]}</span>
            </div>
          </li>

          <li className="contact-row">
            <div className="icon-box" aria-hidden="true">
              <Clock size={18} />
            </div>
            <div className="contact-meta">
              <span className="contact-label">{UI_COPY.sidebar.localTime[lang]}</span>
              <span className="contact-value">
                {localTime} ({PROFILE.utcOffset})
              </span>
            </div>
          </li>
        </ul>

        <div className="sidebar-divider" />

        <div className="social-row">
          {PROFILE.socials.github && (
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={18} />
            </a>
          )}
          {PROFILE.socials.linkedin && (
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          )}
          {PROFILE.socials.googlePlay && (
            <a
              href={PROFILE.socials.googlePlay}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Google Play Apps"
              title="Google Play Apps"
            >
              <Smartphone size={18} />
            </a>
          )}
          {PROFILE.socials.email && (
            <a
              href={PROFILE.socials.email}
              className="social-link"
              aria-label="Email"
              title="Email"
            >
              <Mail size={18} />
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}
