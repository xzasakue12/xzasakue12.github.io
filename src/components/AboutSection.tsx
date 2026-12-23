import { useEffect, useState } from 'react';
import {
  Database,
  Monitor,
  Play,
  Radio,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { HeroShowcase } from './HeroShowcase';
import { ShowreelModal } from './ShowreelModal';
import { TechIcon } from './TechIcon';
import {
  handleMagneticMove,
  handleSpotlightMove,
  resetMagnetic,
} from '../lib/pointer';
import {
  ABOUT_PARAGRAPHS,
  Lang,
  PROFILE,
  QUICK_STATS,
  SERVICES,
  SKILL_MARQUEE_ROWS,
  ServiceItem,
  UI_COPY,
} from '../data/portfolio';

interface AboutSectionProps {
  lang: Lang;
}

function renderServiceIcon(icon: ServiceItem['icon']) {
  switch (icon) {
    case 'smartphone':
      return <Smartphone size={24} />;
    case 'monitor':
      return <Monitor size={24} />;
    case 'shield':
      return <ShieldCheck size={24} />;
    case 'radio':
      return <Radio size={24} />;
    case 'rocket':
      return <Rocket size={24} />;
    case 'database':
      return <Database size={24} />;
  }
}

function shouldRunMicroReveal(): boolean {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    return window.sessionStorage.getItem('portfolio_intro_seen') !== '1';
  } catch {
    return false;
  }
}

