import { Lang, UI_COPY } from '../data/portfolio';

export type TabId = 'about' | 'resume' | 'portfolio' | 'contact';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

const TABS: TabId[] = ['about', 'resume', 'portfolio', 'contact'];

export function Navbar({
  activeTab,
  onSelectTab,
  lang,
  onChangeLang,
}: NavbarProps) {
  return (
    <nav className="navbar" aria-label="Main Navigation">
      <div className="nav-tabs" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            className={`nav-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => onSelectTab(tab)}
          >
            {UI_COPY.nav[tab][lang]}
          </button>
        ))}
      </div>

      <div className="lang-toggle" role="group" aria-label="Language switcher">
        <button
          type="button"
          className={`lang-option ${lang === 'en' ? 'active' : ''}`}
          onClick={() => onChangeLang('en')}
          aria-pressed={lang === 'en'}
        >
          EN
        </button>
        <button
          type="button"
          className={`lang-option ${lang === 'th' ? 'active' : ''}`}
          onClick={() => onChangeLang('th')}
          aria-pressed={lang === 'th'}
        >
          ไทย
        </button>
      </div>
    </nav>
  );
}
