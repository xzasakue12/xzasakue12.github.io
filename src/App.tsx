import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Navbar, TabId } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ResumeSection } from './components/ResumeSection';
import { Sidebar } from './components/Sidebar';
import { Lang, PROFILE, UI_COPY } from './data/portfolio';

const VALID_TABS: TabId[] = ['about', 'resume', 'portfolio', 'contact'];

function getInitialTab(): TabId {
  const hash = window.location.hash.replace('#', '') as TabId;
  return VALID_TABS.includes(hash) ? hash : 'about';
}

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('portfolio_lang');
    if (saved === 'en' || saved === 'th') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>(getInitialTab);
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    window.history.replaceState(null, '', `#${tab}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeLang = (nextLang: Lang) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem('portfolio_lang', nextLang);
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    const tabTitle = UI_COPY.nav[activeTab][lang];
    document.title = `${tabTitle} — ${PROFILE.name}`;
  }, [activeTab, lang]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as TabId;
      if (VALID_TABS.includes(hash)) {
        setActiveTab(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!avatarModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAvatarModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [avatarModalOpen]);

  return (
    <div className="portfolio-shell">
      <Sidebar lang={lang} onOpenAvatar={() => setAvatarModalOpen(true)} />

      <main className="bento-card main-content">
        <Navbar
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          lang={lang}
          onChangeLang={handleChangeLang}
        />

        {activeTab === 'about' && <AboutSection lang={lang} />}
        {activeTab === 'resume' && <ResumeSection lang={lang} />}
        {activeTab === 'portfolio' && <PortfolioSection lang={lang} />}
        {activeTab === 'contact' && <ContactSection lang={lang} />}
      </main>

      {avatarModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={PROFILE.name}
          onClick={() => setAvatarModalOpen(false)}
        >
          <div className="photo-lightbox" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setAvatarModalOpen(false)}
              aria-label="Close photo"
            >
              <X size={18} />
            </button>
            <img src={PROFILE.avatar} alt={PROFILE.name} />
            <p
              style={{
                marginTop: 14,
                fontWeight: 700,
                color: 'var(--text-primary)',
              }}
            >
              {PROFILE.name}
            </p>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {PROFILE.role[lang]}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