export function AboutSection({ lang }: AboutSectionProps) {
  const [revealIntro] = useState<boolean>(shouldRunMicroReveal);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [showreelIndex, setShowreelIndex] = useState(0);

  useEffect(() => {
    if (!revealIntro) return;
    try {
      window.sessionStorage.setItem('portfolio_intro_seen', '1');
    } catch {
      // Ignore storage errors
    }
  }, [revealIntro]);

  const openShowreel = (initialIndex = 0) => {
    setShowreelIndex(initialIndex);
    setShowreelOpen(true);
  };

  const aiPrompt = encodeURIComponent(
    lang === 'th'
      ? `สรุปประวัติและจุดเด่นของ ${PROFILE.name} (${PROFILE.role.en}: ${PROFILE.stackLine}) ที่มีผลงานแอป Production 3 แอป (Thailand Tourist Police, Salaya Market, Jetts TH) เว็บแพลตฟอร์มหอพักมหาวิทยาลัย (React 19 / TypeScript) และเว็บเดโม จากพอร์ตโฟลิโอ ${PROFILE.siteUrl}`
      : `Tell me about ${PROFILE.name}, a ${PROFILE.role.en} (${PROFILE.stackLine}) with 3 shipped production apps (Thailand Tourist Police, Salaya Market, Jetts TH), a university dormitory web platform (React 19 / TypeScript) and live web demos, based on ${PROFILE.siteUrl}`
  );

  return (
    <article className={`section-fade ${revealIntro ? 'studio-reveal' : ''}`}>
      <header className="section-header">
        <h2 className="section-title">{UI_COPY.about.title[lang]}</h2>
      </header>

      <section className="intro">
        <div className="intro-copy">
          <small className="reveal-step reveal-1">
            {PROFILE.stackLine.toUpperCase()} · iOS · ANDROID · WEB
          </small>
          <h3 className="reveal-step reveal-2">
            {lang === 'th'
              ? 'จากต้นแบบสู่แอปและเว็บที่คนใช้จริง'
              : 'From prototype to app store and the web.'}
          </h3>
          <p className="reveal-step reveal-3">
            {lang === 'th'
              ? 'ผมพัฒนาแอปด้วย Flutter ทั้งระบบแจ้งเหตุ SOS กระเป๋าเงินดิจิทัล และแอปฟิตเนส และทำหน้าเว็บแบบโต้ตอบด้วย React, TypeScript และ three.js'
              : 'I build Flutter apps for real-world tasks, from sending an SOS to paying at a market or checking in at the gym, plus interactive web front-ends with React, TypeScript and three.js.'}
          </p>
          <div className="actions reveal-step reveal-4">
            <a
              href="#portfolio"
              className="action-primary"
              onPointerMove={handleMagneticMove}
              onPointerLeave={resetMagnetic}
            >
              {lang === 'th' ? 'ดูผลงาน' : 'Explore work'} ↗
            </a>
            <button
              type="button"
              className="action-showreel"
              onClick={() => openShowreel(0)}
              onPointerMove={handleMagneticMove}
              onPointerLeave={resetMagnetic}
            >
              <Play size={13} />
              <span>{lang === 'th' ? 'โหมด Showreel' : 'Interactive Lab'}</span>
            </button>
            <a
              href={PROFILE.resumePdfPath}
              download
              className="action-ghost"
              onPointerMove={handleMagneticMove}
              onPointerLeave={resetMagnetic}
            >
              {lang === 'th' ? 'ดาวน์โหลด CV' : 'Download CV'} ↓
            </a>
          </div>
        </div>

        <div className="reveal-step reveal-3">
          <HeroShowcase lang={lang} onOpenShowreel={openShowreel} />
        </div>
      </section>

      <div className="about-paragraphs">
        {ABOUT_PARAGRAPHS[lang].map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="stats-grid">
        {QUICK_STATS.map((stat) => (
          <div
            key={stat.value}
            className="stat-card spotlight-card"
            onPointerMove={handleSpotlightMove}
          >
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label[lang]}</div>
          </div>
        ))}
      </div>

      <section aria-labelledby="services-heading">
        <h3 id="services-heading" className="subsection-title">
          {UI_COPY.about.whatImDoing[lang]}
        </h3>

        <div className="services-grid">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="service-card spotlight-card"
              onPointerMove={handleSpotlightMove}
            >
              <div className="service-icon-box" aria-hidden="true">
                {renderServiceIcon(service.icon)}
              </div>
              <div>
                <h4 className="service-title">{service.title[lang]}</h4>
                <p className="service-desc">{service.description[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="skills-heading">
        <h3 id="skills-heading" className="subsection-title">
          {UI_COPY.about.skillsTitle[lang]}
        </h3>

        <div className="marquee-stack" aria-label={UI_COPY.about.skillsTitle[lang]}>
          {SKILL_MARQUEE_ROWS.map((row, rowIndex) => {
            const duplicated = [...row, ...row];
            return (
              <div
                key={rowIndex}
                className={`marquee-row ${rowIndex % 2 === 1 ? 'reverse' : ''}`}
              >
                {duplicated.map((skill, idx) => (
                  <div key={`${skill.name}-${idx}`} className="skill-chip">
                    <span className="skill-icon-wrap" aria-hidden="true">
                      <TechIcon icon={skill.icon} color={skill.color} />
                    </span>
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </section>

      <div className="ask-ai-box">
        <h4 className="ask-ai-title">{UI_COPY.about.askAiTitle[lang]}</h4>
        <p className="ask-ai-hint">{UI_COPY.about.askAiHint[lang]}</p>
        <div className="ask-ai-links">
          <a
            href={`https://chatgpt.com/?q=${aiPrompt}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ai-pill"
          >
            <Sparkles size={14} />
            ChatGPT
          </a>
          <a
            href={`https://claude.ai/new?q=${aiPrompt}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ai-pill"
          >
            <Sparkles size={14} />
            Claude
          </a>
          <a
            href={`https://gemini.google.com/app?q=${aiPrompt}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ai-pill"
          >
            <Sparkles size={14} />
            Gemini
          </a>
        </div>
      </div>

      <ShowreelModal
        open={showreelOpen}
        initialIndex={showreelIndex}
        lang={lang}
        onClose={() => setShowreelOpen(false)}
      />
    </article>
  );
}
