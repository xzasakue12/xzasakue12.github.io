import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import type { Lang } from '../data/portfolio';
import { handleMagneticMove, resetMagnetic } from '../lib/pointer';

interface ShowreelItem {
  id: string;
  index: string;
  badge: { en: string; th: string };
  title: string;
  subtitle: { en: string; th: string };
  summary: { en: string; th: string };
  specs: { label: { en: string; th: string }; value: string }[];
  image: string;
  actionUrl?: string;
  actionType?: 'web' | 'store';
  actionLabel?: { en: string; th: string };
}

const REEL_ITEMS: ShowreelItem[] = [
  {
    id: 'waveform',
    index: '01',
    badge: { en: 'Interactive 3D Lab', th: 'เดโม 3D โต้ตอบสด' },
    title: 'WAVEFORM — 3D Headphone Studio',
    subtitle: {
      en: 'Procedural Three.js · GLSL Brushed-Metal Shader · Live 4-Finish Configurator',
      th: 'โมเดล 3 มิติด้วย Three.js · GLSL Shader โลหะปัดลาย · เปลี่ยนสีสด 4 สี',
    },
    summary: {
      en: 'Scroll-driven layer disassembly (01–05), pointer-driven studio lighting and tilt, continuous Web Audio reactive waves, and an obsidian slide-over demo bag.',
      th: 'แยกชิ้นส่วน 5 ชั้นตามการเลื่อนหน้า หูฟังเอียงและสะท้อนแสงตามเมาส์ คลื่นเสียงเคลื่อนไหวต่อเนื่อง และตะกร้าสไลด์โทนดำที่เชื่อมสีที่เลือกเข้าตะกร้าโดยตรง',
    },
    specs: [
      { label: { en: 'Engine', th: 'เอนจิน' }, value: 'Three.js · WebGL' },
      { label: { en: 'Finishes', th: 'ผิวสัมผัส' }, value: '4 Live Materials' },
      { label: { en: 'Tests', th: 'การทดสอบ' }, value: '5 Viewports CI' },
    ],
    image: './images/projects/waveform-demo/configurator.jpg',
    actionUrl: 'https://xzasakue12.github.io/demo-front-end/?motion=on',
    actionType: 'web',
    actionLabel: { en: 'Launch 3D Studio', th: 'เปิดเล่น WAVEFORM 3D' },
  },
  {
    id: 'payflow',
    index: '02',
    badge: { en: 'Interactive Fintech Demo', th: 'เดโม Fintech บนเว็บ' },
    title: 'PayFlow — Mobile E-Wallet Showcase',
    subtitle: {
      en: 'Flutter Web · HydratedBloc · Live Bloc Event Inspector',
      th: 'Flutter Web · HydratedBloc · แผงดูสถานะ Bloc แบบเรียลไทม์',
    },
    summary: {
      en: 'Obsidian fintech showcase with a live 3-finish metallic card, 1-click desktop scenarios, perforated digital slips, and a stepped 01–04 Live Bloc Inspector.',
      th: 'สตูดิโอเดโมกระเป๋าเงินโทน Obsidian พร้อมการ์ดโลหะสลับสีสด 3 สี ปุ่มลอง Flow คลิกเดียว สลิปดิจิทัลรอยปรุ และ Live Bloc Inspector ติดเลขขั้น 01–04',
    },
    specs: [
      { label: { en: 'Stack', th: 'เทคโนโลยี' }, value: 'Flutter + Bloc' },
      { label: { en: 'State', th: 'เก็บสถานะ' }, value: 'HydratedBloc' },
      { label: { en: 'Runtime', th: 'รันบนเว็บ' }, value: 'WebAssembly' },
    ],
    image: './images/projects/payflow-demo/cover.jpg',
    actionUrl: 'https://xzasakue12.github.io/mobile-demo-flow/',
    actionType: 'web',
    actionLabel: { en: 'Open PayFlow Demo', th: 'เปิดเล่น PayFlow' },
  },
  {
    id: 'pawpaths',
    index: '03',
    badge: { en: 'Research → Web Telemetry', th: 'งานวิจัยสู่เดโมเว็บ' },
    title: 'PawPaths — GPS Pet Geofencing',
    subtitle: {
      en: 'Flutter Web · OpenStreetMap · Simulated GPS Safe-Zone Monitor',
      th: 'Flutter Web · OpenStreetMap · ระบบจำลองอาณาเขตปลอดภัยสัตว์เลี้ยง',
    },
    summary: {
      en: 'Rebuilt from a B.Sc. research app (14.5–21.6m accuracy) as a telemetry studio with 1-click escape simulation, an inner map hysteresis ring, and a clickable ×1/×4/×10 monitor.',
      th: 'สร้างใหม่จากงานวิจัย ป.ตรี เป็น Telemetry Studio พร้อมปุ่มจำลองหลุดเขตคลิกเดียว วงกันสั่น Hysteresis บนแผนที่ และมอนิเตอร์สลับสปีด ×1/×4/×10 แบบเรียลไทม์',
    },
    specs: [
      { label: { en: 'Radius', th: 'รัศมีปลอดภัย' }, value: '50 – 1,000 m' },
      { label: { en: 'Field Data', th: 'ความแม่นยำวิจัย' }, value: '14.5 – 21.6 m' },
      { label: { en: 'Map', th: 'แผนที่' }, value: 'OpenStreetMap' },
    ],
    image: './images/projects/pawpaths-demo/cover.jpg',
    actionUrl: 'https://xzasakue12.github.io/pawpaths-demo/',
    actionType: 'web',
    actionLabel: { en: 'Open PawPaths Demo', th: 'เปิดเล่น PawPaths' },
  },
  {
    id: 'tourist-police',
    index: '04',
    badge: { en: 'Shipped Production App', th: 'แอปใช้งานจริงบนสโตร์' },
    title: 'Thailand Tourist Police',
    subtitle: {
      en: 'Flutter · Agora RTC · iOS PushKit/CallKit · ThaiD',
      th: 'Flutter · Agora RTC · iOS PushKit/CallKit · ThaiD',
    },
    summary: {
      en: 'Emergency SOS voice/video calling with lock-screen VoIP wake-up, dual tourist & officer roles, live location dispatch, and 380+ production commits.',
      th: 'แอปแจ้งเหตุฉุกเฉิน SOS โทรเสียง/วิดีโอผ่าน Agora RTC และ CallKit/PushKit รองรับทั้งฝั่งนักท่องเที่ยวและเจ้าหน้าที่ พร้อมปล่อยจริงบน Play Store & App Store',
    },
    specs: [
      { label: { en: 'Platforms', th: 'แพลตฟอร์ม' }, value: 'iOS & Android' },
      { label: { en: 'Realtime', th: 'การสื่อสาร' }, value: 'Agora + CallKit' },
      { label: { en: 'Status', th: 'สถานะ' }, value: 'Live Production' },
    ],
    image: './images/projects/tourist-police/cover.jpg',
    actionUrl: 'https://play.google.com/store/apps/details?id=tourist.police.app',
    actionType: 'store',
    actionLabel: { en: 'View on Google Play', th: 'ดูบน Google Play' },
  },
  {
    id: 'salaya-market',
    index: '05',
    badge: { en: 'Shipped Production App', th: 'แอปใช้งานจริงบนสโตร์' },
    title: 'Salaya Market',
    subtitle: {
      en: 'Flutter · Bloc · Fintech E-Wallet · Merchant Billing',
      th: 'Flutter · Bloc · กระเป๋าเงินดิจิทัลและระบบร้านค้า',
    },
    summary: {
      en: 'Built from v0.1.0 through v1.3.0 store releases covering QR payments, wallet top-ups, transfers, downloadable slips, and API-connected merchant supply orders.',
      th: 'พัฒนาตั้งแต่รุ่นแรกจนขึ้นสโตร์ v1.3.0 ครอบคลุมระบบเติมเงิน สแกนจ่าย QR โอนเงิน สลิปดาวน์โหลดได้ และบิลสั่งของร้านค้า',
    },
    specs: [
      { label: { en: 'Releases', th: 'เวอร์ชัน' }, value: 'v0.1.0 → v1.3.0' },
      { label: { en: 'Domain', th: 'กลุ่มงาน' }, value: 'Fintech Wallet' },
      { label: { en: 'Status', th: 'สถานะ' }, value: 'Live Production' },
    ],
    image: './images/projects/salaya-market/cover.jpg',
    actionUrl: 'https://play.google.com/store/apps/details?id=com.salayamarket.e.wallet',
    actionType: 'store',
    actionLabel: { en: 'View on Google Play', th: 'ดูบน Google Play' },
  },
];

