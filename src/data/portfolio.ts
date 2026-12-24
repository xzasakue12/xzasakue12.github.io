export type Lang = 'en' | 'th';

export interface LocalizedText {
  en: string;
  th: string;
}

export interface LocalizedList {
  en: string[];
  th: string[];
}

export type ProjectCategory = 'all' | 'govtech' | 'fintech' | 'fitness' | 'business' | 'web' | 'research';

export interface UiHighlight {
  title: LocalizedText;
  badge: string;
  /** Index inside project.gallery to jump to when clicked */
  galleryIndex: number;
  summary: LocalizedText;
  implementation: LocalizedText;
}

export interface ArchitectureLayer {
  layer: LocalizedText;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  status: LocalizedText;
  statusVariant: 'live' | 'shipped' | 'research' | 'building';
  period: LocalizedText;
  role: LocalizedText;
  platforms: string[];
  coverImage: string;
  gallery: { src: string; caption: LocalizedText }[];
  shortDescription: LocalizedText;
  overview: LocalizedText;
  highlights: LocalizedList;
  techStack: string[];
  uiHighlights: UiHighlight[];
  architectureLayers: ArchitectureLayer[];
  folderTree: string;
  googlePlayUrl?: string;
  appStoreUrl?: string;
  liveDemoUrl?: string;
  githubUrl?: string;
}

export interface ServiceItem {
  id: string;
  icon: 'smartphone' | 'monitor' | 'shield' | 'radio' | 'rocket' | 'database';
  title: LocalizedText;
  description: LocalizedText;
}

export interface SkillChip {
  name: string;
  color: string;
  icon: string;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  location: LocalizedText;
  /** YYYY-MM format for automatic duration calculation */
  startYM: string;
  /** YYYY-MM format, or null if Present */
  endYM: string | null;
  periodLabel: LocalizedText;
  bullets: LocalizedList;
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: LocalizedText;
  period: string;
  gpa: string;
  highlights: LocalizedList;
}

export const PROFILE = {
  name: 'Natthasit Chaisaeng',
  nameTh: 'Natthasit Chaisaeng',
  role: {
    en: 'Mobile & Web Developer',
    th: 'นักพัฒนาแอปมือถือและเว็บ',
  } satisfies LocalizedText,
  /** Short stack line shown under the role */
  stackLine: 'Flutter · React · TypeScript',
  avatar: './images/avatar.jpg',
  email: 'xzasakue12@gmail.com',
  phone: '0963507508',
  phoneFormatted: '096-350-7508',
  location: {
    en: 'Bangkok, Thailand',
    th: 'กรุงเทพมหานคร, ประเทศไทย',
  } satisfies LocalizedText,
  timezone: 'Asia/Bangkok',
  utcOffset: 'UTC+07:00',
  resumePdfPath: './cv/Natthasit_Chaisaeng_Resume.pdf',
  /** Optional Web3Forms key; defaults to pre-filled mailto when empty */
  web3formsAccessKey: '',
  socials: {
    github: 'https://github.com/xzasakue12',
    linkedin: 'https://www.linkedin.com/in/natthasit-chaisaeng/',
    googlePlay: 'https://play.google.com/store/apps/details?id=tourist.police.app',
    email: 'mailto:xzasakue12@gmail.com',
  },
  siteUrl: 'https://xzasakue12.github.io',
};

export const UI_COPY = {
  nav: {
    about: { en: 'About', th: 'เกี่ยวกับผม' },
    resume: { en: 'Resume', th: 'เรซูเม่' },
    portfolio: { en: 'Portfolio', th: 'ผลงาน' },
    contact: { en: 'Contact', th: 'ติดต่อ' },
  },
  sidebar: {
    showContacts: { en: 'Show Contacts', th: 'ดูช่องทางติดต่อ' },
    hideContacts: { en: 'Hide Contacts', th: 'ซ่อนช่องทางติดต่อ' },
    email: { en: 'Email', th: 'อีเมล' },
    phone: { en: 'Phone', th: 'โทรศัพท์' },
    location: { en: 'Location', th: 'ที่อยู่' },
    localTime: { en: 'Local Time', th: 'เวลาท้องถิ่น' },
    viewPhoto: { en: 'View photo', th: 'ดูรูปโปรไฟล์' },
    copied: { en: 'Copied!', th: 'คัดลอกแล้ว!' },
  },
  about: {
    title: { en: 'About me', th: 'เกี่ยวกับผม' },
    whatImDoing: { en: "What I'm doing", th: 'สิ่งที่ผมทำได้' },
    skillsTitle: { en: 'Tech Stack & Skills', th: 'เทคโนโลยีและทักษะหลัก' },
    askAiTitle: { en: 'Still curious? Ask AI about my work', th: 'อยากรู้จักผลงานเพิ่มเติม? ลองถาม AI ได้เลย' },
    askAiHint: {
      en: 'Open a pre-filled prompt summarizing my mobile & web work and shipped apps',
      th: 'เปิดพรอมต์สรุปประสบการณ์ แอปมือถือ และงานเว็บที่ผมพัฒนาไว้แล้วทันที',
    },
  },
  resume: {
    title: { en: 'Resume', th: 'เรซูเม่และประสบการณ์' },
    experience: { en: 'Work Experience', th: 'ประสบการณ์ทำงาน' },
    education: { en: 'Education', th: 'การศึกษา' },
    skillMatrix: { en: 'Technical Proficiency', th: 'สรุปทักษะแยกตามหมวด' },
    languages: { en: 'Languages', th: 'ภาษา' },
    downloadCv: { en: 'Download CV (PDF)', th: 'ดาวน์โหลดเรซูเม่ (PDF)' },
    printResume: { en: 'Print / Save PDF', th: 'พิมพ์ / บันทึก PDF' },
  },
  portfolio: {
    title: { en: 'Portfolio', th: 'ผลงานและโปรเจค' },
    subtitle: {
      en: 'Production Flutter apps shipped on Google Play & App Store, a sales-team CRM app, a university dormitory web platform in development, live web demos you can try in the browser, and my university GPS research project. Click any card for full technical details.',
      th: 'แอป Flutter ที่ขึ้น Store ใช้งานจริงทั้ง Android & iOS แอป CRM สำหรับทีมขาย เว็บแพลตฟอร์มหอพักมหาวิทยาลัยที่กำลังพัฒนา เว็บเดโมที่ลองเล่นบนเบราว์เซอร์ได้ทันที และโปรเจควิจัย GPS คลิกที่การ์ดเพื่อดูรายละเอียดเชิงเทคนิคและภาพหน้าจอครับ',
    },
    filters: {
      all: { en: 'All', th: 'ทั้งหมด' },
      govtech: { en: 'Tourism / SOS', th: 'ท่องเที่ยว / SOS' },
      fintech: { en: 'Fintech', th: 'การเงิน / E-Wallet' },
      fitness: { en: 'Fitness', th: 'ฟิตเนส' },
      business: { en: 'Business / CRM', th: 'งานขาย / CRM' },
      web: { en: 'Web', th: 'เว็บ' },
      research: { en: 'Research', th: 'งานวิจัย' },
    } satisfies Record<ProjectCategory, LocalizedText>,
    viewDetails: { en: 'Case Study', th: 'ดูรายละเอียด' },
    googlePlay: { en: 'Google Play', th: 'Google Play' },
    appStore: { en: 'App Store', th: 'App Store' },
    liveDemo: { en: 'Live Demo', th: 'ลองเล่น Demo' },
    github: { en: 'GitHub', th: 'GitHub' },
    modalOverview: { en: 'Project Overview', th: 'ภาพรวมโปรเจค' },
    modalHighlights: { en: 'Key Contributions & Engineering', th: 'ฟีเจอร์และงานที่รับผิดชอบ' },
    modalTech: { en: 'Tech Stack', th: 'เทคโนโลยีที่ใช้' },
    modalRole: { en: 'Role', th: 'บทบาท' },
    modalPeriod: { en: 'Timeline', th: 'ระยะเวลา' },
    modalPlatforms: { en: 'Platforms', th: 'แพลตฟอร์ม' },
    modalTabUi: { en: 'Overview & UI Screens', th: 'ภาพรวมและตัวอย่าง UI' },
    modalTabArch: { en: 'Project Structure & Architecture', th: 'โครงสร้างโปรเจค & สถาปัตยกรรม' },
    modalUiSectionTitle: { en: 'Key UI Screens & Flows', th: 'ตัวอย่างหน้าจอ UI และการทำงานเด่น' },
    modalUiClickHint: { en: 'Click any screen card to preview it above', th: 'คลิกที่การ์ดเพื่อสลับดูภาพหน้าจอนั้นด้านบน' },
    modalArchTitle: { en: 'System Architecture Flow', th: 'แผนผังสถาปัตยกรรมและการไหลของข้อมูล' },
    modalTreeTitle: { en: 'Project Module Structure', th: 'ตัวอย่างโครงสร้างโฟลเดอร์โปรเจค' },
    modalTreeNote: {
      en: 'Simplified project layout. Folder names in client projects are adjusted for confidentiality.',
      th: 'โครงสร้างโปรเจคแบบย่อ โปรเจคของลูกค้าปรับชื่อโฟลเดอร์เพื่อรักษาความลับขององค์กร',
    },
    screenshotHint: {
      en: 'Screenshots for Thailand Tourist Police, Salaya Market, and Jetts TH are from live Google Play Store listings. Click any card to browse all screens.',
      th: 'ภาพหน้าจอของ Thailand Tourist Police, Salaya Market และ Jetts TH ดึงมาจากหน้า Google Play จริง คลิกที่การ์ดเพื่อเลื่อนดูครบทุกหน้าจอได้เลยครับ',
    },
  },
  contact: {
    title: { en: 'Contact', th: 'ติดต่อผม' },
    mapTitle: { en: 'Bangkok, Thailand', th: 'กรุงเทพมหานคร, ประเทศไทย' },
    mapSubtitle: { en: 'Available for Mobile & Web Development opportunities', th: 'เปิดรับโอกาสงานพัฒนาแอปมือถือและเว็บ' },
    loadMap: { en: 'Load interactive map', th: 'โหลดแผนที่แบบโต้ตอบ' },
    openGoogleMaps: { en: 'Open in Google Maps', th: 'เปิดใน Google Maps' },
    formTitle: { en: 'Contact Form', th: 'ส่งข้อความติดต่อ' },
    namePlaceholder: { en: 'Full name', th: 'ชื่อ-นามสกุล' },
    emailPlaceholder: { en: 'Email address', th: 'อีเมลของคุณ' },
    subjectPlaceholder: { en: 'Subject', th: 'หัวข้อที่ต้องการติดต่อ' },
    messagePlaceholder: { en: 'Your message...', th: 'พิมพ์ข้อความของคุณที่นี่...' },
    send: { en: 'Send Message', th: 'ส่งข้อความ' },
    sending: { en: 'Sending...', th: 'กำลังส่ง...' },
    sentSuccess: {
      en: 'Message sent! Thank you for reaching out — I will reply soon.',
      th: 'ส่งข้อความเรียบร้อยแล้วครับ ขอบคุณที่ติดต่อเข้ามา ผมจะรีบตอบกลับครับ',
    },
    mailtoFallback: {
      en: 'Opening your email app with a pre-filled message to xzasakue12@gmail.com.',
      th: 'กำลังเปิดแอปอีเมลพร้อมข้อความที่กรอกไว้ไปยัง xzasakue12@gmail.com ครับ',
    },
    copyEmail: { en: 'Copy Email', th: 'คัดลอกอีเมล' },
  },
};

export const ABOUT_PARAGRAPHS: LocalizedList = {
  en: [
    'Mobile & Web Developer building web and mobile applications with React / TypeScript and Flutter. I have shipped 3 production mobile apps across fintech, tourism/government safety, and fitness, covering state management (Bloc / Cubit / Provider), native device integrations, real-time calls, and end-to-end Play Store & App Store releases.',
    'On the web, I am currently developing a university dormitory platform (Backoffice with 80+ routes and a Resident portal) with React 19, TypeScript, Tailwind CSS and TanStack Router/Table, including RBAC across 18 staff roles. I also build public demos such as this bilingual portfolio and a three.js product page, deployed through GitHub Actions.',
    'As a Computer Science & Artificial Intelligence graduate (GPA 3.49), I bring hands-on experience in REST API integration, RBAC, debugging, automated testing, and SQL to build features users genuinely rely on.',
  ],
  th: [
    'นักพัฒนาแอปมือถือและเว็บ สร้างทั้งเว็บและแอปด้วย React / TypeScript และ Flutter มีแอป Production ที่ปล่อยใช้งานจริงแล้ว 3 แอป ครอบคลุมกลุ่ม Fintech (E-Wallet), ท่องเที่ยว/ความปลอดภัยภาครัฐ (SOS) และ Fitness ทั้งด้าน State Management (Bloc / Cubit / Provider), ฟีเจอร์ Native, ระบบโทร Real-time ไปจนถึงการปล่อยแอปขึ้น Play Store และ App Store ครบวงจร',
    'ฝั่งเว็บ ตอนนี้กำลังพัฒนาแพลตฟอร์มหอพักมหาวิทยาลัย (Backoffice กว่า 80 หน้า และพอร์ทัลผู้พัก) ด้วย React 19, TypeScript, Tailwind CSS และ TanStack Router/Table พร้อมระบบสิทธิ์ตามบทบาท 18 ตำแหน่ง และยังทำเว็บเดโมสาธารณะ เช่น พอร์ตโฟลิโอสองภาษานี้ และหน้าสินค้า three.js ที่ Deploy ผ่าน GitHub Actions',
    'สำเร็จการศึกษาวท.บ. วิทยาการคอมพิวเตอร์และปัญญาประดิษฐ์ (เกรดเฉลี่ย 3.49) มีประสบการณ์จริงด้านการเชื่อม REST API, RBAC, การดีบัก, การเขียนเทสอัตโนมัติ และ SQL เพื่อสร้างฟีเจอร์ที่ผู้ใช้พึ่งพาได้จริง',
  ],
};

