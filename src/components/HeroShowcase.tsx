import { useState } from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import type { Lang } from '../data/portfolio';
import {
  handleMagneticMove,
  handleShowcaseTilt,
  resetMagnetic,
  resetShowcaseTilt,
} from '../lib/pointer';

interface ShowcaseSlide {
  id: string;
  index: string;
  label: string;
  title: string;
  tag: { en: string; th: string };
  specs: string[];
  image: string;
  alt: { en: string; th: string };
  liveUrl: string;
  ctaLabel: { en: string; th: string };
}

const SLIDES: ShowcaseSlide[] = [
  {
    id: 'waveform',
    index: '01',
    label: 'WAVEFORM 3D',
    title: 'WAVEFORM — 3D Studio',
    tag: { en: 'Three.js · GLSL · WebGL 2', th: 'Three.js · GLSL · WebGL 2' },
    specs: ['4 Finishes', '40mm Driver', 'Scroll 3D'],
    image: './images/projects/waveform-demo/configurator.jpg',
    alt: {
      en: 'WAVEFORM 3D headphone live color configurator',
      th: 'หน้าปรับแต่งสีหูฟัง 3 มิติ WAVEFORM',
    },
    liveUrl: 'https://xzasakue12.github.io/demo-front-end/?motion=on',
    ctaLabel: { en: 'Launch 3D Studio', th: 'เปิดเดโม 3D' },
  },
  {
    id: 'payflow',
    index: '02',
    label: 'PayFlow',
    title: 'PayFlow — E-Wallet Demo',
    tag: { en: 'Flutter Web · HydratedBloc', th: 'Flutter Web · HydratedBloc' },
    specs: ['3 Card Finishes', 'Bloc Inspector', 'Perforated Slip'],
    image: './images/projects/payflow-demo/cover.jpg',
    alt: {
      en: 'PayFlow Flutter e-wallet demo with live Bloc inspector',
      th: 'เดโมกระเป๋าเงินดิจิทัล PayFlow พร้อม Live Bloc Inspector',
    },
    liveUrl: 'https://xzasakue12.github.io/mobile-demo-flow/',
    ctaLabel: { en: 'Try Wallet Demo', th: 'ลองเล่น PayFlow' },
  },
  {
    id: 'pawpaths',
    index: '03',
    label: 'PawPaths',
    title: 'PawPaths — GPS Geofence',
    tag: { en: 'Flutter Web · OpenStreetMap', th: 'Flutter Web · OpenStreetMap' },
    specs: ['50–1,000m Zone', 'Hysteresis Map', 'Live Radar'],
    image: './images/projects/pawpaths-demo/cover.jpg',
    alt: {
      en: 'PawPaths GPS pet tracking and geofence alert demo',
      th: 'เดโมติดตามสัตว์เลี้ยง GPS และแจ้งเตือนอาณาเขต PawPaths',
    },
    liveUrl: 'https://xzasakue12.github.io/pawpaths-demo/',
    ctaLabel: { en: 'Try GPS Demo', th: 'ลองเล่น PawPaths' },
  },
];

interface HeroShowcaseProps {
  lang: Lang;
  onOpenShowreel: (initialIndex: number) => void;
}

export function HeroShowcase({ lang, onOpenShowreel }: HeroShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SLIDES[activeIndex] ?? SLIDES[0];

  return (
    <div
      className="hero-lab"
      onPointerMove={handleShowcaseTilt}
      onPointerLeave={resetShowcaseTilt}
    >
      <div className="hero-lab-top">
        <div className="hero-lab-tabs" role="tablist" aria-label="Interactive demo previews">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              className={`hero-lab-tab ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="hero-lab-num">{slide.index}</span>
              <span>{slide.label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className="hero-lab-expand"
          onClick={() => onOpenShowreel(activeIndex)}
          title={lang === 'th' ? 'เปิดโหมด Showreel เต็มจอ' : 'Open fullscreen Showreel'}
        >
          <Sparkles size={13} />
          <span>{lang === 'th' ? 'Showreel' : 'Showreel'}</span>
        </button>
      </div>

      <div className="hero-lab-viewport">
        <div className="hero-lab-stage">
          <img
            key={current.id}
            src={current.image}
            alt={current.alt[lang]}
            className="hero-lab-img"
          />
        </div>
        <div className="hero-lab-blueprint" aria-hidden="true">
          <span>{current.index} / 03</span>
          <span>{current.tag[lang]}</span>
        </div>
      </div>

      <div className="hero-lab-footer">
        <div className="hero-lab-specs">
          {current.specs.map((spec) => (
            <span key={spec} className="hero-lab-spec-pill">
              {spec}
            </span>
          ))}
        </div>

        <a
          href={current.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hero-lab-launch"
          onPointerMove={handleMagneticMove}
          onPointerLeave={resetMagnetic}
        >
          <span>{current.ctaLabel[lang]}</span>
          <ExternalLink size={13} />
        </a>
      </div>
    </div>
  );
}
