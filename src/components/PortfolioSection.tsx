import { useEffect, useState } from 'react';
import {
  ArrowDown,
  Code2,
  ExternalLink,
  Eye,
  FolderTree,
  Github,
  Globe,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Smartphone,
  X,
} from 'lucide-react';
import {
  Lang,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  UI_COPY,
} from '../data/portfolio';
import { handleSpotlightMove } from '../lib/pointer';

interface PortfolioSectionProps {
  lang: Lang;
}

type ModalTab = 'ui' | 'architecture';

const CATEGORIES: ProjectCategory[] = [
  'all',
  'govtech',
  'fintech',
  'fitness',
  'business',
  'web',
  'research',
];

function GooglePlayIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
    </svg>
  );
}

export function PortfolioSection({ lang }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [modalTab, setModalTab] = useState<ModalTab>('ui');

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  const openProjectModal = (project: ProjectItem) => {
    setActiveProject(project);
    setActiveSlideIndex(0);
    setModalTab('ui');
  };

  return (
    <article className="section-fade">
      <header className="section-header">
        <h2 className="section-title">{UI_COPY.portfolio.title[lang]}</h2>
        <p className="section-lead">{UI_COPY.portfolio.subtitle[lang]}</p>
      </header>

      {/* Category Filter Bar */}
      <div className="filter-bar" role="tablist" aria-label="Project categories">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category}
            className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {UI_COPY.portfolio.filters[category][lang]}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="project-card spotlight-card"
            onPointerMove={handleSpotlightMove}
          >
            <button
              type="button"
              className="project-thumb-btn"
              onClick={() => openProjectModal(project)}
              aria-label={`${project.title} — ${UI_COPY.portfolio.viewDetails[lang]}`}
            >
              <img
                src={project.coverImage}
                alt={project.title}
                loading="lazy"
              />
              <span className={`status-badge ${project.statusVariant}`}>
                {project.status[lang]}
              </span>
              <span className="project-thumb-overlay" aria-hidden="true">
                <span className="project-eye-badge">
                  <Eye size={20} />
                </span>
              </span>
            </button>

            <div className="project-body">
              <div className="project-header-row">
                <div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-category">
                    {project.categoryLabel[lang]} · {project.platforms.join(' / ')}
                  </p>
                </div>
              </div>

              <p className="project-desc">{project.shortDescription[lang]}</p>

              <div className="tag-cloud">
                {project.techStack.map((tech) => (
                  <span key={tech} className="tag-pill">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <button
                  type="button"
                  className="mini-action-btn"
                  onClick={() => openProjectModal(project)}
                >
                  <Eye size={14} />
                  {UI_COPY.portfolio.viewDetails[lang]}
                </button>

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mini-action-btn play"
                  >
                    <Globe size={13} />
                    {UI_COPY.portfolio.liveDemo[lang]}
                    <ExternalLink size={12} />
                  </a>
                )}

                {project.googlePlayUrl && (
                  <a
                    href={project.googlePlayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mini-action-btn play"
                  >
                    <GooglePlayIcon />
                    {UI_COPY.portfolio.googlePlay[lang]}
                    <ExternalLink size={12} />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mini-action-btn"
                  >
                    <Github size={14} />
                    {UI_COPY.portfolio.github[lang]}
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="screenshot-tip">
        <ImageIcon size={16} />
        <span>{UI_COPY.portfolio.screenshotHint[lang]}</span>
      </div>

      {/* Case Study Modal */}
      {activeProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setActiveProject(null)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <h3
              id="project-modal-title"
              className="project-title"
              style={{ fontSize: '1.45rem', paddingRight: 44 }}
            >
              {activeProject.title}
            </h3>
            <p className="project-category" style={{ marginBottom: 16 }}>
              {activeProject.subtitle[lang]}
            </p>

            {/* Modal Sub-Tabs: UI Walkthrough vs Architecture & Project Structure */}
            <div className="modal-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={modalTab === 'ui'}
                className={`modal-tab-btn ${modalTab === 'ui' ? 'active' : ''}`}
                onClick={() => setModalTab('ui')}
              >
                <LayoutGrid size={15} />
                {UI_COPY.portfolio.modalTabUi[lang]}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={modalTab === 'architecture'}
                className={`modal-tab-btn ${modalTab === 'architecture' ? 'active' : ''}`}
                onClick={() => setModalTab('architecture')}
              >
                <FolderTree size={15} />
                {UI_COPY.portfolio.modalTabArch[lang]}
              </button>
            </div>

            {modalTab === 'ui' ? (
              <div className="section-fade">
                {/* Main Screenshot Stage */}
                <img
                  src={
                    activeProject.gallery[activeSlideIndex]?.src ??
                    activeProject.coverImage
                  }
                  alt={
                    activeProject.gallery[activeSlideIndex]?.caption[lang] ??
                    activeProject.title
                  }
                  className="modal-hero-img"
                />
                {activeProject.gallery[activeSlideIndex] && (
                  <p
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--text-muted)',
                      marginTop: 8,
                    }}
                  >
                    {activeProject.gallery[activeSlideIndex].caption[lang]}
                  </p>
                )}

                {/* Thumbnail Switcher */}
                {activeProject.gallery.length > 1 && (
                  <div className="modal-thumbs">
                    {activeProject.gallery.map((slide, index) => (
                      <button
                        key={slide.src + index}
                        type="button"
                        className={`modal-thumb-btn ${index === activeSlideIndex ? 'active' : ''}`}
                        onClick={() => setActiveSlideIndex(index)}
                        title={slide.caption[lang]}
                      >
                        <img src={slide.src} alt={slide.caption[lang]} />
                      </button>
                    ))}
                  </div>
                )}

                <div className="modal-meta-grid">
                  <div className="modal-meta-card">
                    <div className="modal-meta-label">
                      {UI_COPY.portfolio.modalRole[lang]}
                    </div>
                    <div className="modal-meta-value">
                      {activeProject.role[lang]}
                    </div>
                  </div>
                  <div className="modal-meta-card">
                    <div className="modal-meta-label">
                      {UI_COPY.portfolio.modalPeriod[lang]}
                    </div>
                    <div className="modal-meta-value">
                      {activeProject.period[lang]}
                    </div>
                  </div>
                  <div className="modal-meta-card">
                    <div className="modal-meta-label">
                      {UI_COPY.portfolio.modalPlatforms[lang]}
                    </div>
                    <div className="modal-meta-value">
                      {activeProject.platforms.join(', ')}
                    </div>
                  </div>
                </div>

                {/* Key UI Screens Walkthrough */}
                <div className="ui-walkthrough-header">
                  <h4 className="modal-section-heading" style={{ margin: 0 }}>
                    {UI_COPY.portfolio.modalUiSectionTitle[lang]}
                  </h4>
                  {activeProject.gallery.length > 1 && (
                    <span className="ui-click-hint">
                      {UI_COPY.portfolio.modalUiClickHint[lang]}
                    </span>
                  )}
                </div>

                <div className="ui-highlights-list">
                  {activeProject.uiHighlights.map((item) => {
                    const isSelected =
                      activeProject.gallery.length > 1 &&
                      activeSlideIndex === item.galleryIndex;
                    return (
                      <button
                        key={item.badge}
                        type="button"
                        className={`ui-highlight-card ${isSelected ? 'active' : ''}`}
                        onClick={() => setActiveSlideIndex(item.galleryIndex)}
                      >
                        <div className="ui-highlight-top">
                          <span className="ui-screen-badge">{item.badge}</span>
                          <span className="ui-highlight-title">
                            {item.title[lang]}
                          </span>
                        </div>
                        <p className="ui-highlight-summary">
                          {item.summary[lang]}
                        </p>
                        <div className="ui-highlight-impl">
                          <Code2 size={13} />
                          <span>{item.implementation[lang]}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <h4 className="modal-section-heading">
                  {UI_COPY.portfolio.modalOverview[lang]}
                </h4>
                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.91rem',
                  }}
                >
                  {activeProject.overview[lang]}
                </p>

                <h4 className="modal-section-heading">
                  {UI_COPY.portfolio.modalHighlights[lang]}
                </h4>
                <ul className="timeline-bullets">
                  {activeProject.highlights[lang].map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="section-fade">
                {/* System Architecture Layers */}
                <h4 className="modal-section-heading" style={{ marginTop: 4 }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <Layers size={16} />
                    {UI_COPY.portfolio.modalArchTitle[lang]}
                  </span>
                </h4>

                <div className="arch-flow">
                  {activeProject.architectureLayers.map((layer, index) => (
                    <div key={layer.layer.en} className="arch-step">
                      <div className="arch-layer-card">
                        <div className="arch-layer-title">
                          {layer.layer[lang]}
                        </div>
                        <div className="tag-cloud">
                          {layer.items.map((node) => (
                            <span key={node} className="arch-node-pill">
                              {node}
                            </span>
                          ))}
                        </div>
                      </div>
                      {index < activeProject.architectureLayers.length - 1 && (
                        <div className="arch-arrow" aria-hidden="true">
                          <ArrowDown size={15} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Project Module Folder Tree */}
                <h4 className="modal-section-heading">
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <FolderTree size={16} />
                    {UI_COPY.portfolio.modalTreeTitle[lang]}
                  </span>
                </h4>

                <div className="code-window">
                  <div className="code-window-bar">
                    <span className="code-dot red" />
                    <span className="code-dot yellow" />
                    <span className="code-dot green" />
                    <span className="code-window-label">
                      {activeProject.id}/
                    </span>
                  </div>
                  <pre className="code-tree">
                    <code>{activeProject.folderTree}</code>
                  </pre>
                </div>

                <p className="tree-disclaimer">
                  {UI_COPY.portfolio.modalTreeNote[lang]}
                </p>
              </div>
            )}

            <h4 className="modal-section-heading">
              {UI_COPY.portfolio.modalTech[lang]}
            </h4>
            <div className="tag-cloud" style={{ marginBottom: 24 }}>
              {activeProject.techStack.map((tech) => (
                <span key={tech} className="tag-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {activeProject.liveDemoUrl && (
                <a
                  href={activeProject.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Globe size={16} />
                  {UI_COPY.portfolio.liveDemo[lang]}
                  <ExternalLink size={15} />
                </a>
              )}
              {activeProject.googlePlayUrl && (
                <a
                  href={activeProject.googlePlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <GooglePlayIcon />
                  {UI_COPY.portfolio.googlePlay[lang]}
                  <ExternalLink size={15} />
                </a>
              )}
              {activeProject.appStoreUrl && (
                <a
                  href={activeProject.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Smartphone size={15} />
                  {UI_COPY.portfolio.appStore[lang]}
                  <ExternalLink size={15} />
                </a>
              )}
              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Github size={15} />
                  {UI_COPY.portfolio.github[lang]}
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
