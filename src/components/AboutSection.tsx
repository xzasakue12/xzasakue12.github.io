import {
  Database,
  Radio,
  Rocket,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { TechIcon } from './TechIcon';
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
      ? `สรุปประวัติและจุดเด่นของ ${PROFILE.name} (Flutter Mobile Application Developer) ที่มีผลงานแอป Production 3 แอป (Thailand Tourist Police, Salaya Market, Jetts TH) จากพอร์ตโฟลิโอ ${PROFILE.siteUrl}`
      : `Tell me about ${PROFILE.name}, a Flutter Mobile Application Developer with 3 shipped production apps (Thailand Tourist Police, Salaya Market, Jetts TH), based on ${PROFILE.siteUrl}`
  );

  return (
    <article className="section-fade">
      <header className="section-header">
        <h2 className="section-title">{UI_COPY.about.title[lang]}</h2>
      </header>

      <div className="about-paragraphs">
        {ABOUT_PARAGRAPHS[lang].map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="stats-grid">
        {QUICK_STATS.map((stat) => (
          <div key={stat.value} className="stat-card">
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
            <div key={service.id} className="service-card">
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