export const QUICK_STATS = [
  {
    value: '3',
    label: { en: 'Production Apps Shipped', th: 'แอป Production ขึ้น Store' },
  },
  {
    value: '380+',
    label: { en: 'Commits on Tourist Police App', th: 'Commits ในแอปตำรวจท่องเที่ยว' },
  },
  {
    value: 'Mobile + Web',
    label: { en: 'iOS, Android & Web', th: 'iOS, Android และเว็บ' },
  },
  {
    value: '3.49',
    label: { en: 'GPA · B.Sc. CS & AI', th: 'เกรดเฉลี่ย · วท.บ. CS & AI' },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'mobile-apps',
    icon: 'smartphone',
    title: {
      en: 'Flutter Mobile Apps (Android & iOS)',
      th: 'พัฒนาแอปมือถือ Flutter (Android & iOS)',
    },
    description: {
      en: 'Building clean, responsive cross-platform apps with Bloc / Cubit, Hydrated Bloc, GoRouter, GetIt, REST APIs via Dio, Firebase (FCM, Remote Config, Firestore), and OAuth, Google & Apple Sign-In.',
      th: 'พัฒนาแอปครอสแพลตฟอร์มที่รองรับทุกขนาดหน้าจอด้วย Bloc / Cubit, Hydrated Bloc, GoRouter, GetIt เชื่อม REST API ผ่าน Dio, Firebase (FCM, Remote Config, Firestore) และล็อกอินด้วย OAuth, Google & Apple Sign-In',
    },
  },
  {
    id: 'web-frontend',
    icon: 'monitor',
    title: {
      en: 'Web Front-End & Interactive 3D',
      th: 'หน้าเว็บและเว็บ 3 มิติแบบโต้ตอบ',
    },
    description: {
      en: 'Web platforms and responsive sites with React 19, TypeScript, Tailwind CSS, TanStack Router & Table, React Hook Form, Zod and Zustand, plus scroll-driven 3D product pages with three.js / WebGL.',
      th: 'เว็บแพลตฟอร์มและเว็บที่รองรับทุกขนาดจอด้วย React 19, TypeScript, Tailwind CSS, TanStack Router & Table, React Hook Form, Zod และ Zustand รวมถึงหน้าสินค้า 3 มิติที่ขยับตามการเลื่อนด้วย three.js / WebGL',
    },
  },
  {
    id: 'rbac-security',
    icon: 'shield',
    title: {
      en: 'RBAC & Web Security',
      th: 'ระบบสิทธิ์และความปลอดภัยเว็บ',
    },
    description: {
      en: 'Role-based permission matrices (18 staff roles), cookie/route guards, web security headers (CSP, HSTS, X-Frame-Options), and Docker / Nginx serving with TypeScript and Biome quality gates.',
      th: 'ตารางสิทธิ์ตามบทบาท (18 ตำแหน่ง) Cookie/Route Guard, Security Header (CSP, HSTS, X-Frame-Options) และรันบน Docker / Nginx พร้อมด่านตรวจคุณภาพ TypeScript และ Biome',
    },
  },
  {
    id: 'realtime-native',
    icon: 'radio',
    title: {
      en: 'Real-Time Calls & Native Integrations',
      th: 'ระบบโทร Real-Time และฟีเจอร์ Native',
    },
    description: {
      en: 'Implementing Agora RTC voice/video calls, iOS PushKit VoIP & CallKit (even when locked/closed), WebSockets, Google Maps, QR scan/generate, and camera flows.',
      th: 'พัฒนาระบบโทรเสียง/วิดีโอด้วย Agora RTC, รับสายบน iOS Lock-Screen ผ่าน PushKit VoIP & CallKit, WebSocket, Google Maps, สแกน/สร้าง QR และกล้องถ่ายรูป',
    },
  },
  {
    id: 'release-stability',
    icon: 'rocket',
    title: {
      en: 'Store Releases & Production Stability',
      th: 'ปล่อยแอปขึ้น Store และดูแลความเสถียร',
    },
    description: {
      en: 'End-to-end delivery across UAT/Production environments, Play Store & App Store builds, unit/Bloc tests (mocktail), Firebase Crashlytics fixes, and Android SDK 36 upgrades.',
      th: 'ดูแลครบตั้งแต่แบ่ง Environment (UAT/Prod), Versioning, Build ขึ้น Play Store & App Store, เขียน Unit/Bloc Test (mocktail), แก้ Crash ผ่าน Crashlytics และอัปเกรด SDK 36',
    },
  },
  {
    id: 'api-data',
    icon: 'database',
    title: {
      en: 'APIs, Backend & Data',
      th: 'API, Backend และข้อมูล',
    },
    description: {
      en: 'RESTful API integration, Node.js, Go, Python and SQL (basic), and Firebase (Firestore, Realtime Database, Crashlytics, Remote Config).',
      th: 'เชื่อมต่อ RESTful API, Node.js, Go, Python และ SQL (พื้นฐาน) รวมถึง Firebase (Firestore, Realtime Database, Crashlytics, Remote Config)',
    },
  },
];

export const SKILL_MARQUEE_ROWS: SkillChip[][] = [
  [
    { name: 'Flutter', color: '#42A5F5', icon: 'flutter' },
    { name: 'Dart', color: '#13B9FD', icon: 'dart' },
    { name: 'Bloc / Cubit', color: '#818CF8', icon: 'bloc' },
    { name: 'Hydrated Bloc', color: '#A78BFA', icon: 'bloc' },
    { name: 'Provider', color: '#F472B6', icon: 'bloc' },
    { name: 'GoRouter', color: '#38BDF8', icon: 'route' },
    { name: 'Dio REST API', color: '#34D399', icon: 'api' },
    { name: 'GetIt DI', color: '#FBBF24', icon: 'bloc' },
    { name: 'FVM', color: '#42A5F5', icon: 'flutter' },
    { name: 'Android (SDK 36)', color: '#3DDC84', icon: 'android' },
    { name: 'iOS', color: '#E5E7EB', icon: 'apple' },
  ],
  [
    { name: 'Firebase', color: '#FFCA28', icon: 'firebase' },
    { name: 'Crashlytics', color: '#FB923C', icon: 'firebase' },
    { name: 'Cloud Messaging (FCM)', color: '#FBBF24', icon: 'firebase' },
    { name: 'Cloud Firestore', color: '#F59E0B', icon: 'database' },
    { name: 'Agora RTC', color: '#60A5FA', icon: 'rtc' },
    { name: 'CallKit & PushKit VoIP', color: '#F87171', icon: 'rtc' },
    { name: 'WebSocket', color: '#2DD4BF', icon: 'rtc' },
    { name: 'Google Maps', color: '#34A853', icon: 'maps' },
    { name: 'QR Scan / Generate', color: '#FCD34D', icon: 'qr' },
    { name: 'OAuth', color: '#93C5FD', icon: 'shield' },
    { name: 'Google & Apple Sign-In', color: '#E5E7EB', icon: 'shield' },
    { name: 'Play Store & App Store', color: '#34A853', icon: 'store' },
  ],
  [
    { name: 'React 19', color: '#61DAFB', icon: 'react' },
    { name: 'TypeScript', color: '#3178C6', icon: 'typescript' },
    { name: 'Tailwind CSS', color: '#38BDF8', icon: 'api' },
    { name: 'TanStack Router & Table', color: '#F59E0B', icon: 'route' },
    { name: 'React Hook Form', color: '#EC5990', icon: 'react' },
    { name: 'Zod', color: '#6E9FFF', icon: 'shield' },
    { name: 'Zustand', color: '#A78BFA', icon: 'bloc' },
    { name: 'HTML5 & CSS3', color: '#F97316', icon: 'api' },
    { name: 'three.js / WebGL', color: '#E5E7EB', icon: 'api' },
    { name: 'RBAC & Route Guards', color: '#93C5FD', icon: 'shield' },
    { name: 'CSP & HSTS Headers', color: '#34D399', icon: 'shield' },
  ],
  [
    { name: 'Node.js (Basic)', color: '#539E43', icon: 'nodejs' },
    { name: 'RESTful API', color: '#34D399', icon: 'api' },
    { name: 'Python (Basic)', color: '#FFD43B', icon: 'python' },
    { name: 'SQL (Basic)', color: '#38BDF8', icon: 'database' },
    { name: 'Go (Basic)', color: '#00ADD8', icon: 'go' },
    { name: 'Docker', color: '#2496ED', icon: 'docker' },
    { name: 'Nginx', color: '#22C55E', icon: 'api' },
    { name: 'Biome', color: '#60A5FA', icon: 'test' },
    { name: 'Git & GitHub Actions', color: '#F3F4F6', icon: 'github' },
    { name: 'GitLab', color: '#FC6D26', icon: 'gitlab' },
    { name: 'Postman', color: '#FF6C37', icon: 'postman' },
    { name: 'Mocktail & Bloc Tests', color: '#A3E635', icon: 'test' },
  ],
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'natachat-ft',
    role: {
      en: 'Application Developer (Full-time)',
      th: 'Application Developer (ประจำ)',
    },
    company: 'Natachat Company Limited',
    location: { en: 'Bangkok, Thailand', th: 'กรุงเทพมหานคร, ประเทศไทย' },
    startYM: '2026-03',
    endYM: null,
    periodLabel: {
      en: 'Mar 2026 — Present',
      th: 'มี.ค. 2026 — ปัจจุบัน',
    },
    bullets: {
      en: [
        'Develop and maintain 3 production Flutter apps (Android/iOS) and a React / TypeScript web platform (Backoffice & Resident) across fintech, government, education, and fitness.',
        'Translate business requirements, prototypes, and API specs into shipped features; core contributor on Thailand Tourist Police (380+ commits) and top contributor on the Salaya Market e-wallet.',
        'Took part in the team design of five back-office systems: e-wallet, approval workflow, fitness club, location monitoring, and incident response.',
        'Build the university dormitory web platform: Backoffice modules (meter readings, batch billing, reports), RBAC across 18 staff roles, and Resident booking and repair flows.',
        'Ship end-to-end store releases (versioning, UAT/production builds, Play Store & App Store) and resolve production issues via Firebase Crashlytics (iOS lock-screen VoIP calls, camera crashes, Android SDK 36 upgrade).',
      ],
      th: [
        'พัฒนาและดูแลแอป Flutter ระดับ Production 3 แอป (Android/iOS) และเว็บแพลตฟอร์ม React / TypeScript (Backoffice และพอร์ทัลผู้พัก) ครอบคลุมด้าน Fintech, ภาครัฐ, การศึกษา และ Fitness',
        'แปลงความต้องการทางธุรกิจ Prototype และ API Spec เป็นฟีเจอร์ที่ใช้งานจริง เป็นผู้พัฒนาหลักคนหนึ่งในโปรเจค Thailand Tourist Police (380+ commits) และแอป E-Wallet Salaya Market',
        'ร่วมออกแบบระบบหลังบ้าน 5 ระบบกับทีม: E-Wallet, ระบบขออนุมัติ, ฟิตเนส, ระบบติดตามตำแหน่ง และระบบรับแจ้งเหตุ',
        'พัฒนาเว็บแพลตฟอร์มหอพักมหาวิทยาลัย: โมดูล Backoffice (จดมิเตอร์ ออกบิลแบบชุด รายงาน) ระบบสิทธิ์ตามบทบาท 18 ตำแหน่ง และหน้าจองห้อง แจ้งซ่อมของผู้พัก',
        'ปล่อยแอปขึ้น Store แบบครบวงจร (Version, Build UAT/Production, Play Store และ App Store) และแก้ปัญหาใน Production ด้วย Firebase Crashlytics เช่น รับสาย VoIP บนหน้าจอล็อก iOS, กล้องค้าง และอัปเกรด Android SDK 36',
      ],
    },
  },
  {
    id: 'natachat-freelance',
    role: {
      en: 'Freelance Mobile Developer',
      th: 'Freelance Mobile Developer',
    },
    company: 'Natachat Company Limited',
    location: { en: 'Bangkok, Thailand', th: 'กรุงเทพมหานคร, ประเทศไทย' },
    startYM: '2025-12',
    endYM: '2026-03',
    periodLabel: {
      en: 'Dec 2025 — Mar 2026',
      th: 'ธ.ค. 2025 — มี.ค. 2026',
    },
    bullets: {
      en: [
        'Built Jetts TH features on contract (member points system, personal-training screens, 10-week program tracking) and kicked off the Salaya Market app.',
        'Offered a full-time Application Developer role based on delivery quality and speed.',
      ],
      th: [
        'พัฒนาฟีเจอร์ให้แอป Jetts TH ในรูปแบบสัญญาจ้าง (ระบบสะสมแต้มสมาชิก, หน้าจอ Personal Training, ระบบติดตามโปรแกรม 10 สัปดาห์) และเริ่มต้นวางโครงสร้างแอป Salaya Market',
        'ได้รับข้อเสนอให้บรรจุเป็นพนักงานประจำจากคุณภาพการส่งมอบงาน',
      ],
    },
  },
  {
    id: 'natachat-intern',
    role: {
      en: 'Mobile Developer Intern',
      th: 'นักศึกษาฝึกงาน ตำแหน่งนักพัฒนาแอปมือถือ',
    },
    company: 'Natachat Company Limited',
    location: { en: 'Bangkok, Thailand', th: 'กรุงเทพมหานคร, ประเทศไทย' },
    startYM: '2025-07',
    endYM: '2025-12',
    periodLabel: {
      en: 'Jul 2025 — Nov 2025',
      th: 'ก.ค. 2025 — พ.ย. 2025',
    },
    bullets: {
      en: [
        'Developed the Sales Team CRM app in Flutter: team calendars and appointments, customer records, dashboard, and notification screens connected to a REST API.',
        'Continued with the team as a freelance developer, then as a full-time employee.',
      ],
      th: [
        'พัฒนาแอป CRM สำหรับทีมขายด้วย Flutter: ปฏิทินทีมและนัดหมาย ข้อมูลลูกค้า แดชบอร์ด และหน้าการแจ้งเตือน เชื่อมต่อผ่าน REST API',
        'ทำงานกับทีมต่อในฐานะฟรีแลนซ์ และได้เป็นพนักงานประจำในเวลาต่อมา',
      ],
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'cru-cs-ai',
    degree: {
      en: 'B.Sc. in Computer Science and Artificial Intelligence',
      th: 'วท.บ. วิทยาการคอมพิวเตอร์และปัญญาประดิษฐ์',
    },
    institution: {
      en: 'Chandrakasem Rajabhat University',
      th: 'มหาวิทยาลัยราชภัฏจันทรเกษม',
    },
    period: '2022 — 2025',
    gpa: '3.49 / 4.00',
    highlights: {
      en: [
        'Research project: PawPaths — GPS pet-tracking Android app with real-time Google Maps location and geofencing safe zones (50–1,000 m radius) that alert owners when a cat leaves.',
        'Built with Firebase Authentication and Cloud Firestore; field-tested with 5 cat owners achieving 14.5–21.6 m location accuracy.',
      ],
      th: [
        'โปรเจควิจัยจบการศึกษา: PawPaths แอป Android ติดตามตำแหน่งสัตว์เลี้ยงด้วย GPS แบบ Real-time บน Google Maps พร้อมระบบ Geofencing กำหนดพื้นที่ปลอดภัย (รัศมี 50–1,000 ม.) แจ้งเตือนทันทีเมื่อแมวออกนอกเขต',
        'พัฒนาด้วย Firebase Authentication และ Cloud Firestore ทดสอบใช้งานจริงกับเจ้าของแมว 5 ราย ได้ความแม่นยำตำแหน่ง 14.5–21.6 เมตร',
      ],
    },
  },
];

