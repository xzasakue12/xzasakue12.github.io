import {
  Database,
  Monitor,
  Radio,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { TechIcon } from './TechIcon';
import {
  handleMagneticMove,
  handleShowcaseTilt,
  handleSpotlightMove,
  resetMagnetic,
  resetShowcaseTilt,
} from '../lib/pointer';
import {
  ABOUT_PARAGRAPHS,
  Lang,
  PROFILE,
  PROJECTS,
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

export function AboutSection({ lang }: AboutSectionProps) {
  const aiPrompt = encodeURIComponent(
    lang === 'th'
      ? `สรุปประวัติและจุดเด่นของ ${PROFILE.name} (${PROFILE.role.en}: ${PROFILE.stackLine}) ที่มีผลงานแอป Production 3 แอป (Thailand Tourist Police, Salaya Market, Jetts TH) เว็บแพลตฟอร์มหอพักมหาวิทยาลัย (React 19 / TypeScript) และเว็บเดโม จากพอร์ตโฟลิโอ ${PROFILE.siteUrl}`
      : `Tell me about ${PROFILE.name}, a ${PROFILE.role.en} (${PROFILE.stackLine}) with 3 shipped production apps (Thailand Tourist Police, Salaya Market, Jetts TH), a university dormitory web platform (React 19 / TypeScript) and live web demos, based on ${PROFILE.siteUrl}`
  );

  return (
    <article className="section-fade">
      <header className="section-header">
        <h2 className="section-title">{UI_COPY.about.title[lang]}</h2>
      </header>

      <section className="intro">
        <div>
          <small>{PROFILE.stackLine.toUpperCase()} · iOS · ANDROID · WEB</small>
          <h3>{lang === 'th' ? 'จากต้นแบบสู่แอปและเว็บที่คนใช้จริง' : 'From prototype to app store and the web.'}</h3>
          <p>{lang === 'th'
            ? 'ผมพัฒนาแอปด้วย Flutter ทั้งระบบแจ้งเหตุ SOS กระเป๋าเงินดิจิทัล และแอปฟิตเนส และทำหน้าเว็บแบบโต้ตอบด้วย React, TypeScript และ three.js'
            : 'I build Flutter apps for real-world tasks, from sending an SOS to paying at a market or checking in at the gym, plus interactive web front-ends with React, TypeScript and three.js.'}</p>
          <div className="actions">
            <a
              href="#portfolio"
              onPointerMove={handleMagneticMove}
              onPointerLeave={resetMagnetic}
            >
              {lang === 'th' ? 'ดูผลงาน' : 'Explore work'} ↗
            </a>
            <a
              href={PROFILE.resumePdfPath}
              download
              onPointerMove={handleMagneticMove}
              onPointerLeave={resetMagnetic}
            >
              {lang === 'th' ? 'ดาวน์โหลด CV' : 'Download CV'} ↓
            </a>
          </div>
        </div>
        <a
          className="showcase"
          href="#portfolio"
          aria-label={UI_COPY.nav.portfolio[lang]}
          onPointerMove={handleShowcaseTilt}
          onPointerLeave={resetShowcaseTilt}
        >
          <span className="showcase-stage" aria-hidden="true">
            {PROJECTS.slice(0, 3).map((item) => (
              <img key={item.id} src={item.coverImage.replace('cover.jpg', 'screen-1.jpg')} alt={item.title} />
            ))}
          </span>
        </a>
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
    </article>
  );
}
