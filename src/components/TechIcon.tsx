interface TechIconProps {
  icon: string;
  color: string;
}

export function TechIcon({ icon, color }: TechIconProps) {
  const props = {
    width: 20,
    height: 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    'aria-hidden': true as const,
  };

  switch (icon) {
    case 'flutter':
      return (
        <svg {...props}>
          <path d="M14.3 2L4.5 11.8l3 3L20.3 2h-6z" fill="#42A5F5" />
          <path d="M14.3 11.2L9 16.5l3 3 8.3-8.3h-6z" fill="#42A5F5" />
          <path d="M12 19.5l2.3 2.5h6l-5.3-5.5L12 19.5z" fill="#0D47A1" />
          <path d="M9 16.5l3 3 3-3-3-3-3 3z" fill="#29B6F6" />
        </svg>
      );
    case 'dart':
      return (
        <svg {...props}>
          <path d="M5.5 6.5L15 3l6 6v9.5l-3.5 2.5H9L3 15V9l2.5-2.5z" fill="#0175C2" />
          <path d="M5.5 6.5L15 3l3.5 3.5V16H9L5.5 12.5v-6z" fill="#13B9FD" />
          <path d="M9 16h9.5l2.5 2.5L17.5 21H9l-3.5-3.5L9 16z" fill="#004C8C" />
        </svg>
      );
    case 'bloc':
      return (
        <svg {...props}>
          <path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1l8-4.6z" stroke={color} strokeWidth="2" fill="rgba(129,140,248,0.16)" />
          <path d="M12 12l8-4.9M12 12v9.5M12 12L4 7.1" stroke={color} strokeWidth="1.8" />
        </svg>
      );
    case 'firebase':
      return (
        <svg {...props}>
          <path d="M5.5 18.2L8 4.5c.1-.6.9-.8 1.2-.2l2.6 5 2.3-4.3c.3-.5 1.1-.4 1.2.2L18.5 18.2 12 21.8l-6.5-3.6z" fill="#FFA000" />
          <path d="M5.5 18.2l6.5-10.2 6.5 10.2L12 21.8l-6.5-3.6z" fill="#FFCA28" />
        </svg>
      );
    case 'android':
      return (
        <svg {...props}>
          <path d="M7.5 9.5a4.5 4.5 0 0 1 9 0v1.2h-9V9.5z" fill="#3DDC84" />
          <path d="M8.5 5.2L7 3.2M15.5 5.2L17 3.2" stroke="#3DDC84" strokeWidth="1.7" strokeLinecap="round" />
          <rect x="6.5" y="11.5" width="11" height="7.5" rx="2" fill="#3DDC84" />
          <circle cx="10" cy="8.6" r="0.8" fill="#121212" />
          <circle cx="14" cy="8.6" r="0.8" fill="#121212" />
        </svg>
      );
    case 'apple':
      return (
        <svg {...props}>
          <path
            d="M15.2 3.2c.2 1.3-.7 2.6-1.9 3.1-.3.1-.7.2-1 .2-.1-1.3.7-2.6 1.8-3.1.4-.2.8-.2 1.1-.2zm2.8 11.4c-.4 1-1 2.2-1.8 3.2-.7.9-1.4 1.7-2.4 1.7-.9 0-1.3-.5-2.3-.5-1.1 0-1.5.5-2.4.5-1 0-1.8-.9-2.5-1.9-1.4-2-2.2-5.1-1.1-7.4.6-1.2 1.7-2 3-2 1 0 1.8.6 2.4.6.6 0 1.6-.7 2.8-.6.5 0 1.9.2 2.8 1.5-.1.1-1.6 1-1.6 2.9 0 2.3 1.9 3.1 2.1 3.2z"
            fill="#E5E7EB"
          />
        </svg>
      );
    case 'maps':
      return (
        <svg {...props}>
          <path d="M12 2.5c-3.9 0-7 3.1-7 7 0 5.1 7 12 7 12s7-6.9 7-12c0-3.9-3.1-7-7-7z" fill="#34A853" />
          <path d="M12 2.5a7 7 0 0 1 7 7c0 1.8-.8 3.7-2 5.5L12 9.5V2.5z" fill="#4285F4" />
          <circle cx="12" cy="9.5" r="2.7" fill="#FFFFFF" />
        </svg>
      );
    case 'python':
      return (
        <svg {...props}>
          <path d="M12 3c-3.2 0-3 1.4-3 1.4V7h3.2v.8H7.4S5 7.5 5 11.1s2.1 3.4 2.1 3.4H8.6v-1.7s-.1-2.1 2.1-2.1h3.5s2 0 2-1.9V5.2S16.5 3 12 3zm-1.6 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" fill="#3776AB" />
          <path d="M12 21c3.2 0 3-1.4 3-1.4V17h-3.2v-.8h4.8s2.4.3 2.4-3.3-2.1-3.4-2.1-3.4h-1.5v1.7s.1 2.1-2.1 2.1H9.8s-2 0-2 1.9v3.6S7.5 21 12 21zm1.6-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" fill="#FFD43B" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path d="M13 5.5L7.8 13h4.1L11 18.5 16.2 11h-4.1L13 5.5z" fill="#FFFFFF" />
        </svg>
      );
    case 'typescript':
      return (
        <svg {...props}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
          <text x="12" y="16.2" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="10.5" fill="#FFFFFF">TS</text>
        </svg>
      );
    case 'nodejs':
      return (
        <svg {...props}>
          <path d="M12 2.5l8.2 4.7v9.6L12 21.5l-8.2-4.7V7.2L12 2.5z" fill="#539E43" />
          <text x="12" y="15.3" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="8.5" fill="#FFFFFF">JS</text>
        </svg>
      );
    case 'nestjs':
      return (
        <svg {...props}>
          <path d="M12 3c4.8 0 8.5 3.6 8.5 8.4 0 4.5-3.4 8.6-8.5 9.6-4.4-.9-7.8-4.1-8.4-8.3-.4-2.7.5-5.6 2.5-7.4 1.3-1.2 3.1-2.3 5.9-2.3z" fill="#E0234E" />
          <path d="M8.5 12.2c1-2.2 3.6-3.2 5.9-2.2 1.6.7 2.5 2.4 2.1 4.1-.4 1.7-2 2.8-3.8 2.6-1.4-.1-2.5-1.2-2.6-2.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'react':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'prisma':
      return (
        <svg {...props}>
          <path d="M11.6 3L4.5 15.8l3.7 5.2L19.5 17 11.6 3z" stroke="#38BDF8" strokeWidth="1.9" strokeLinejoin="round" fill="rgba(56,189,248,0.16)" />
          <path d="M11.6 3L8.2 21" stroke="#38BDF8" strokeWidth="1.6" />
        </svg>
      );
    case 'docker':
      return (
        <svg {...props}>
          <rect x="5" y="10" width="3" height="2.6" rx="0.5" fill="#2496ED" />
          <rect x="8.6" y="10" width="3" height="2.6" rx="0.5" fill="#2496ED" />
          <rect x="12.2" y="10" width="3" height="2.6" rx="0.5" fill="#2496ED" />
          <rect x="8.6" y="6.8" width="3" height="2.6" rx="0.5" fill="#2496ED" />
          <rect x="12.2" y="6.8" width="3" height="2.6" rx="0.5" fill="#2496ED" />
          <path d="M3 13.5h15.2c1.2-.2 2.2-.8 2.8-1.8-.8-.5-2-.6-2.9-.3-.2-1-.9-1.8-1.6-2.3-.5.9-.6 2.1-.1 3H3c-.1 3.7 2.5 7 7.6 7 5.5 0 9.4-2.8 10.6-7.2" fill="#2496ED" />
        </svg>
      );
    case 'git':
      return (
        <svg {...props}>
          <path d="M21 11.3L12.7 3a1 1 0 0 0-1.4 0L9.5 4.8l2.1 2.1a1.4 1.4 0 0 1 1.7 1.7l2 2a1.4 1.4 0 1 1-.8.8l-1.9-1.9v5a1.4 1.4 0 1 1-1.2 0V9.4a1.4 1.4 0 0 1-.8-1.8L8.6 5.6 3 11.3a1 1 0 0 0 0 1.4l8.3 8.3a1 1 0 0 0 1.4 0l8.3-8.3a1 1 0 0 0 0-1.4z" fill="#F05032" />
        </svg>
      );
    case 'github':
      return (
        <svg {...props}>
          <path
            d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.7.6-3.3-1.2-3.3-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.6-.1-.2-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.4.1 2.6.6.7 1 1.5 1 2.6 0 3.8-2.3 4.6-4.5 4.9.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z"
            fill="#F3F4F6"
          />
        </svg>
      );
    case 'gitlab':
      return (
        <svg {...props}>
          <path d="M12 20.5L15.4 10H8.6L12 20.5z" fill="#E24329" />
          <path d="M12 20.5L8.6 10H3.8L12 20.5z" fill="#FC6D26" />
          <path d="M3.8 10L2.6 13.7c-.1.4 0 .8.4 1.1L12 20.5 3.8 10z" fill="#FCA326" />
          <path d="M3.8 10h4.8L6.5 3.7c-.2-.5-.9-.5-1.1 0L3.8 10z" fill="#E24329" />
          <path d="M12 20.5L15.4 10h4.8L12 20.5z" fill="#FC6D26" />
          <path d="M20.2 10l1.2 3.7c.1.4 0 .8-.4 1.1L12 20.5 20.2 10z" fill="#FCA326" />
          <path d="M20.2 10h-4.8l2.1-6.3c.2-.5.9-.5 1.1 0L20.2 10z" fill="#E24329" />
        </svg>
      );
    case 'go':
      return (
        <svg {...props}>
          <rect x="2" y="5" width="20" height="14" rx="5" fill="#00ADD8" />
          <text x="12" y="15.3" textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="10" fill="#FFFFFF">GO</text>
        </svg>
      );
    case 'postman':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path d="M8.2 15.8l6.9-6.9M11.2 8.2l4.6.7-.7 4.6" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'vscode':
      return (
        <svg {...props}>
          <path d="M16.8 3.2L21 5.3v13.4l-4.2 2.1L8 12.8l-3.4 2.7L3 14.3V9.7l1.6-1.2L8 11.2l8.8-8z" fill="#007ACC" />
          <path d="M16.8 3.2v17.6L21 18.7V5.3l-4.2-2.1z" fill="#23A9F2" />
        </svg>
      );
    case 'database':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke={color} strokeWidth="1.8" fill="rgba(56,189,248,0.14)" />
          <path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" stroke={color} strokeWidth="1.8" />
          <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" stroke={color} strokeWidth="1.6" />
        </svg>
      );
    case 'store':
      return (
        <svg {...props}>
          <path d="M4.5 3.2L14 12 4.5 20.8c-.4-.3-.5-.8-.5-1.4V4.6c0-.6.1-1.1.5-1.4z" fill="#34A853" />
          <path d="M14 12l3.1-3.1 2.9 1.7c.9.5.9 2.3 0 2.8l-2.9 1.7L14 12z" fill="#FBBC04" />
          <path d="M4.5 3.2l12.6 5.7L14 12 4.5 3.2z" fill="#4285F4" />
          <path d="M4.5 20.8L14 12l3.1 3.1-12.6 5.7z" fill="#EA4335" />
        </svg>
      );
    case 'rtc':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.5" fill={color} />
          <path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4.8 4.8a10 10 0 0 0 0 14.4M19.2 4.8a10 10 0 0 1 0 14.4" stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'qr':
      return (
        <svg {...props}>
          <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.2" stroke={color} strokeWidth="1.8" />
          <rect x="14" y="3.5" width="6.5" height="6.5" rx="1.2" stroke={color} strokeWidth="1.8" />
          <rect x="3.5" y="14" width="6.5" height="6.5" rx="1.2" stroke={color} strokeWidth="1.8" />
          <rect x="14" y="14" width="2.5" height="2.5" fill={color} />
          <rect x="18" y="14" width="2.5" height="2.5" fill={color} />
          <rect x="14" y="18" width="6.5" height="2.5" fill={color} />
        </svg>
      );
    case 'shield':
      return (
        <svg {...props}>
          <path d="M12 2.8l7.5 3.2v5.4c0 4.6-3.2 8.4-7.5 9.8-4.3-1.4-7.5-5.2-7.5-9.8V6L12 2.8z" stroke={color} strokeWidth="1.8" fill="rgba(147,197,253,0.14)" />
          <path d="M9 12.2l2 2 4.2-4.2" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'route':
      return (
        <svg {...props}>
          <circle cx="6.5" cy="18" r="2.5" stroke={color} strokeWidth="1.8" />
          <circle cx="17.5" cy="6" r="2.5" stroke={color} strokeWidth="1.8" />
          <path d="M9 18h4.5a3.5 3.5 0 0 0 0-7h-3a3.5 3.5 0 0 1 0-7H15" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'api':
      return (
        <svg {...props}>
          <path d="M8 7l-4.5 5L8 17M16 7l4.5 5-4.5 5M13.5 5l-3 14" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'test':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" fill="rgba(163,230,53,0.12)" />
          <path d="M8.5 12.3l2.3 2.3 4.8-5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2" />
        </svg>
      );
  }
}