export const SKILL_GROUPS: { title: LocalizedText; items: string[] }[] = [
  {
    title: { en: 'Flutter & Dart', th: 'Flutter & Dart' },
    items: ['Bloc / Cubit', 'Hydrated Bloc', 'Provider', 'GoRouter', 'Dio (REST API)', 'GetIt', 'FVM', 'Easy Localization', 'Responsive UI'],
  },
  {
    title: { en: 'Native Device Features', th: 'ฟีเจอร์ Native บนมือถือ' },
    items: ['Google Maps & Geolocator', 'QR Scan / Generate', 'Camera & Image Cropper', 'Secure Storage', 'Push Notifications (FCM + Local)'],
  },
  {
    title: { en: 'Real-Time & Calls', th: 'Real-Time และระบบโทร' },
    items: ['Agora RTC Voice/Video', 'CallKit + iOS PushKit VoIP', 'WebSocket Real-Time Updates'],
  },
  {
    title: { en: 'Firebase Ecosystem', th: 'Firebase' },
    items: ['Crashlytics', 'Analytics', 'Remote Config', 'Performance', 'App Check', 'Cloud Messaging', 'Realtime Database', 'Cloud Firestore'],
  },
  {
    title: { en: 'Authentication & Security', th: 'ระบบยืนยันตัวตน' },
    items: ['OAuth', 'Google & Apple Sign-In', 'RBAC & Permission Matrix', 'Cookie / Route Guards', 'Security Headers (CSP, HSTS)', 'Secure Storage', 'PIN Lock'],
  },
  {
    title: { en: 'Quality, CI/CD & Store Releases', th: 'คุณภาพโค้ด CI/CD และปล่อยแอป' },
    items: ['Unit & Bloc Tests (mocktail / bloc_test)', 'Integration Tests', 'Biome', 'GitHub Actions', 'Android (SDK 36) & iOS Builds', 'Play Store & App Store'],
  },
  {
    title: { en: 'Web Frontend', th: 'Web Frontend' },
    items: ['JavaScript & TypeScript', 'React 19 / React.js', 'HTML5 & CSS3', 'Tailwind CSS', 'Responsive Web Design', 'TanStack Router & Table', 'React Hook Form', 'Zod', 'Zustand', 'Vite', 'three.js / WebGL'],
  },
  {
    title: { en: 'Backend & Data', th: 'Backend และข้อมูล' },
    items: ['RESTful API Integration', 'Node.js (Basic)', 'Go (Basic)', 'Python (Basic)', 'SQL (Basic)'],
  },
  {
    title: { en: 'Developer Tooling', th: 'เครื่องมือพัฒนา' },
    items: ['Git (GitHub / GitLab)', 'Docker', 'Nginx', 'Postman', 'VS Code', 'Android Studio'],
  },
];

