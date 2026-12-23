import { FormEvent, useState } from 'react';
import { ExternalLink, MapPin, Send } from 'lucide-react';
import { Lang, PROFILE, UI_COPY } from '../data/portfolio';
import { handleMagneticMove, resetMagnetic } from '../lib/pointer';

interface ContactSectionProps {
  lang: Lang;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    setSubmitting(true);
    setStatusMessage(null);

    if (PROFILE.web3formsAccessKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: PROFILE.web3formsAccessKey,
            name,
            email,
            subject: subject || `Portfolio Contact from ${name}`,
            message,
          }),
        });
        const data = await res.json();
        if (data.success) {
          setStatusMessage(UI_COPY.contact.sentSuccess[lang]);
          setName('');
          setEmail('');
          setSubject('');
          setMessage('');
          setSubmitting(false);
          return;
        }
      } catch {
        // Fall through to mailto draft
      }
    }

    // Zero-backend fallback that works immediately on GitHub Pages
    const mailSubject = encodeURIComponent(
      subject || `[Portfolio] Message from ${name}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setStatusMessage(UI_COPY.contact.mailtoFallback[lang]);
    setSubmitting(false);
  };

  return (
    <article className="section-fade">
      <header className="section-header">
        <h2 className="section-title">{UI_COPY.contact.title[lang]}</h2>
      </header>

      {/* Lazy-Loaded Dark Map Preview */}
      <div className="map-card">
        <a
          href="https://maps.google.com/?q=Bangkok,Thailand"
          target="_blank"
          rel="noopener noreferrer"
          className="map-top-link"
        >
          {UI_COPY.contact.openGoogleMaps[lang]}
          <ExternalLink size={13} />
        </a>

        {mapLoaded ? (
          <iframe
            title="Bangkok, Thailand Map"
            className="map-iframe"
            loading="lazy"
            src="https://www.openstreetmap.org/export/embed.html?bbox=100.43%2C13.68%2C100.62%2C13.84&layer=mapnik&marker=13.7563%2C100.5018"
          />
        ) : (
          <div className="map-overlay">
            <div className="map-pin-ring" aria-hidden="true">
              <MapPin size={24} />
            </div>
            <strong style={{ fontSize: '1.05rem' }}>
              {UI_COPY.contact.mapTitle[lang]}
            </strong>
            <p
              style={{
                fontSize: '0.84rem',
                color: 'var(--text-muted)',
                maxWidth: 420,
              }}
            >
              {UI_COPY.contact.mapSubtitle[lang]}
            </p>
            <button
              type="button"
              className="btn-primary"
              style={{ marginTop: 6 }}
              onClick={() => setMapLoaded(true)}
              onPointerMove={handleMagneticMove}
              onPointerLeave={resetMagnetic}
            >
              <MapPin size={16} />
              {UI_COPY.contact.loadMap[lang]}
            </button>
          </div>
        )}
      </div>

      {/* Contact Form */}
      <section aria-labelledby="contact-form-heading">
        <h3 id="contact-form-heading" className="subsection-title">
          {UI_COPY.contact.formTitle[lang]}
        </h3>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="hp_field"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="hp-field"
            aria-hidden="true"
          />

          <div className="form-grid-2">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={UI_COPY.contact.namePlaceholder[lang]}
              className="form-input"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={UI_COPY.contact.emailPlaceholder[lang]}
              className="form-input"
            />
          </div>

          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={UI_COPY.contact.subjectPlaceholder[lang]}
            className="form-input"
          />

          <textarea
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={UI_COPY.contact.messagePlaceholder[lang]}
            className="form-textarea"
          />

          <div className="form-footer">
            <div>
              {statusMessage && (
                <p className="form-status" role="status">
                  {statusMessage}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary"
              onPointerMove={handleMagneticMove}
              onPointerLeave={resetMagnetic}
            >
              <Send size={16} />
              {submitting
                ? UI_COPY.contact.sending[lang]
                : UI_COPY.contact.send[lang]}
            </button>
          </div>
        </form>
      </section>
    </article>
  );
}