interface ShowreelModalProps {
  open: boolean;
  initialIndex: number;
  lang: Lang;
  onClose: () => void;
}

export function ShowreelModal({
  open,
  initialIndex,
  lang,
  onClose,
}: ShowreelModalProps) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (open) setIndex(initialIndex);
  }, [open, initialIndex]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') {
        setIndex((prev) => (prev + 1) % REEL_ITEMS.length);
      } else if (e.key === 'ArrowLeft') {
        setIndex((prev) => (prev - 1 + REEL_ITEMS.length) % REEL_ITEMS.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const item = REEL_ITEMS[index] ?? REEL_ITEMS[0];

  return (
    <div
      className="modal-backdrop showreel-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="showreel-title"
      onClick={onClose}
    >
      <div className="showreel-modal" onClick={(e) => e.stopPropagation()}>
        <div className="showreel-bar">
          <div className="showreel-kicker">
            <Sparkles size={14} />
            <span>
              {lang === 'th'
                ? 'INTERACTIVE SHOWREEL / LAB'
                : 'INTERACTIVE SHOWREEL / LAB'}
            </span>
            <span className="showreel-counter">
              {item.index} / 0{REEL_ITEMS.length}
            </span>
          </div>

          <button
            type="button"
            className="modal-close-btn showreel-close"
            onClick={onClose}
            aria-label={lang === 'th' ? 'ปิด Showreel' : 'Close Showreel'}
          >
            <X size={18} />
          </button>
        </div>

        <div className="showreel-grid">
          <div className="showreel-media">
            <img
              key={item.id}
              src={item.image}
              alt={item.title}
              className="showreel-img"
            />
            <div className="showreel-nav-overlay">
              <button
                type="button"
                className="showreel-arrow"
                onClick={() =>
                  setIndex((prev) => (prev - 1 + REEL_ITEMS.length) % REEL_ITEMS.length)
                }
                aria-label={lang === 'th' ? 'ผลงานก่อนหน้า' : 'Previous showcase'}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="showreel-arrow"
                onClick={() => setIndex((prev) => (prev + 1) % REEL_ITEMS.length)}
                aria-label={lang === 'th' ? 'ผลงานถัดไป' : 'Next showcase'}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="showreel-info">
            <span className="showreel-badge">{item.badge[lang]}</span>
            <h3 id="showreel-title" className="showreel-title">
              {item.title}
            </h3>
            <p className="showreel-sub">{item.subtitle[lang]}</p>
            <p className="showreel-desc">{item.summary[lang]}</p>

            <div className="showreel-specs">
              {item.specs.map((spec) => (
                <div key={spec.label.en} className="showreel-spec-card">
                  <span>{spec.label[lang]}</span>
                  <strong>{spec.value}</strong>
                </div>
              ))}
            </div>

            <div className="showreel-actions">
              {item.actionUrl && item.actionLabel && (
                <a
                  href={item.actionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  onPointerMove={handleMagneticMove}
                  onPointerLeave={resetMagnetic}
                >
                  {item.actionType === 'store' ? (
                    <Smartphone size={16} />
                  ) : (
                    <Globe size={16} />
                  )}
                  <span>{item.actionLabel[lang]}</span>
                  <ExternalLink size={14} />
                </a>
              )}
              <a
                href="#portfolio"
                className="btn-secondary"
                onClick={onClose}
              >
                {lang === 'th' ? 'ดูเคสทั้งหมด' : 'All case studies'}
              </a>
            </div>
          </div>
        </div>

        <div className="showreel-rail" role="tablist" aria-label="Showreel items">
          {REEL_ITEMS.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === index}
              className={`showreel-rail-item ${idx === index ? 'active' : ''}`}
              onClick={() => setIndex(idx)}
            >
              <span className="showreel-rail-num">{slide.index}</span>
              <span className="showreel-rail-name">{slide.title.split(' — ')[0]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