export const LANGUAGES_SPOKEN = [
  {
    name: { en: 'Thai', th: 'ภาษาไทย' },
    level: { en: 'Native', th: 'ภาษาแม่ (Native)' },
  },
  {
    name: { en: 'English', th: 'ภาษาอังกฤษ' },
    level: { en: 'Basic – Reading', th: 'พื้นฐาน – การอ่าน' },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'thailand-tourist-police',
    title: 'Thailand Tourist Police',
    subtitle: {
      en: 'Tourist Safety & Emergency SOS App',
      th: 'แอปความปลอดภัยนักท่องเที่ยวและแจ้งเหตุ SOS',
    },
    category: 'govtech',
    categoryLabel: { en: 'Tourism / SOS', th: 'ท่องเที่ยว / SOS' },
    status: { en: 'Active Production', th: 'ใช้งานจริงบน Store' },
    statusVariant: 'live',
    period: { en: 'Jun 2026 — Present', th: 'มิ.ย. 2026 — ปัจจุบัน' },
    role: { en: 'Core Contributor (380+ commits)', th: 'ผู้พัฒนาหลักคนหนึ่ง (380+ commits)' },
    platforms: ['Android', 'iOS'],
    coverImage: './images/projects/tourist-police/cover.jpg',
    gallery: [
      {
        src: './images/projects/tourist-police/cover.jpg',
        caption: {
          en: 'Thailand Tourist Police — App Overview (Google Play)',
          th: 'ภาพรวมแอป Thailand Tourist Police (จาก Google Play)',
        },
      },
      {
        src: './images/projects/tourist-police/screen-1.jpg',
        caption: {
          en: 'Home Screen, Safety Alerts & Emergency SOS Button',
          th: 'หน้าหลัก การแจ้งเตือนความปลอดภัย และปุ่ม SOS ฉุกเฉิน',
        },
      },
      {
        src: './images/projects/tourist-police/screen-2.jpg',
        caption: {
          en: 'Guardian Chat & Incident Category Selection',
          th: 'หน้าแชท Guardian และเลือกประเภทการแจ้งเหตุ',
        },
      },
      {
        src: './images/projects/tourist-police/screen-3.jpg',
        caption: {
          en: 'Tourist News, Announcements & Travel Updates',
          th: 'หน้าข่าวสารและประกาศสำหรับนักท่องเที่ยว',
        },
      },
      {
        src: './images/projects/tourist-police/screen-4.jpg',
        caption: {
          en: 'Additional In-App Screen (Google Play)',
          th: 'หน้าจอเพิ่มเติมจากแอปจริง (Google Play)',
        },
      },
    ],
    shortDescription: {
      en: 'Emergency SOS voice/video calling with Agora RTC & iOS PushKit/CallKit, dual tourist/officer roles, and distance-sorted nearby agencies.',
      th: 'แอปแจ้งเหตุฉุกเฉิน SOS โทรเสียง/วิดีโอด้วย Agora RTC พร้อม iOS PushKit/CallKit, รองรับทั้งฝั่งนักท่องเที่ยวและเจ้าหน้าที่ในแอปเดียว และค้นหาสถานที่ใกล้เคียง',
    },
    overview: {
      en: 'A unified real-time tourist safety and emergency response application built in Flutter, enabling tourists to request rapid help via SOS voice/video calls or chat while allowing tourist police officers to manage live incidents and availability status inside the same app.',
      th: 'แอปพลิเคชันดูแลความปลอดภัยและแจ้งเหตุฉุกเฉินสำหรับนักท่องเที่ยวที่พัฒนาด้วย Flutter รองรับทั้งฝั่งนักท่องเที่ยวในการโทรแจ้งเหตุ SOS (เสียง/วิดีโอ) หรือแชท และฝั่งเจ้าหน้าที่ตำรวจท่องเที่ยวในการรับเรื่องและจัดการสถานะออนไลน์แบบ Real-time ภายในแอปเดียว',
    },
    highlights: {
      en: [
        'Built the end-to-end SOS voice/video call flow with Agora RTC, including custom ringback tone handling.',
        'Integrated iOS PushKit VoIP and CallKit so incoming SOS calls ring and can be answered even when the app is terminated or the phone is locked.',
        'Developed two distinct roles in one app: tourists report incidents & chat; officers manage incidents, records, and live online status.',
        'Implemented the onboarding flow, interactive coach-mark tutorial, multi-language support, and nearby places/agencies sorted by distance.',
        'Core contributor with 380+ commits and Firebase Crashlytics stabilization for lock-screen calling.',
      ],
      th: [
        'พัฒนาระบบโทร SOS แบบเสียงและวิดีโอด้วย Agora RTC พร้อมจัดการเสียงรอสาย (Ringback tone) ครบวงจร',
        'เชื่อมต่อ iOS PushKit VoIP และ CallKit ให้รับสายแจ้งเหตุบน iOS ได้ทันที แม้ปิดแอปอยู่หรือล็อกหน้าจอ',
        'พัฒนา 2 บทบาทในแอปเดียว: ฝั่งนักท่องเที่ยวแจ้งเหตุและแชทได้ทันที ส่วนฝั่งเจ้าหน้าที่บริหารจัดการเคส บันทึกข้อมูล และอัปเดตสถานะออนไลน์แบบ Real-time',
        'เพิ่มหน้า Onboarding, คู่มือแนะนำการใช้งานแบบ Coach-mark, รองรับหลายภาษา และแสดงสถานที่/หน่วยงานใกล้เคียงเรียงตามระยะทาง',
        'ร่วมพัฒนาหลักมากกว่า 380 commits พร้อมแก้ปัญหา Crash บน Production ผ่าน Firebase Crashlytics',
      ],
    },
    techStack: ['Flutter', 'Bloc', 'Agora RTC', 'CallKit / PushKit', 'Google Maps', 'Firebase'],
    uiHighlights: [
      {
        title: {
          en: 'Home Hub, Alerts & Floating SOS Trigger',
          th: 'หน้าหลัก แจ้งเตือนฉุกเฉิน และปุ่ม SOS กลางแถบล่าง',
        },
        badge: 'Screen 01',
        galleryIndex: 1,
        summary: {
          en: 'Central safety banner, localized announcements, and a prominent red SOS CTA accessible from every main tab for immediate tourist assistance.',
          th: 'รวมแบนเนอร์แจ้งเตือนเหตุสำคัญ ข่าวสารหลายภาษา และปุ่ม SOS สีแดงเด่นตรงกลางที่นักท่องเที่ยวกดขอความช่วยเหลือได้ทันทีจากทุกหน้า',
        },
        implementation: {
          en: 'Responsive Flutter Scaffold + GoRouter shell navigation + localized Bloc state + Agora RTC SOS voice/video trigger.',
          th: 'Responsive UI ด้วย Flutter + GoRouter Shell + Bloc State หลายภาษา เชื่อมตรงกับระบบโทรเสียง/วิดีโอ Agora RTC',
        },
      },
      {
        title: {
          en: 'Guardian Real-Time Chat & Incident Picker',
          th: 'หน้าแชท Guardian และ Bottom Sheet เลือกประเภทเหตุ',
        },
        badge: 'Screen 02',
        galleryIndex: 2,
        summary: {
          en: 'Guided incident-type bottom sheet paired with real-time chat, photo/location attachment, and live officer-side incident status updates.',
          th: 'Bottom Sheet ช่วยเลือกประเภทเหตุฉุกเฉินคู่กับหน้าแชท Real-time ส่งรูป/พิกัดได้ และซิงก์ข้อมูลกับฝั่งเจ้าหน้าที่ตำรวจท่องเที่ยวทันที',
        },
        implementation: {
          en: 'Dual-role UI switching (Tourist / Officer) via Bloc + WebSocket streams + iOS PushKit VoIP / CallKit lock-screen call handling.',
          th: 'สลับมุมมอง 2 บทบาท (นักท่องเที่ยว/เจ้าหน้าที่) ด้วย Bloc + WebSocket พร้อมรองรับรับสายบน iOS Lock-Screen ผ่าน PushKit VoIP & CallKit',
        },
      },
      {
        title: {
          en: 'Announcements, Nearby Agencies & Onboarding',
          th: 'หน้าประกาศข่าวสาร หน่วยงานใกล้เคียง และ Coach-Mark',
        },
        badge: 'Screen 03',
        galleryIndex: 3,
        summary: {
          en: 'Rich detail view for tourist advisories alongside distance-sorted nearby agencies on Google Maps and interactive coach-mark onboarding.',
          th: 'หน้ารายละเอียดประกาศสำหรับนักท่องเที่ยว คู่กับระบบค้นหาสถานที่/หน่วยงานใกล้เคียงเรียงตามระยะทางบน Google Maps และคู่มือ Coach-Mark',
        },
        implementation: {
          en: 'Google Maps geolocation sorting + OAuth sign-in + Firebase Crashlytics monitoring.',
          th: 'คำนวณระยะทางด้วย Google Maps Geolocation + ระบบล็อกอินด้วย OAuth + ตรวจจับบั๊กด้วย Firebase Crashlytics',
        },
      },
    ],
    architectureLayers: [
      {
        layer: { en: '1. Presentation (UI)', th: '1. หน้าจอ UI (Presentation)' },
        items: ['Tourist & Officer Views', 'SOS Call UI', 'Coach-Mark & Multi-Language'],
      },
      {
        layer: { en: '2. State & Routing', th: '2. จัดการ State & เส้นทาง' },
        items: ['Bloc / Cubit', 'GoRouter (Role Guards)'],
      },
      {
        layer: { en: '3. Real-Time & Native', th: '3. ระบบโทร Real-Time & Native' },
        items: ['Agora RTC Audio/Video', 'CallKit + iOS PushKit VoIP', 'Google Maps & WebSocket'],
      },
      {
        layer: { en: '4. API & Auth Services', th: '4. เชื่อมต่อ API & Cloud' },
        items: ['Dio REST API', 'OAuth', 'Firebase FCM & Crashlytics'],
      },
    ],
    folderTree: `lib/
├── bloc/
│   ├── tourist/           # SOS, agencies, articles, nearby places
│   ├── officer/           # Incidents, inspections, dashboards
│   ├── chat_message/      # Incident chat state
│   └── auth/              # Sign-in & session state
├── models/                # Tourist, police & master data models
├── network/               # Dio client & API access
├── routes/                # GoRouter paths, guards & splash gate
├── services/
│   ├── calls/             # Agora RTC voice/video calls
│   ├── incoming_calls/    # CallKit incoming calls
│   └── chat/              # Live chat over WebSocket
├── screen/
│   ├── tourist/           # Home, SOS, history & profile
│   ├── officer/           # Officer console & records
│   └── call_room/         # In-call UI
└── widgets/               # Dialogs, skeletons, maps & tutorial`,
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=tourist.police.app',
  },
  {
    id: 'salaya-market',
    title: 'Salaya Market',
    subtitle: {
      en: 'Market E-Wallet & Merchant Ordering App',
      th: 'แอปกระเป๋าเงินอิเล็กทรอนิกส์ (E-Wallet) และสั่งสินค้าตลาดศาลายา',
    },
    category: 'fintech',
    categoryLabel: { en: 'Fintech', th: 'การเงิน / E-Wallet' },
    status: { en: 'Active Production', th: 'ใช้งานจริงบน Store' },
    statusVariant: 'live',
    period: { en: 'Jan 2026 — Present', th: 'ม.ค. 2026 — ปัจจุบัน' },
    role: { en: 'Top Contributor (v0.1.0 → v1.3.0)', th: 'Top Contributor (v0.1.0 → v1.3.0)' },
    platforms: ['Android', 'iOS'],
    coverImage: './images/projects/salaya-market/cover.jpg',
    gallery: [
      {
        src: './images/projects/salaya-market/cover.jpg',
        caption: {
          en: 'Salaya Market — E-Wallet Overview (Google Play)',
          th: 'ภาพรวมแอป Salaya Market E-Wallet (จาก Google Play)',
        },
      },
      {
        src: './images/projects/salaya-market/screen-1.jpg',
        caption: {
          en: 'Welcome, Member Sign-Up & Voucher Entry',
          th: 'หน้าต้อนรับ สมัครสมาชิก และใช้งาน Voucher',
        },
      },
      {
        src: './images/projects/salaya-market/screen-2.jpg',
        caption: {
          en: 'E-Wallet Home — Coins Balance, Top-Up, Pay & Transfer',
          th: 'หน้าหลักกระเป๋าเงิน — ยอดคอยน์ เติมเงิน สแกนจ่าย และโอน',
        },
      },
      {
        src: './images/projects/salaya-market/screen-3.jpg',
        caption: {
          en: 'Transfer & QR Code Payment Flow',
          th: 'หน้าโอนคอยน์และเลือกจ่ายผ่าน QR Code',
        },
      },
      {
        src: './images/projects/salaya-market/screen-4.jpg',
        caption: {
          en: 'Additional E-Wallet Screen (Google Play)',
          th: 'หน้าจอเพิ่มเติมจากแอปจริง (Google Play)',
        },
      },
    ],
    shortDescription: {
      en: 'Built from v0.1.0 through v1.3.0 store releases: wallet top-up, QR payment, transfers, downloadable slips, merchant bills, and API-connected supply ordering.',
      th: 'พัฒนาตั้งแต่เวอร์ชันแรก (v0.1.0) จนถึง v1.3.0: เติมเงิน, สแกนจ่าย QR, โอนเงินพร้อมดาวน์โหลดสลิป, ชำระบิลร้านค้า และระบบสั่งซื้อสินค้าที่เช็กสต็อกจริงผ่าน API',
    },
    overview: {
      en: 'A production fintech e-wallet and merchant operations app built from the ground up for Salaya Market. I led core feature delivery from v0.1.0 and managed end-to-end store releases from v1.0 to v1.3.0 across Play Store and App Store.',
      th: 'แอป E-Wallet และการจัดการร้านค้าสำหรับตลาดศาลายา พัฒนาต่อเนื่องตั้งแต่วางโครงสร้างแรก (v0.1.0) พร้อมรับผิดชอบการปล่อยอัปเดตจริงบน Play Store และ App Store ตั้งแต่ v1.0 ถึง v1.3.0',
    },
    highlights: {
      en: [
        'Top contributor from the initial version (v0.1.0) to v1.3.0: wallet top-up, QR payment, transfers, and transaction history with downloadable slips.',
        'Built bill payment for merchants and a supply-ordering workflow with real-time stock and sold-out handling connected to the production REST API.',
        'Managed end-to-end releases: versioning, UAT/production environments, and Android & iOS store builds.',
        'Used Bloc for predictable state management, with GetIt for dependency injection and secure storage for PIN and session data.',
      ],
      th: [
        'เป็น Top Contributor ตั้งแต่เวอร์ชันแรก (v0.1.0) ถึง v1.3.0 พัฒนาฟีเจอร์เติมเงิน, จ่ายผ่าน QR, โอนเงิน และประวัติธุรกรรมพร้อมบันทึกรูปสลิปได้',
        'สร้างระบบจ่ายบิลสำหรับร้านค้า และระบบสั่งซื้อวัตถุดิบที่รองรับการตรวจสอบจำนวนคงเหลือและสถานะสินค้าหมดเชื่อมต่อ API จริง',
        'ดูแลการปล่อยขึ้น Store ครบวงจร ทั้งเลขเวอร์ชัน, สภาพแวดล้อม UAT/Production และ Build ทั้ง Android & iOS',
        'ใช้ Bloc จัดการ State ให้เสถียร ใช้ GetIt จัดการ Dependency และเก็บ PIN กับ Session ใน Secure Storage',
      ],
    },
    techStack: ['Flutter', 'Bloc', 'GetIt', 'Firebase', 'QR', 'REST API'],
    uiHighlights: [
      {
        title: {
          en: 'E-Wallet Home, Balance & Quick Actions',
          th: 'หน้าหลัก E-Wallet แสดงยอดคงเหลือและปุ่มธุรกรรมด่วน',
        },
        badge: 'Screen 01',
        galleryIndex: 2,
        summary: {
          en: 'Clear balance header, one-tap Top-Up / Transfer / Pay shortcuts, loyalty promotions banner, and live recent transaction feed.',
          th: 'แสดงยอดคอยน์คงเหลือชัดเจน พร้อมปุ่มลัด โอน / เติมคอยน์ / จ่าย แบนเนอร์สิทธิประโยชน์ และประวัติรายการล่าสุดแบบอ่านง่าย',
        },
        implementation: {
          en: 'Bloc-driven wallet state + Dio REST API syncing + responsive card layout.',
          th: 'จัดการสถานะกระเป๋าเงินด้วย Bloc + เชื่อม API ผ่าน Dio',
        },
      },
      {
        title: {
          en: 'Transfer & QR Code Payment Flow',
          th: 'หน้าโอนเงินและจ่ายผ่าน QR Code พร้อมสลิป',
        },
        badge: 'Screen 02',
        galleryIndex: 3,
        summary: {
          en: 'Segmented switcher between phone-number transfer and QR scan/generate payment, complete with input validation and downloadable transaction slips.',
          th: 'สลับวิธีจ่ายระหว่างเบอร์โทรศัพท์กับ QR Code ได้ในหน้าเดียว มีตรวจสอบยอดก่อนยืนยัน และสร้างรูปสลิปให้ดาวน์โหลดเก็บไว้ได้',
        },
        implementation: {
          en: 'Native QR scan/generate + Bloc transaction state machine + image slip capture/save to device gallery.',
          th: 'เชื่อมต่อสแกน/สร้าง QR แบบ Native + ควบคุม Flow การโอนด้วย Bloc + แปลง Widget เป็นรูปสลิปบันทึกลงเครื่อง',
        },
      },
      {
        title: {
          en: 'Onboarding, Voucher & Merchant Ordering',
          th: 'หน้าเข้าสู่ระบบ Voucher และระบบสั่งวัตถุดิบร้านค้า',
        },
        badge: 'Screen 03',
        galleryIndex: 1,
        summary: {
          en: 'Flexible member / voucher entry alongside merchant bill payments and supply ordering with real-time stock & sold-out guards.',
          th: 'รองรับทั้งสมาชิกและการใช้ Voucher พร้อมระบบจ่ายบิลร้านค้าและสั่งซื้อวัตถุดิบที่เช็กสต็อกจริงและปิดปุ่มอัตโนมัติเมื่อสินค้าหมด',
        },
        implementation: {
          en: 'UAT / Production build flavors (v0.1.0 → v1.3.0) + stock-aware cart Bloc + Play Store & App Store release pipeline.',
          th: 'แยก Environment UAT/Prod ชัดเจน (v0.1.0 → v1.3.0) + ตะกร้าเช็กสต็อกด้วย Bloc + ปล่อยขึ้น Play Store & App Store',
        },
      },
    ],
    architectureLayers: [
      {
        layer: { en: '1. Presentation (UI)', th: '1. หน้าจอ UI (Presentation)' },
        items: ['Wallet Dashboard', 'QR Pay & Transfer', 'Downloadable Slip & Supply Cart'],
      },
      {
        layer: { en: '2. Persistent State', th: '2. State & ข้อมูลในเครื่อง' },
        items: ['Bloc / Cubit', 'GetIt DI', 'Secure Storage & PIN Lock'],
      },
      {
        layer: { en: '3. Domain & Repositories', th: '3. Repository & ธุรกิจ' },
        items: ['Wallet Transactions', 'Merchant Bill Pay', 'Inventory / Sold-Out Validation'],
      },
      {
        layer: { en: '4. API & Release Ops', th: '4. API & การปล่อยเวอร์ชัน' },
        items: ['Dio REST API (UAT/Prod)', 'Firebase Analytics & FCM', 'Play Store & App Store v1.0–v1.3'],
      },
    ],
    folderTree: `lib/
├── apps/                  # App shell & configuration
├── blocs/
│   ├── transfer/          # Coin transfer flow
│   ├── bill/              # Merchant bill payment
│   ├── order/             # Supply ordering
│   └── login/             # Sign-in & session
├── data/
│   ├── model/             # Typed API models
│   ├── repo/              # Repositories over Dio
│   └── services/          # API & device services
├── routes/                # GoRouter navigation
├── screens/
│   ├── top_up/            # Wallet top-up
│   ├── scan/              # QR scanner
│   ├── history/           # Transactions & slips
│   └── merchant/          # Merchant tools & ordering
└── widgets/               # PIN, OTP, dialogs & skeletons`,
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.salayamarket.e.wallet',
  },
  {
    id: 'jetts-th',
    title: 'Jetts TH',
    subtitle: {
      en: 'Jetts Fitness Thailand Member App',
      th: 'แอปสมาชิก Jetts Fitness Thailand',
    },
    category: 'fitness',
    categoryLabel: { en: 'Fitness', th: 'ฟิตเนส' },
    status: { en: 'Shipped', th: 'ปล่อยใช้งานแล้ว' },
    statusVariant: 'shipped',
    period: { en: 'Dec 2025 — Aug 2026', th: 'ธ.ค. 2025 — ส.ค. 2026' },
    role: { en: 'Mobile Developer (Contract → Full-time)', th: 'Mobile Developer (สัญญาจ้าง → ประจำ)' },
    platforms: ['Android', 'iOS'],
    coverImage: './images/projects/jetts-th/cover.jpg',
    gallery: [
      {
        src: './images/projects/jetts-th/cover.jpg',
        caption: {
          en: 'Jetts TH — Member App Overview (Google Play)',
          th: 'ภาพรวมแอป Jetts Fitness Thailand (จาก Google Play)',
        },
      },
      {
        src: './images/projects/jetts-th/screen-1.jpg',
        caption: {
          en: 'Daily Fitness Tracking & Member Dashboard',
          th: 'หน้าหลักติดตามการออกกำลังกายรายวันและสมาชิก',
        },
      },
      {
        src: './images/projects/jetts-th/screen-2.jpg',
        caption: {
          en: 'Class Booking & Waitlist Management',
          th: 'หน้าจองคลาสออกกำลังกายและระบบคิวรอ',
        },
      },
      {
        src: './images/projects/jetts-th/screen-3.jpg',
        caption: {
          en: 'Jetts News, Activities & Member Promotions',
          th: 'หน้าข่าวสาร กิจกรรม และโปรโมชันสมาชิก',
        },
      },
      {
        src: './images/projects/jetts-th/screen-4.jpg',
        caption: {
          en: 'Additional Jetts TH Screen (Google Play)',
          th: 'หน้าจอเพิ่มเติมจากแอปจริง (Google Play)',
        },
      },
    ],
    shortDescription: {
      en: 'Member points system, personal-training (PT) screens, 10-week progress tracking with photo upload, QR check-in & iOS camera fixes, force update, and Android SDK 36 upgrade.',
      th: 'พัฒนาระบบแต้มสมาชิก, หน้าจอ Personal Training (PT), บันทึกความคืบหน้าโปรแกรม 10 สัปดาห์พร้อมอัปโหลดรูป, แก้บั๊ก QR เช็กอิน/กล้อง iOS, เพิ่ม Force Update และอัปเกรด Android SDK 36',
    },
    overview: {
      en: 'Official companion mobile app for Jetts Fitness Thailand members. Started on contract building new member engagement features and fixing critical platform stability issues, which led directly to a full-time engineering offer.',
      th: 'แอปพลิเคชันสำหรับสมาชิก Jetts Fitness ประเทศไทย เริ่มพัฒนาในฐานะนักพัฒนาสัญญาจ้างเพื่อสร้างฟีเจอร์ด้านสมาชิกและแก้ปัญหาเสถียรภาพบน iOS/Android จนได้รับข้อเสนอเข้าทำงานประจำ',
    },
    highlights: {
      en: [
        'Built the member points system, personal-training (PT) screens, and 10-week program progress tracking with photo upload.',
        'Fixed QR check-in defects and iOS camera crashes reported in production.',
        'Implemented force-update mechanism and upgraded the Android target to SDK 36.',
      ],
      th: [
        'พัฒนาระบบคะแนนสะสมสมาชิก (Member Points), หน้าจอ Personal Training (PT) และระบบติดตามผลโปรแกรม 10 สัปดาห์พร้อมอัปโหลดรูปภาพ',
        'แก้ไขปัญหา QR Check-in และอาการแอปเด้งเมื่อใช้งานกล้องบน iOS',
        'เพิ่มระบบบังคับอัปเดต (Force Update) และอัปเกรดรองรับ Android SDK 36',
      ],
    },
    techStack: ['Flutter', 'Bloc', 'Provider', 'Firebase', 'QR', 'Android SDK 36'],
    uiHighlights: [
      {
        title: {
          en: 'Member Dashboard & Progress Tracking',
          th: 'หน้าหลักสมาชิกและติดตามความคืบหน้าโปรแกรม',
        },
        badge: 'Screen 01',
        galleryIndex: 1,
        summary: {
          en: 'Member tier card, workout metrics, circular goal progress ring, member points access, and 10-week program progress with photo upload.',
          th: 'การ์ดสถานะสมาชิก สถิติการออกกำลังกาย วงแหวนความคืบหน้า เชื่อมระบบแต้มสมาชิก หน้า PT และโปรแกรม 10 สัปดาห์พร้อมอัปโหลดรูป',
        },
        implementation: {
          en: 'Flutter Bloc & Provider state + camera/image cropping upload + Firebase Remote Config force-update check.',
          th: 'จัดการ State ด้วย Bloc & Provider + กล้องและครอปรูปอัปโหลด + ตรวจบังคับอัปเดตผ่าน Firebase Remote Config',
        },
      },
      {
        title: {
          en: 'Class Booking, Waitlist & QR Club Check-In',
          th: 'หน้าจองคลาส คิวรอ และสแกน QR เข้าคลับ',
        },
        badge: 'Screen 02',
        galleryIndex: 2,
        summary: {
          en: 'Class detail view with instant booking/waitlist confirmation modals, paired with reliable club QR check-in across iOS & Android.',
          th: 'หน้ารายละเอียดคลาสพร้อม Modal แจ้งผลจองสำเร็จ/เข้าคิวรอ และระบบสแกน QR เช็กอินเข้าคลับที่แก้บั๊กกล้องบน iOS เรียบร้อย',
        },
        implementation: {
          en: 'Fixed production QR check-in & iOS camera crash issues + upgraded Android target to SDK 36.',
          th: 'แก้ปัญหา QR Check-in และกล้องค้างบน iOS จาก Crashlytics พร้อมอัปเกรดรองรับ Android SDK 36',
        },
      },
      {
        title: {
          en: 'News, Promotions & Personal Training (PT)',
          th: 'หน้าข่าวสาร โปรโมชัน และ Personal Training (PT)',
        },
        badge: 'Screen 03',
        galleryIndex: 3,
        summary: {
          en: 'Tabbed member content feed for club news, promotions, and PT package/session tracking built during contract delivery.',
          th: 'หน้าฟีดข่าวสารและโปรโมชันแบบแบ่งแท็บ พร้อมชุดหน้าจอ Personal Training ที่พัฒนาส่งมอบจนได้รับข้อเสนอเข้าทำงานประจำ',
        },
        implementation: {
          en: 'Reusable card grid widgets + Firebase Analytics & Crashlytics + clean contract-to-production delivery.',
          th: 'ออกแบบคอมโพเนนต์การ์ดแบบนำกลับมาใช้ซ้ำได้ + เชื่อม Firebase Analytics & Crashlytics',
        },
      },
    ],
    architectureLayers: [
      {
        layer: { en: '1. Presentation (UI)', th: '1. หน้าจอ UI (Presentation)' },
        items: ['Member Dashboard', 'Points & PT Screens', '10-Week Photo Tracker & QR Check-In'],
      },
      {
        layer: { en: '2. State Management', th: '2. จัดการ State' },
        items: ['Bloc (New Modules)', 'Provider (Legacy Integration)', 'Form & Upload State'],
      },
      {
        layer: { en: '3. Native & Platform', th: '3. Native & แพลตฟอร์ม' },
        items: ['QR Scanner', 'iOS Camera & Image Cropping', 'Android SDK 36 Target'],
      },
      {
        layer: { en: '4. Firebase & Release', th: '4. Firebase & ความเสถียร' },
        items: ['Crashlytics Debugging', 'Remote Config Force Update', 'Play Store & App Store'],
      },
    ],
    folderTree: `lib/
├── app/
│   ├── config/            # Environment & Remote Config force update
│   └── route/             # GoRouter navigation & deep links
├── blocs/
│   ├── check_in/          # Club check-in & door access Bloc
│   ├── point_transactions/# Member points & privileges Bloc
│   ├── classes/           # Class booking & waitlist Bloc
│   ├── scan_qr_code/      # QR scanner & camera fix Bloc
│   └── version/           # Force-update & SDK version gate
├── data/
│   ├── models/            # Typed API & JSON models
│   ├── repo/              # Repositories (points, PT, classes)
│   └── service/           # Dio HTTP & Firebase services
├── screens/               # Dashboard, PT, 10-week tracker, QR UI
└── widgets/               # Reusable skeletons & UI components`,
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=co.th.jetts.jettsfitnessthailand',
  },
  {
    id: 'sales-crm',
    title: 'Sales Team CRM App',
    subtitle: {
      en: 'Customers, Appointments & Task Boards for Sales Teams',
      th: 'แอปจัดการลูกค้า นัดหมาย และบอร์ดงานสำหรับทีมขาย',
    },
    category: 'business',
    categoryLabel: { en: 'Business / CRM', th: 'งานขาย / CRM' },
    status: { en: 'Company Project', th: 'งานบริษัท' },
    statusVariant: 'research',
    period: { en: 'Jul 2025 — Jun 2026', th: 'ก.ค. 2025 — มิ.ย. 2026' },
    role: { en: 'Main Mobile Developer (170+ commits)', th: 'ผู้พัฒนาแอปหลัก (170+ commits)' },
    platforms: ['Android', 'iOS'],
    coverImage: './images/projects/sales-crm/cover.svg',
    gallery: [
      {
        src: './images/projects/sales-crm/cover.svg',
        caption: {
          en: 'Illustration only. Real screens and data are confidential.',
          th: 'ภาพประกอบเท่านั้น หน้าจอและข้อมูลจริงเป็นความลับของบริษัท',
        },
      },
    ],
    shortDescription: {
      en: 'Flutter app for sales teams: shared calendars, customer records with maps and CSV import, dashboard charts, and drag-and-drop task boards. I wrote most of the mobile code (170+ of about 230 commits).',
      th: 'แอป Flutter สำหรับทีมขาย: ปฏิทินที่ใช้ร่วมกันในทีม ข้อมูลลูกค้าพร้อมแผนที่และนำเข้าไฟล์ CSV กราฟบนแดชบอร์ด และบอร์ดงานแบบลากวาง ผมเขียนโค้ดฝั่งแอปเป็นส่วนใหญ่ (170+ จากราว 230 commits)',
    },
    overview: {
      en: 'A mobile CRM that helps sales agents plan their day, follow up customers and work with their team. I was the main developer of the Flutter app; teammates built the NestJS and PostgreSQL backend that it connects to. The app is not on the public stores, and screens and data are confidential, so this page shows an illustration only.',
      th: 'แอป CRM บนมือถือที่ช่วยให้ตัวแทนขายวางแผนงานประจำวัน ติดตามลูกค้า และทำงานร่วมกับทีม ผมเป็นผู้พัฒนาหลักของแอป Flutter ส่วนระบบหลังบ้าน NestJS และ PostgreSQL ที่แอปเชื่อมต่อเป็นงานของเพื่อนร่วมทีม แอปนี้ไม่ได้เปิดบน Store สาธารณะ หน้าจอและข้อมูลจริงเป็นความลับ หน้านี้จึงแสดงเฉพาะภาพประกอบ',
    },
    highlights: {
      en: [
        'Built the calendar module: team calendars with members, monthly and daily views, multi-day events, and appointment create, edit and delete.',
        'Built customer management: search and list views, customer details with Google Maps, appointment history, and CSV file import.',
        'Built the dashboard and daily plan with charts, plus the notification screens and Firebase Cloud Messaging setup.',
        'Co-developed the drag-and-drop task boards with cards, members, comments and file attachments.',
      ],
      th: [
        'พัฒนาโมดูลปฏิทิน: ปฏิทินทีมพร้อมสมาชิก มุมมองรายเดือนและรายวัน งานที่ยาวหลายวัน และการสร้าง แก้ไข ลบนัดหมาย',
        'พัฒนาส่วนจัดการลูกค้า: ค้นหาและรายการลูกค้า รายละเอียดพร้อม Google Maps ประวัตินัดหมาย และนำเข้าไฟล์ CSV',
        'พัฒนาแดชบอร์ดและแผนงานประจำวันพร้อมกราฟ รวมถึงหน้าการแจ้งเตือนและการตั้งค่า Firebase Cloud Messaging',
        'ร่วมพัฒนาบอร์ดงานแบบลากวาง พร้อมการ์ด สมาชิก ความคิดเห็น และไฟล์แนบ',
      ],
    },
    techStack: ['Flutter', 'Bloc', 'GetIt', 'GoRouter', 'Dio', 'Firebase', 'Google Maps', 'fl_chart', 'REST API'],
    uiHighlights: [
      {
        title: { en: 'Team Calendar & Appointments', th: 'ปฏิทินทีมและนัดหมาย' },
        badge: 'Calendar',
        galleryIndex: 0,
        summary: {
          en: 'Shared calendars with members, monthly and daily views, and events that run across several days.',
          th: 'ปฏิทินที่แชร์กับสมาชิกในทีม ดูได้ทั้งรายเดือนและรายวัน รองรับงานที่ยาวข้ามหลายวัน',
        },
        implementation: {
          en: 'Custom month grid with continuous event bars, Syncfusion daily calendar, and separate Blocs for list, month and detail.',
          th: 'สร้างตารางเดือนเองพร้อมแถบงานต่อเนื่อง ใช้ Syncfusion สำหรับรายวัน และแยก Bloc ของรายการ เดือน และรายละเอียด',
        },
      },
      {
        title: { en: 'Customers, Map & CSV Import', th: 'ลูกค้า แผนที่ และนำเข้า CSV' },
        badge: 'Customers',
        galleryIndex: 0,
        summary: {
          en: 'Search customers, see their address on a map, review past appointments, and import many customers from one file.',
          th: 'ค้นหาลูกค้า ดูที่อยู่บนแผนที่ ดูนัดหมายที่ผ่านมา และนำเข้าลูกค้าหลายรายจากไฟล์เดียว',
        },
        implementation: {
          en: 'Google Maps with geocoding, file picker upload, and form state managed with Bloc.',
          th: 'Google Maps พร้อมแปลงที่อยู่เป็นพิกัด เลือกไฟล์เพื่ออัปโหลด และจัดการสถานะฟอร์มด้วย Bloc',
        },
      },
      {
        title: { en: 'Dashboard & Task Boards', th: 'แดชบอร์ดและบอร์ดงาน' },
        badge: 'Dashboard',
        galleryIndex: 0,
        summary: {
          en: 'Charts summarise customers and daily plans; task cards move between lists by drag and drop.',
          th: 'กราฟสรุปลูกค้าและแผนงานประจำวัน ส่วนการ์ดงานย้ายระหว่างรายการได้ด้วยการลากวาง',
        },
        implementation: {
          en: 'fl_chart for charts and Flutter Draggable / DragTarget for boards, synced through the REST API.',
          th: 'ใช้ fl_chart ทำกราฟ และ Draggable / DragTarget ของ Flutter ทำบอร์ด โดยบันทึกผ่าน REST API',
        },
      },
    ],
    architectureLayers: [
      {
        layer: { en: '1. Presentation (UI)', th: '1. หน้าจอ UI (Presentation)' },
        items: ['Calendar & Appointments', 'Customers & Map', 'Dashboard & Task Boards'],
      },
      {
        layer: { en: '2. State Management', th: '2. จัดการ State' },
        items: ['Bloc per feature', 'GetIt DI', 'GoRouter'],
      },
      {
        layer: { en: '3. Data', th: '3. ข้อมูล' },
        items: ['Repositories over Dio', 'Typed models', 'Secure token storage'],
      },
      {
        layer: { en: '4. Services', th: '4. บริการที่เชื่อมต่อ' },
        items: ['Team-built NestJS REST API', 'Firebase Cloud Messaging', 'Google Maps'],
      },
    ],
    folderTree: `lib/
├── apps/                  # App shell & configuration
├── blocs/
│   ├── calendar/          # Team calendars & appointments
│   ├── customer/          # Customer list, form & address
│   ├── dashboard/         # Overview & daily plan
│   └── board/             # Task boards, cards & members
├── data/
│   ├── model/             # Typed API models
│   ├── repo/              # Repositories over Dio
│   └── service/           # API client & token handling
├── routes/                # GoRouter navigation
├── screens/               # Calendar, customers, dashboard, boards
└── services/              # Push notifications`,
  },
  {
    id: 'dormitory-platform',
    title: 'University Dormitory Management Platform',
    subtitle: {
      en: 'Web Platform · Backoffice (80+ routes) & Resident Portal',
      th: 'เว็บแพลตฟอร์มบริหารหอพักมหาวิทยาลัย · Backoffice (80+ หน้า) และพอร์ทัลผู้พักอาศัย',
    },
    category: 'web',
    categoryLabel: { en: 'Education · Backoffice & Resident', th: 'การศึกษา · Backoffice และผู้พัก' },
    status: { en: 'In Development', th: 'กำลังพัฒนา' },
    statusVariant: 'building',
    period: { en: 'Nov 2026 — Present', th: 'พ.ย. 2026 — ปัจจุบัน' },
    role: { en: 'Application Developer (Web)', th: 'Application Developer (เว็บ)' },
    platforms: ['Web'],
    coverImage: './images/projects/dormitory-platform/cover.svg',
    gallery: [
      {
        src: './images/projects/dormitory-platform/cover.svg',
        caption: {
          en: 'Illustration only. Real screens and data are confidential.',
          th: 'ภาพประกอบเท่านั้น หน้าจอและข้อมูลจริงเป็นความลับของลูกค้า',
        },
      },
    ],
    shortDescription: {
      en: 'University dormitory web platform with a Backoffice (80+ routes) and a Resident portal: meter readings, batch billing, RBAC for 18 staff roles, and resident booking and repair flows. React 19 · TypeScript · Tailwind CSS.',
      th: 'เว็บแพลตฟอร์มหอพักมหาวิทยาลัย ฝั่ง Backoffice (80+ หน้า) และพอร์ทัลผู้พักอาศัย: จดมิเตอร์ ออกบิลแบบชุด สิทธิ์ตามบทบาท 18 ตำแหน่ง และระบบจองห้อง แจ้งซ่อมของผู้พัก ด้วย React 19 · TypeScript · Tailwind CSS',
    },
    overview: {
      en: 'An ongoing web platform for running a university dormitory. Staff use the Backoffice for meters, billing, tenants, maintenance and reports; residents use their own portal to book rooms, renew contracts and report repairs. Screens and data are confidential, so this page shows an illustration only.',
      th: 'เว็บแพลตฟอร์มสำหรับบริหารหอพักมหาวิทยาลัยที่กำลังพัฒนาอยู่ เจ้าหน้าที่ใช้ Backoffice จัดการมิเตอร์ บิล ผู้พัก งานซ่อม และรายงาน ส่วนผู้พักใช้พอร์ทัลของตัวเองเพื่อจองห้อง ต่อสัญญา และแจ้งซ่อม หน้าจอและข้อมูลจริงเป็นความลับ หน้านี้จึงแสดงเฉพาะภาพประกอบ',
    },
    highlights: {
      en: [
        'Built core Backoffice modules: monthly utility meter readings, batch invoice billing (meter-change splits, anomaly warnings), multi-filter tenant/PR tables, and PDF/Excel report exports with print-layout handling.',
        'Implemented RBAC permission flows across 18 staff roles (user management, dedicated meter-reader role, role-scoped maintenance ticket views).',
        'Built Resident web flows: room/bed booking, contract renewal, and repair reporting with photo upload.',
        'Collaborated via GitLab with TypeScript and Biome quality gates in a Docker / Nginx and Node.js serving setup with web security headers (CSP, HSTS, X-Frame-Options).',
      ],
      th: [
        'พัฒนาโมดูลหลักของ Backoffice: จดมิเตอร์ค่าน้ำค่าไฟรายเดือน ออกใบแจ้งหนี้แบบชุด (แยกยอดเมื่อเปลี่ยนมิเตอร์ และเตือนค่าผิดปกติ) ตารางผู้พักและ PR ที่กรองได้หลายเงื่อนไข และส่งออกรายงาน PDF/Excel พร้อมจัดหน้าสำหรับพิมพ์',
        'วางระบบสิทธิ์ตามบทบาท (RBAC) ครอบคลุมเจ้าหน้าที่ 18 ตำแหน่ง เช่น จัดการผู้ใช้ บทบาทผู้จดมิเตอร์โดยเฉพาะ และมุมมองงานซ่อมตามสิทธิ์',
        'พัฒนาหน้าเว็บฝั่งผู้พัก: จองห้อง/เตียง ต่อสัญญา และแจ้งซ่อมพร้อมแนบรูป',
        'ทำงานร่วมทีมผ่าน GitLab มีด่านตรวจคุณภาพด้วย TypeScript และ Biome รันบน Docker / Nginx และ Node.js พร้อม Security Header (CSP, HSTS, X-Frame-Options)',
      ],
    },
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'TanStack Router', 'TanStack Table', 'Zod', 'Node.js', 'Docker', 'Nginx', 'Biome'],
    uiHighlights: [
      {
        title: {
          en: 'Meters & Batch Billing',
          th: 'จดมิเตอร์และออกบิลแบบชุด',
        },
        badge: 'Backoffice',
        galleryIndex: 0,
        summary: {
          en: 'Monthly meter readings feed batch invoices, with splits when a meter is changed and warnings for unusual readings.',
          th: 'ค่ามิเตอร์รายเดือนนำไปออกใบแจ้งหนี้แบบชุด แยกยอดเมื่อมีการเปลี่ยนมิเตอร์ และเตือนเมื่อค่าที่จดผิดปกติ',
        },
        implementation: {
          en: 'TanStack Router pages with Zod-validated forms; TanStack Table for multi-filter lists; PDF/Excel exports with print layouts.',
          th: 'หน้าเว็บด้วย TanStack Router ฟอร์มตรวจค่าด้วย Zod ตารางกรองหลายเงื่อนไขด้วย TanStack Table และส่งออก PDF/Excel พร้อมจัดหน้าพิมพ์',
        },
      },
      {
        title: {
          en: 'Roles & Permissions',
          th: 'บทบาทและสิทธิ์การใช้งาน',
        },
        badge: 'RBAC',
        galleryIndex: 0,
        summary: {
          en: '18 staff roles, including a dedicated meter-reader role and maintenance tickets scoped to each role.',
          th: 'บทบาทเจ้าหน้าที่ 18 ตำแหน่ง รวมถึงบทบาทผู้จดมิเตอร์โดยเฉพาะ และงานซ่อมที่แต่ละบทบาทเห็นเฉพาะส่วนของตน',
        },
        implementation: {
          en: 'Permission matrix with route guards, so each role only sees the pages and actions it is allowed to use.',
          th: 'ตารางสิทธิ์ (Permission Matrix) ร่วมกับ Route Guard ให้แต่ละบทบาทเห็นเฉพาะหน้าและปุ่มที่มีสิทธิ์',
        },
      },
      {
        title: {
          en: 'Resident Portal',
          th: 'พอร์ทัลผู้พักอาศัย',
        },
        badge: 'Resident',
        galleryIndex: 0,
        summary: {
          en: 'Residents book a room or bed, renew their contract, and report repairs with photos.',
          th: 'ผู้พักจองห้องหรือเตียง ต่อสัญญา และแจ้งซ่อมพร้อมแนบรูปได้เอง',
        },
        implementation: {
          en: 'Responsive React pages with Tailwind CSS, form checks with Zod, and photo upload for repair reports.',
          th: 'หน้าเว็บ React ที่รองรับทุกขนาดจอด้วย Tailwind CSS ตรวจข้อมูลฟอร์มด้วย Zod และอัปโหลดรูปสำหรับแจ้งซ่อม',
        },
      },
    ],
    architectureLayers: [
      {
        layer: { en: '1. Web Apps', th: '1. เว็บแอป' },
        items: ['Backoffice (80+ routes)', 'Resident portal', 'React 19 + Tailwind CSS'],
      },
      {
        layer: { en: '2. Routing & Data', th: '2. Routing และข้อมูล' },
        items: ['TanStack Router (route guards)', 'TanStack Table', 'Zod validation'],
      },
      {
        layer: { en: '3. Access Control', th: '3. ควบคุมสิทธิ์' },
        items: ['RBAC permission matrix', '18 staff roles', 'Role-scoped views'],
      },
      {
        layer: { en: '4. Quality & Serving', th: '4. คุณภาพและการให้บริการ' },
        items: ['GitLab · TypeScript · Biome', 'Docker · Nginx · Node.js', 'CSP · HSTS · X-Frame-Options'],
      },
    ],
    folderTree: `dormitory-platform/        # module overview (names generalised)
├── backoffice/            # 80+ routes
│   ├── meters/            # Monthly utility readings
│   ├── billing/           # Batch invoices, meter-change splits
│   ├── tenants/           # Multi-filter tenant / PR tables
│   ├── maintenance/       # Role-scoped repair tickets
│   ├── reports/           # PDF / Excel exports
│   └── users-roles/       # RBAC for 18 staff roles
├── resident/              # Booking, contract renewal, repairs
└── deploy/                # Docker · Nginx security headers`,
  },
  {
    id: 'backoffice-systems',
    title: 'Company Back-Office Systems',
    subtitle: {
      en: 'Team Design Work · 5 Internal Web Systems',
      th: 'งานออกแบบร่วมกับทีม · ระบบเว็บภายใน 5 ระบบ',
    },
    category: 'web',
    categoryLabel: { en: 'Team Design · Back Office', th: 'งานออกแบบทีม · Backoffice' },
    status: { en: 'Team Project', th: 'งานทีม' },
    statusVariant: 'research',
    period: { en: 'While at Natachat', th: 'ระหว่างทำงานที่ Natachat' },
    role: { en: 'Design Team Member', th: 'สมาชิกทีมออกแบบ' },
    platforms: ['Web'],
    coverImage: './images/projects/backoffice-systems/wallet.svg',
    gallery: [
      {
        src: './images/projects/backoffice-systems/wallet.svg',
        caption: {
          en: 'E-wallet back office (illustration only, no real screens or data)',
          th: 'ระบบหลังบ้าน E-Wallet (ภาพประกอบเท่านั้น ไม่ใช่หน้าจอหรือข้อมูลจริง)',
        },
      },
      {
        src: './images/projects/backoffice-systems/approval.svg',
        caption: {
          en: 'Approval workflow (illustration only, no real screens or data)',
          th: 'ระบบขออนุมัติ (ภาพประกอบเท่านั้น ไม่ใช่หน้าจอหรือข้อมูลจริง)',
        },
      },
      {
        src: './images/projects/backoffice-systems/fitness.svg',
        caption: {
          en: 'Fitness club back office (illustration only, no real screens or data)',
          th: 'ระบบหลังบ้านฟิตเนส (ภาพประกอบเท่านั้น ไม่ใช่หน้าจอหรือข้อมูลจริง)',
        },
      },
      {
        src: './images/projects/backoffice-systems/tracking.svg',
        caption: {
          en: 'Location monitoring (illustration only, no real screens or data)',
          th: 'ระบบติดตามตำแหน่ง (ภาพประกอบเท่านั้น ไม่ใช่หน้าจอหรือข้อมูลจริง)',
        },
      },
      {
        src: './images/projects/backoffice-systems/incident.svg',
        caption: {
          en: 'Incident response back office (illustration only, no real screens or data)',
          th: 'ระบบหลังบ้านรับแจ้งเหตุ (ภาพประกอบเท่านั้น ไม่ใช่หน้าจอหรือข้อมูลจริง)',
        },
      },
    ],
    shortDescription: {
      en: 'Part of the team that designed five back-office systems: e-wallet, approval workflow, fitness club, location monitoring, and incident response. Development was done by teammates.',
      th: 'เป็นส่วนหนึ่งของทีมออกแบบระบบหลังบ้าน 5 ระบบ: E-Wallet, ระบบขออนุมัติ, ฟิตเนส, ระบบติดตามตำแหน่ง และระบบรับแจ้งเหตุ โดยเพื่อนร่วมทีมเป็นผู้พัฒนาโค้ด',
    },
    overview: {
      en: 'Internal web systems that staff use to run daily work. I took part in the design as a member of the team, and teammates developed the web apps and APIs. Client names, real screens and data are confidential, so this page uses general names and illustrations only.',
      th: 'ระบบเว็บภายในที่เจ้าหน้าที่ใช้ทำงานประจำวัน ผมร่วมออกแบบในฐานะสมาชิกทีม ส่วนเว็บและ API พัฒนาโดยเพื่อนร่วมทีม ชื่อลูกค้า หน้าจอ และข้อมูลจริงเป็นความลับ หน้านี้จึงใช้ชื่อกลางและภาพประกอบเท่านั้น',
    },
    highlights: {
      en: [
        'Took part in the team design of five back-office systems for different kinds of work.',
        'The systems cover data tables, forms, dashboards, reports, request approval and map views.',
      ],
      th: [
        'ร่วมออกแบบระบบหลังบ้าน 5 ระบบกับทีม สำหรับงานที่ต่างกัน',
        'ระบบครอบคลุมตารางข้อมูล ฟอร์ม แดชบอร์ด รายงาน การขออนุมัติ และหน้าแผนที่',
      ],
    },
    techStack: ['Team Design', 'Back Office', 'Dashboards', 'Data Tables', 'Forms', 'Map View'],
    uiHighlights: [
      {
        title: { en: 'E-Wallet Back Office', th: 'ระบบหลังบ้าน E-Wallet' },
        badge: 'E-Wallet',
        galleryIndex: 0,
        summary: {
          en: 'Staff manage customers, merchants, bills, orders, top-ups, vouchers and promotions, and review transactions.',
          th: 'เจ้าหน้าที่จัดการลูกค้า ร้านค้า บิล คำสั่งซื้อ การเติมเงิน Voucher และโปรโมชัน พร้อมตรวจรายการธุรกรรม',
        },
        implementation: {
          en: 'Built by the team with Next.js, Ant Design · Go API.',
          th: 'ทีมพัฒนาด้วย Next.js, Ant Design · Go API',
        },
      },
      {
        title: { en: 'Approval Workflow', th: 'ระบบขออนุมัติภายในองค์กร' },
        badge: 'Approval',
        galleryIndex: 1,
        summary: {
          en: 'People submit requests and follow their status; approvers work from one request list with a dashboard.',
          th: 'พนักงานส่งคำขอและติดตามสถานะ ผู้อนุมัติทำงานจากรายการคำขอเดียว พร้อมแดชบอร์ดสรุป',
        },
        implementation: {
          en: 'Built by the team with Next.js, Ant Design · Go API.',
          th: 'ทีมพัฒนาด้วย Next.js, Ant Design · Go API',
        },
      },
      {
        title: { en: 'Fitness Club Back Office', th: 'ระบบหลังบ้านฟิตเนส' },
        badge: 'Fitness',
        galleryIndex: 2,
        summary: {
          en: 'Members, clubs, classes, corporate accounts, rewards, news, reports and staff roles in one place.',
          th: 'รวมสมาชิก สาขา คลาส ลูกค้าองค์กร ของรางวัล ข่าวสาร รายงาน และสิทธิ์เจ้าหน้าที่ไว้ในที่เดียว',
        },
        implementation: {
          en: 'Built by the team with Next.js, Ant Design · NestJS API.',
          th: 'ทีมพัฒนาด้วย Next.js, Ant Design · NestJS API',
        },
      },
      {
        title: { en: 'Location Monitoring', th: 'ระบบติดตามตำแหน่งอุปกรณ์' },
        badge: 'Location',
        galleryIndex: 3,
        summary: {
          en: 'A map view with zones, route history, device status and alerts, plus reports for managers.',
          th: 'หน้าแผนที่พร้อมเขตพื้นที่ เส้นทางย้อนหลัง สถานะอุปกรณ์ และการแจ้งเตือน รวมถึงรายงานสำหรับผู้บริหาร',
        },
        implementation: {
          en: 'Built by the team with React, TanStack Router, Leaflet · Go API.',
          th: 'ทีมพัฒนาด้วย React, TanStack Router, Leaflet · Go API',
        },
      },
      {
        title: { en: 'Incident Response Back Office', th: 'ระบบหลังบ้านรับแจ้งเหตุ' },
        badge: 'Incident',
        galleryIndex: 4,
        summary: {
          en: 'Staff receive reports, answer calls and chats, follow each case, publish news and review reports.',
          th: 'เจ้าหน้าที่รับแจ้งเหตุ รับสายและตอบแชต ติดตามแต่ละเรื่อง ลงข่าวสาร และดูรายงาน',
        },
        implementation: {
          en: 'Built by the team with Next.js, Ant Design, Leaflet · Go API.',
          th: 'ทีมพัฒนาด้วย Next.js, Ant Design, Leaflet · Go API',
        },
      },
    ],
    architectureLayers: [
      {
        layer: { en: '1. Design (my part, with the team)', th: '1. งานออกแบบ (ส่วนที่ผมร่วมกับทีม)' },
        items: ['E-Wallet', 'Approval Workflow', 'Fitness Club', 'Location Monitoring', 'Incident Response'],
      },
      {
        layer: { en: '2. Web Apps (built by teammates)', th: '2. เว็บแอป (เพื่อนร่วมทีมพัฒนา)' },
        items: ['Next.js + Ant Design', 'React + TanStack Router'],
      },
      {
        layer: { en: '3. APIs (built by teammates)', th: '3. API (เพื่อนร่วมทีมพัฒนา)' },
        items: ['Go', 'NestJS', 'PostgreSQL'],
      },
    ],
    folderTree: `back-office-systems/       # module overview (names generalised)
├── e-wallet/              # Customers, merchants, bills, orders
├── approval/              # Requests, status & dashboard
├── fitness-club/          # Members, classes, rewards, reports
├── location-monitoring/   # Map, zones, devices & alerts
└── incident-response/     # Reports, calls, chat & news`,
  },
  {
    id: 'waveform-web-demo',
    title: 'WAVEFORM — Interactive 3D Studio',
    subtitle: {
      en: 'Scroll-Driven 3D Headphone Studio & Live Finish Configurator · Web Demo',
      th: 'เว็บโชว์เคสหูฟัง 3 มิติ พร้อมเปลี่ยนสีสด 4 สีและร้านค้าจำลอง',
    },
    category: 'web',
    categoryLabel: { en: 'Open Source · 3D', th: 'Open Source · 3D' },
    status: { en: 'Live Web Demo', th: 'ลองเล่นบนเว็บได้' },
    statusVariant: 'live',
    period: { en: 'Open Source Showcase', th: 'โปรเจคตัวอย่างสาธารณะ' },
    role: { en: 'Author · Front-End & 3D', th: 'ผู้พัฒนา · Front-End และ 3D' },
    platforms: ['Web'],
    coverImage: './images/projects/waveform-demo/cover.jpg',
    gallery: [
      {
        src: './images/projects/waveform-demo/cover.jpg',
        caption: {
          en: 'Hero — procedural 3D headphone model with pointer-driven tilt & studio light',
          th: 'หน้าแรก — โมเดลหูฟัง 3 มิติพร้อมการเอียงและแสงสะท้อนโลหะตามเมาส์',
        },
      },
      {
        src: './images/projects/waveform-demo/screen-1.jpg',
        caption: {
          en: 'Scroll to explode the ear cup into 5 numbered layers (01–05)',
          th: 'เลื่อนหน้าเพื่อแยกชิ้นส่วนหูฟังออกเป็น 5 ชั้นพร้อมเลขกำกับ (01–05)',
        },
      },
      {
        src: './images/projects/waveform-demo/configurator.jpg',
        caption: {
          en: 'Live 3D color configurator across 4 anodized metallic finishes',
          th: 'ตัวเลือกเปลี่ยนสีหูฟัง 3 มิติสด 4 ผิวสัมผัสพร้อมเชื่อมเข้าตะกร้า',
        },
      },
      {
        src: './images/projects/waveform-demo/screen-2.jpg',
        caption: {
          en: 'Obsidian collection — type filters, price sort, and slide-over demo bag',
          th: 'คอลเลกชันโทนดำ — กรองตามประเภท เรียงราคา และตะกร้าสไลด์ด้านขวา',
        },
      },
    ],
    shortDescription: {
      en: 'Obsidian-luxury 3D headphone showcase with scroll-driven layer disassembly, cursor-reactive metal reflections, live 4-finish 3D color configurator, and a slide-over demo bag.',
      th: 'เว็บโชว์เคสหูฟัง 3 มิติโทนมืดหรู (three.js) แยกชิ้นและประกอบกลับตามการเลื่อนหน้า เปลี่ยนสี 3 มิติสด 4 สี แสงและมุมเอียงตามเมาส์ พร้อมคอลเลกชันและตะกร้าสไลด์จำลอง',
    },
    overview: {
      en: 'A cinematic front-end showcase: a procedural 3D headphone model emerges from darkness, separates into 5 numbered layers as you scroll, zooms into the 40 mm titanium driver with living sound waves, and reassembles into a live 4-finish 3D color configurator followed by an obsidian mock collection. Respects reduced-motion settings and falls back cleanly when WebGL 2 is unavailable.',
      th: 'โปรเจคตัวอย่างงาน Front-End สาธารณะแนวสตูดิโอ 3 มิติ โมเดลหูฟังค่อยๆ โผล่จากความมืด แยกชิ้นส่วน 5 ชั้นพร้อมเลขกำกับ ซูมเข้าไดรเวอร์ไทเทเนียม 40 มม. คู่คลื่นเสียงที่เคลื่อนไหวต่อเนื่อง แล้วประกอบกลับสู่หน้าเลือกสี 3 มิติสด 4 สี ต่อด้วยคอลเลกชันโทนดำ รองรับโหมดลดการเคลื่อนไหวและมีภาพนิ่งสำรองเมื่อไม่มี WebGL 2',
    },
    highlights: {
      en: [
        'Scroll storytelling drives the 3D model: emerge from darkness, explode 5 numbered layers, zoom into the 40 mm driver with continuous sound waves and animated counters, then reassemble into the configurator.',
        'Live 3D finish configurator: switch smoothly across Graphite Black, Titanium Silver, Champagne Gold, and Midnight Cobalt via real-time material & GLSL brushed-metal shader interpolation synced to the bag.',
        'Pointer-driven studio polish: subtle hover tilt, cursor-following spotlight and metallic sheen, plus magnetic CTA buttons that disable automatically under reduced motion.',
        'Timeline math unit-tested with Node’s test runner across 5 viewports; GitHub Actions tests, bundles three.js with esbuild, and deploys to GitHub Pages.',
      ],
      th: [
        'ไทม์ไลน์ตามการเลื่อนหน้าควบคุมโมเดล 3 มิติ: โผล่จากความมืด แยกชิ้นส่วน 5 ชั้น ซูมเข้าไดรเวอร์ 40 มม. พร้อมคลื่นเสียงต่อเนื่องและตัวเลขสเปกวิ่ง แล้วประกอบกลับเข้าสู่หน้าเลือกสี',
        'เปลี่ยนสี 3 มิติสด 4 สี (Graphite Black, Titanium Silver, Champagne Gold, Midnight Cobalt) ด้วยการเปลี่ยนสีวัสดุและ GLSL shader แบบนุ่มนวลพร้อมส่งชื่อสีเข้าตะกร้า',
        'ลูกเล่นตอบสนองเคอร์เซอร์: หูฟังเอียงและสะท้อนแสงโลหะตามเมาส์ แสงสปอตไลต์เคลื่อนตามเคอร์เซอร์ และปุ่มแม่เหล็กที่ปิดตัวเองอัตโนมัติในโหมดลดการเคลื่อนไหว',
        'ทดสอบตรรกะไทม์ไลน์ด้วย Node test runner บน 5 ขนาดจอ และใช้ GitHub Actions รันเทส รวมไฟล์ three.js ด้วย esbuild แล้ว Deploy ขึ้น GitHub Pages',
      ],
    },
    techStack: ['JavaScript', 'three.js', 'GLSL', 'WebGL 2', 'esbuild', 'GitHub Actions'],
    uiHighlights: [
      {
        title: {
          en: 'Hero Model & Cursor Lighting',
          th: 'โมเดลหน้าแรกและแสงสะท้อนตามเมาส์',
        },
        badge: 'Screen 01',
        galleryIndex: 0,
        summary: {
          en: 'Full-screen 3D model behind bold metallic type with subtle hover tilt, cursor spotlight, Play, Motion and Sound controls.',
          th: 'โมเดล 3 มิติเต็มจอหลังตัวอักษรใหญ่ เอียงและสะท้อนแสงตามเมาส์ พร้อมแถบควบคุม Play, Motion และ Sound ด้านล่าง',
        },
        implementation: {
          en: 'three.js WebGLRenderer + custom brushed-metal GLSL shader reacting to pointer coordinates; optional Web Audio ambient chord.',
          th: 'three.js WebGLRenderer + GLSL shader ผิวโลหะปัดลายที่เปลี่ยนมุมแสงตามเคอร์เซอร์ พร้อมเสียงคลื่นความถี่ผ่าน Web Audio API',
        },
      },
      {
        title: {
          en: 'Exploded View & Part Labels',
          th: 'มุมมองแยกชิ้นส่วนและป้ายเลข 01–05',
        },
        badge: 'Screen 02',
        galleryIndex: 1,
        summary: {
          en: 'Ear cushion, grille, driver, ring and shell spread apart with numbered technical callouts; tap any label to inspect details.',
          th: 'เบาะรองหู ตะแกรง ไดรเวอร์ วงแหวน และฝาครอบแยกออกพร้อมเส้นชี้และเลข 01–05 กดป้ายเพื่ออ่านหน้าที่ของแต่ละชิ้น',
        },
        implementation: {
          en: 'Pure timeline(t, width, height) function maps scroll progress to pose, spread and focus; unit-tested for smooth, gap-free motion.',
          th: 'ฟังก์ชัน timeline(t, width, height) แปลงระยะเลื่อนเป็นท่าทาง ระยะแยก และจุดโฟกัส มีเทสตรวจว่าการเคลื่อนไหวต่อเนื่องไม่กระตุก',
        },
      },
      {
        title: {
          en: 'Live 4-Finish 3D Configurator',
          th: 'ตัวเลือกเปลี่ยนสี 3 มิติสด 4 สี',
        },
        badge: 'Screen 03',
        galleryIndex: 2,
        summary: {
          en: 'Switch anodized metal and leather finishes in real time (Graphite, Titanium, Champagne Gold, Midnight Cobalt) and add the chosen finish straight to the bag.',
          th: 'สลับผิวโลหะและหนังได้ทันที 4 สี (Graphite, Titanium, Champagne Gold, Midnight Cobalt) และส่งสีที่เลือกเข้าตะกร้าโดยตรง',
        },
        implementation: {
          en: 'Smooth color and shader uniform lerping across matcap materials & earcup face shader, synced via custom events to shop.js.',
          th: 'Lerp สีวัสดุ Matcap และค่า uniform ของ shader แบบนุ่มนวล พร้อมส่ง CustomEvent เชื่อมต่อกับระบบตะกร้าใน shop.js',
        },
      },
      {
        title: {
          en: 'Obsidian Collection & Slide-Over Bag',
          th: 'คอลเลกชันโทนดำและตะกร้าสไลด์',
        },
        badge: 'Screen 04',
        galleryIndex: 3,
        summary: {
          en: 'Cohesive dark showroom with filter pills, price sorting, product detail drawer, and a finish-aware slide-over demo cart.',
          th: 'หน้าร้านโทนดำต่อเนื่องพร้อมตัวกรอง เรียงราคา หน้าต่างรายละเอียดสินค้า และตะกร้าสไลด์ด้านขวาที่แสดงสีที่เลือก',
        },
        implementation: {
          en: 'Native <dialog> drawer, event delegation with data-action buttons, magnetic CTAs, and validated localStorage persistence.',
          th: 'ใช้ <dialog> เป็นลิ้นชักสไลด์ จัดการคลิกด้วย data-action ปุ่มแม่เหล็ก และตรวจค่าตะกร้าที่เก็บใน localStorage',
        },
      },
    ],
    architectureLayers: [
      {
        layer: { en: '1. Page & Styles', th: '1. หน้าเว็บและสไตล์' },
        items: ['index.html (Thai UI)', 'style / parts / cinema CSS', 'Reduced-motion & WebGL fallback'],
      },
      {
        layer: { en: '2. 3D Scene', th: '2. ฉาก 3 มิติ' },
        items: ['headphones.js (procedural model)', 'parts.js (render, input, labels)', 'three.js WebGL renderer'],
      },
      {
        layer: { en: '3. Logic', th: '3. ตรรกะ' },
        items: ['timeline.js (scroll → pose)', 'shop.js (catalog, cart)', 'localStorage cart restore'],
      },
      {
        layer: { en: '4. Test & Deploy', th: '4. ทดสอบและ Deploy' },
        items: ['node --test (5 screen sizes)', 'esbuild bundle → model.js', 'GitHub Actions → GitHub Pages'],
      },
    ],
    folderTree: `demo-front-end/
├── src/
│   ├── index.html          # Page shell, story sections & shop
│   ├── styles/             # style.css · parts.css · cinema.css
│   ├── scripts/            # shop.js (catalog, cart) · cinema.js
│   └── three/              # Bundled into scripts/model.js
│       ├── parts.js        # Renderer, scroll/drag input, labels
│       ├── headphones.js   # Procedural three.js headphone model
│       └── timeline.js     # Pure scroll → pose function
├── public/                 # Product images, three.js licence
├── tests/                  # Timeline tests on 5 screen sizes
├── tools/                  # build.mjs (esbuild → dist) · serve.mjs
└── .github/workflows/      # Test → build → GitHub Pages`,
    liveDemoUrl: 'https://xzasakue12.github.io/demo-front-end/',
    githubUrl: 'https://github.com/xzasakue12/demo-front-end',
  },
  {
    id: 'payflow-ewallet-demo',
    title: 'PayFlow — Flutter E-Wallet Demo',
    subtitle: {
      en: 'Open-Source Mock E-Wallet Showcase & Live Flutter Web Demo',
      th: 'โปรเจคโอเพนซอร์ส Flutter E-Wallet (Mock Data) พร้อมเว็บลองเล่นจริง',
    },
    category: 'fintech',
    categoryLabel: { en: 'Fintech · Open Source', th: 'การเงิน · Open Source' },
    status: { en: 'Live Web Demo', th: 'ลองเล่นบนเว็บได้' },
    statusVariant: 'live',
    period: { en: 'Open Source Showcase', th: 'โปรเจคตัวอย่างสาธารณะ' },
    role: { en: 'Author · Clean Architecture & Tests', th: 'ผู้พัฒนาเดี่ยว · โค้ด & เทสครบชุด' },
    platforms: ['Web Demo', 'Android', 'iOS'],
    coverImage: './images/projects/payflow-demo/cover.jpg',
    gallery: [
      {
        src: './images/projects/payflow-demo/cover.jpg',
        caption: {
          en: 'PayFlow — Obsidian fintech studio: framed phone, live 3-finish metallic card, 1-click scenarios and stepped 01–04 Live Bloc Inspector',
          th: 'PayFlow — สตูดิโอโทน Obsidian: กรอบมือถือ การ์ดโลหะสลับสีสด 3 สี ปุ่มลอง Flow คลิกเดียว และ Live Bloc Inspector ติดเลขขั้น 01–04',
        },
      },
      {
        src: './images/projects/payflow-demo/slip.jpg',
        caption: {
          en: 'Perforated digital slip right after a payment: studio watermark, Hero transition, self-drawing check and one-shot confetti',
          th: 'สลิปดิจิทัลรอยปรุพร้อมลายน้ำหลังจ่ายเงิน: Hero transition, เครื่องหมายถูกวาดตัวเอง และ Confetti ครั้งเดียว',
        },
      },
    ],
    shortDescription: {
      en: 'Interactive 100% mock-data Flutter E-Wallet built for code inspection & live testing: Obsidian studio shell with 1-click scenarios, live 3-finish metallic card, HydratedBloc persistence, QR Pay/Receive, perforated Digital Slips, and 17 Unit/Bloc/Widget tests.',
      th: 'โปรเจค Flutter E-Wallet แบบ Mock Data 100% โทน Obsidian Studio: ปุ่มลอง Flow คลิกเดียว การ์ดโลหะสลับสีสด 3 สี จดจำสถานะด้วย HydratedBloc, GoRouter, QR Pay/รับเงิน, สลิปดิจิทัลรอยปรุ และ Automated Test ผ่านครบ 17 เคส',
    },
    overview: {
      en: 'Built as a clean public Flutter reference repository so engineers and hiring teams can inspect real production patterns — Feature-First architecture, HydratedBloc persistence across page reloads, GetIt dependency injection, GoRouter navigation, qr_flutter code generation, and automated bloc_test + mocktail coverage via GitHub Actions.',
      th: 'สร้างขึ้นเป็น Public Repo ตัวอย่างเพื่อให้ทีมเทคนิคและผู้สัมภาษณ์เข้ามาอ่านโค้ดและลองกดเล่นได้ทันที แสดงการจัดโครงสร้างแบบ Feature-First, HydratedBloc ที่จำยอดเงินแม้รีเฟรชหน้าเว็บ, GetIt DI, GoRouter, สร้าง QR จริงด้วย qr_flutter และรัน Unit/Bloc Test อัตโนมัติผ่าน GitHub Actions',
    },
    highlights: {
      en: [
        '100% interactive with zero API keys required: test Top-Up, Peer Transfer (with insufficient-balance guard), Mock QR Pay, My QR Generator, Merchant Bills, and Searchable History.',
        'State persists automatically across browser reloads via HydratedBloc, with one-tap Reset Demo Data.',
        'Verified with 17 automated tests (Unit, Mock Repository, HydratedBloc JSON round-trip & bloc_test/mocktail, Bloc Inspector, plus Widget tests for finish switching & desktop scenarios) and zero issues on flutter analyze.',
        'Private-banking studio polish: Obsidian + Champagne design system, live 3-finish wallet card (Emerald / Obsidian / Champagne), 1-click desktop scenarios, perforated digital slips, instant HTML splash, WebAssembly build, and stepped 01–04 Live Bloc Inspector. All motion respects reduced-motion settings.',
        'CI/CD pipeline via GitHub Actions automatically runs analysis, tests, and deploys the Flutter Web build to GitHub Pages.',
      ],
      th: [
        'กดลองเล่นได้จริงครบทุก flow โดยไม่ต้องล็อกอิน: เติมเงิน, โอนเงิน (เช็กยอดไม่พอจริง), สแกนจ่าย QR จำลอง, สร้าง My QR จริง, จ่ายบิลร้านค้า และค้นหาประวัติรายการพร้อมเปิดสลิป',
        'จดจำข้อมูลยอดเงินและสลิปข้ามการรีเฟรชด้วย HydratedBloc พร้อมปุ่มรีเซ็ตข้อมูลเดโมได้ตลอด',
        'มี Automated Tests ผ่านครบ 17 เคส (Unit, Mock Repository, HydratedBloc + bloc_test/mocktail, Bloc Inspector และ Widget Test ตรวจการสลับสีการ์ดกับปุ่ม Scenario) และ flutter analyze ผ่าน 0 ปัญหา',
        'มาตรฐานงาน Private-Banking Studio: โทนสี Obsidian + Champagne, การ์ดโลหะสลับสีสด 3 สี (Emerald / Obsidian / Champagne), ปุ่มลอง Flow คลิกเดียว, สลิปรอยปรุพร้อมลายน้ำ, WebAssembly และ Live Bloc Inspector ติดเลขขั้น 01–04 (ปิดแอนิเมชันเองเมื่อเปิด Reduce Motion)',
        'ตั้งค่า GitHub Actions CI/CD ตรวจโค้ด รันเทส และ Deploy เว็บ Flutter Web ขึ้น GitHub Pages อัตโนมัติ',
      ],
    },
    techStack: ['Flutter', 'Hydrated Bloc', 'GoRouter', 'GetIt', 'qr_flutter', 'bloc_test & mocktail'],
    uiHighlights: [
      {
        title: {
          en: 'QR Pay (Mock Scanner) & My QR Generator',
          th: 'หน้าจ่ายผ่าน QR จำลอง และสร้าง My QR รับเงินจริง',
        },
        badge: 'Screen 01',
        galleryIndex: 0,
        summary: {
          en: 'Dual-tab QR experience letting reviewers test full merchant QR checkout without a physical camera, plus generate live QR payloads with custom amounts.',
          th: 'แบ่ง 2 แท็บให้กดทดสอบจ่าย QR ร้านค้าจำลองได้ทันทีบนคอม และสร้างคิวอาร์โค้ดจริงด้วย qr_flutter พร้อมระบุจำนวนเงินได้',
        },
        implementation: {
          en: 'qr_flutter QrImageView + WalletBloc WalletQrPaymentRequested event + GoRouter redirect to /slip/:id.',
          th: 'ใช้ qr_flutter QrImageView + ยิง Event เข้า WalletBloc และนำทางไปหน้าสลิป /slip/:id ผ่าน GoRouter',
        },
      },
      {
        title: {
          en: 'Wallet Balance Card, Transfers, Bills & Digital Slip',
          th: 'การ์ดยอดเงิน โอนเงิน จ่ายบิล และสลิปดิจิทัล',
        },
        badge: 'Screen 02',
        galleryIndex: 1,
        summary: {
          en: 'Hide/show balance, automatic reward points accrual, pre-payment bill confirmation bottom sheet, and copyable digital receipts.',
          th: 'ซ่อน/แสดงยอดเงิน คำนวณแต้มสะสมอัตโนมัติ มี Bottom Sheet ยืนยันก่อนจ่ายบิล และคัดลอกข้อมูลสลิปดิจิทัลได้',
        },
        implementation: {
          en: 'HydratedBloc toJson/fromJson persistence + Equatable immutable models + Desktop framed MobileShowcaseShell.',
          th: 'บันทึกสถานะด้วย HydratedBloc toJson/fromJson + โมเดล Immutable Equatable + กรอบมือถือบน Desktop Web',
        },
      },
    ],
    architectureLayers: [
      {
        layer: { en: '1. Presentation & Shell', th: '1. หน้าจอ UI และ Desktop Shell' },
        items: ['7 E-Wallet Pages', 'MobileShowcaseShell (Responsive Web)', 'qr_flutter & Digital Slips'],
      },
      {
        layer: { en: '2. State & Routing', th: '2. จัดการ State & เส้นทาง' },
        items: ['WalletBloc (HydratedBloc)', 'Sealed Events & Equatable State', 'GoRouter (/slip/:id)'],
      },
      {
        layer: { en: '3. DI & Mock Repository', th: '3. DI และ Mock Repository' },
        items: ['GetIt Service Locator', 'WalletRepository Interface', 'MockWalletRepository (Validation & Latency)'],
      },
      {
        layer: { en: '4. Testing & CI/CD', th: '4. การทดสอบและ CI/CD' },
        items: ['17 Unit / Bloc / Widget Tests', 'bloc_test + mocktail', 'GitHub Actions → GitHub Pages'],
      },
    ],
    folderTree: `lib/
├── core/
│   ├── di/injection.dart         # GetIt locator with test overrides
│   ├── motion/motion.dart        # Page transitions, stagger, reduced motion
│   ├── router/app_router.dart    # GoRouter + MobileShowcaseShell
│   ├── theme/app_theme.dart      # Dark fintech design system
│   └── utils/currency_formatter.dart
├── data/
│   ├── models/                   # WalletAccount, Transaction, MerchantBill
│   └── repositories/             # WalletRepository + MockWalletRepository
└── features/wallet/
    ├── bloc/                     # HydratedBloc, sealed events & state
    └── presentation/
        ├── inspector/            # BlocObserver → Live Bloc Inspector
        ├── pages/                # Home, TopUp, Transfer, QR, Bills, History, Slip
        └── widgets/              # BalanceCard, TransactionTile, ShowcaseShell, effects`,
    liveDemoUrl: 'https://xzasakue12.github.io/mobile-demo-flow/',
    githubUrl: 'https://github.com/xzasakue12/mobile-demo-flow',
  },
  {
    id: 'pawpaths',
    title: 'PawPaths',
    subtitle: {
      en: 'GPS Pet-Tracking & Geofencing Research App',
      th: 'โปรเจควิจัยแอปติดตามสัตว์เลี้ยงด้วย GPS และ Geofencing',
    },
    category: 'research',
    categoryLabel: { en: 'Research · Open Source', th: 'งานวิจัย · Open Source' },
    status: { en: 'Research · Live Web Demo', th: 'งานวิจัย · ลองเล่นบนเว็บได้' },
    statusVariant: 'live',
    period: { en: '2022 — 2025 · Rebuilt 2026', th: '2022 — 2025 · ทำใหม่ 2026' },
    role: { en: 'Solo Researcher & Developer', th: 'ผู้วิจัยและพัฒนาเดี่ยว' },
    platforms: ['Web Demo', 'Android'],
    coverImage: './images/projects/pawpaths-demo/cover.jpg',
    gallery: [
      {
        src: './images/projects/pawpaths-demo/cover.jpg',
        caption: {
          en: 'Simulated escape: the pet leaves a 200 m safe zone, one exit alert fires and the Live Geofence Monitor logs it',
          th: 'จำลองแมวหนีออกนอกเขต 200 ม.: แจ้งเตือนขึ้นครั้งเดียว และ Live Geofence Monitor บันทึกเหตุการณ์',
        },
      },
      {
        src: './images/projects/pawpaths-demo/zone.jpg',
        caption: {
          en: 'Safe-zone sheet: 50–1,000 m radius slider with quick presets, the range taken from the original research',
          th: 'ตั้งพื้นที่ปลอดภัย: สไลเดอร์รัศมี 50–1,000 ม. พร้อมปุ่มลัด ใช้ช่วงเดียวกับงานวิจัยต้นฉบับ',
        },
      },
      {
        src: './images/projects/pawpaths-demo/pets.jpg',
        caption: {
          en: 'Pet profiles: add, edit and choose which pet to track; everything persists after a page reload',
          th: 'โปรไฟล์สัตว์เลี้ยง: เพิ่ม แก้ไข และเลือกตัวที่จะติดตาม ข้อมูลยังอยู่แม้รีเฟรชหน้าเว็บ',
        },
      },
    ],
    shortDescription: {
      en: 'B.Sc. research app (Android, Google Maps, Firebase) tested with 5 cat owners at 14.5–21.6 m accuracy, rebuilt in Flutter as a field-research telemetry studio: 1-click escape simulation, inner hysteresis ring on the map, clickable ×1/×4/×10 monitor, and 61 automated tests.',
      th: 'งานวิจัย ป.ตรี (Android, Google Maps, Firebase) ทดสอบกับเจ้าของแมว 5 ราย แม่นยำ 14.5–21.6 ม. นำมาทำใหม่ด้วย Flutter ในรูปแบบ Field-Research Telemetry Studio: ปุ่มจำลองหลุดเขตคลิกเดียว วงกันสั่น Hysteresis บนแผนที่ สลับสปีด ×1/×4/×10 และ Automated Tests 61 เคส',
    },
    overview: {
      en: 'Undergraduate Computer Science & AI research project that helps cat owners follow their pet in real time and get an alert the moment it leaves a safe zone. The original Android app used Google Maps and Firebase. To make the work easy to try and review, the core was rebuilt in Flutter: a simulated GPS source replaces the phone, so the full tracking and geofence flow runs in any browser.',
      th: 'โครงงานวิจัยระดับปริญญาตรี สาขาวิทยาการคอมพิวเตอร์และปัญญาประดิษฐ์ ช่วยให้เจ้าของแมวติดตามตำแหน่งสัตว์เลี้ยงแบบ Real-time และได้รับแจ้งเตือนทันทีเมื่อออกนอกพื้นที่ปลอดภัย ตัวต้นฉบับเป็นแอป Android ที่ใช้ Google Maps และ Firebase ส่วนเวอร์ชันใหม่ทำด้วย Flutter โดยใช้ GPS จำลองแทนมือถือจริง จึงลองการติดตามและ Geofence ได้ครบบนเบราว์เซอร์',
    },
    highlights: {
      en: [
        'Original research: Android app with real-time Google Maps tracking, Firebase Authentication and Cloud Firestore, field-tested with 5 cat owners at 14.5–21.6 m accuracy.',
        'Live Flutter rebuild: start tracking, simulate an escape, and watch one exit alert fire, with no sign-in or API key.',
        'Geofence logic uses Haversine distance plus a hysteresis band, so GPS jitter at the edge does not spam alerts.',
        'Desktop telemetry studio with 1-click Field-Test Scenarios, a status-synced radar halo, inner map hysteresis ring, clickable ×1 / ×4 / ×10 speed control, glowing-tip sparkline of the last 90 fixes, and live TrackingBloc event log.',
        'Zone, pets and walk history persist across reloads with HydratedBloc; 61 unit, bloc and widget tests run in GitHub Actions before each Pages deploy.',
      ],
      th: [
        'งานวิจัยต้นฉบับ: แอป Android ติดตามตำแหน่งแบบ Real-time บน Google Maps ใช้ Firebase Authentication และ Cloud Firestore ทดสอบภาคสนามกับเจ้าของแมว 5 ราย แม่นยำ 14.5–21.6 ม.',
        'เวอร์ชัน Flutter ลองเล่นได้ทันที: กดเริ่มติดตาม จำลองแมวหนีออกนอกเขต แล้วดูแจ้งเตือนขึ้นครั้งเดียว ไม่ต้องล็อกอินหรือใช้ API key',
        'คำนวณระยะด้วย Haversine และมีช่วงกันสั่น (Hysteresis) เพื่อไม่ให้ GPS ที่แกว่งตรงขอบเขตทำให้แจ้งเตือนซ้ำ',
        'บนจอคอมมี Telemetry Studio พร้อมปุ่มทดลองภาคสนามคลิกเดียว วงเรดาร์เปลี่ยนสีตามสถานะ วงกันสั่น Hysteresis บนแผนที่ ปุ่มสลับสปีด ×1 / ×4 / ×10 กราฟ 90 พิกัดล่าสุด และบันทึก Event สดของ TrackingBloc',
        'จำพื้นที่ปลอดภัย สัตว์เลี้ยง และประวัติการเดินข้ามการรีเฟรชด้วย HydratedBloc มี Unit/Bloc/Widget Test 61 เคส รันใน GitHub Actions ก่อน Deploy ขึ้น Pages',
      ],
    },
    techStack: ['Flutter', 'flutter_map + OSM', 'Hydrated Bloc', 'GoRouter', 'GetIt', 'bloc_test', 'Android · Google Maps · Firebase (original)'],
    uiHighlights: [
      {
        title: {
          en: 'Live Map, Safe Zone & Exit Alert',
          th: 'แผนที่ Real-time วงพื้นที่ปลอดภัย และแจ้งเตือนออกนอกเขต',
        },
        badge: 'Screen 01',
        galleryIndex: 0,
        summary: {
          en: 'The pet marker draws its trail on an OpenStreetMap map, the zone circle turns red on exit, and a banner shows distance and time since the pet left.',
          th: 'หมุดสัตว์เลี้ยงลากเส้นทางบนแผนที่ OpenStreetMap วงเขตเปลี่ยนเป็นสีแดงเมื่อออกนอกเขต และมีแถบแจ้งเตือนบอกระยะและเวลาที่ออกไป',
        },
        implementation: {
          en: 'flutter_map + simulated LocationSource stream → TrackingBloc (Haversine + hysteresis) → one GeofenceExited event per exit.',
          th: 'flutter_map + LocationSource จำลองส่งพิกัด → TrackingBloc (Haversine + Hysteresis) → ส่ง GeofenceExited ครั้งเดียวต่อการออกนอกเขต',
        },
      },
      {
        title: {
          en: 'Safe-Zone Settings & Pet Profiles',
          th: 'ตั้งค่าพื้นที่ปลอดภัย และโปรไฟล์สัตว์เลี้ยง',
        },
        badge: 'Screen 02',
        galleryIndex: 1,
        summary: {
          en: 'Drag the 50–1,000 m radius and the circle resizes live; manage pets and review past walks on the Activity page.',
          th: 'ลากรัศมี 50–1,000 ม. แล้ววงกลมปรับตามทันที จัดการสัตว์เลี้ยง และดูประวัติการเดินย้อนหลังในหน้า Activity',
        },
        implementation: {
          en: 'HydratedBloc / HydratedCubit JSON persistence + GoRouter tabs + responsive ShowcaseShell for desktop and mobile.',
          th: 'บันทึกสถานะด้วย HydratedBloc / HydratedCubit + แท็บด้วย GoRouter + ShowcaseShell ที่ปรับตามจอคอมและมือถือ',
        },
      },
    ],
    architectureLayers: [
      {
        layer: { en: '1. Presentation & Shell', th: '1. หน้าจอ UI และ Desktop Shell' },
        items: ['Track · Pets · Activity Pages', 'flutter_map + OSM Dark Tiles', 'Live Geofence Monitor (Desktop)'],
      },
      {
        layer: { en: '2. State & Geofence', th: '2. จัดการ State & Geofence' },
        items: ['TrackingBloc (HydratedBloc)', 'Haversine + Hysteresis Zone Check', 'PetsCubit & Walk History'],
      },
      {
        layer: { en: '3. Location & DI', th: '3. พิกัด และ DI' },
        items: ['LocationSource Interface', 'Simulated GPS Walk & Escape', 'GetIt Service Locator'],
      },
      {
        layer: { en: '4. Testing & CI/CD', th: '4. การทดสอบและ CI/CD' },
        items: ['61 Unit / Bloc / Widget Tests', 'bloc_test + mocktail', 'GitHub Actions → GitHub Pages (Wasm)'],
      },
    ],
    folderTree: `lib/
├── core/
│   ├── di/injection.dart          # GetIt, swappable LocationSource
│   ├── router/app_router.dart     # GoRouter tabs
│   ├── shell/showcase_shell.dart  # Desktop frame + Live Geofence Monitor
│   └── theme/app_theme.dart
└── features/
    ├── tracking/
    │   ├── domain/                # Haversine, zone hysteresis, models
    │   ├── data/                  # LocationSource + simulated GPS
    │   ├── bloc/                  # TrackingBloc (HydratedBloc)
    │   └── presentation/          # Map page, zone & settings sheets
    ├── pets/                      # PetsCubit, list, add/edit form
    └── activity/                  # Walk history`,
    liveDemoUrl: 'https://xzasakue12.github.io/pawpaths-demo/',
    githubUrl: 'https://github.com/xzasakue12/pawpaths-demo',
  },
];
