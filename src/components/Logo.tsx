interface LogoProps { size?: number; className?: string; }

export default function Logo({ size = 40, className = "" }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#00f6ff" />
        </linearGradient>
      </defs>
      <path d="M25 45C25 45 35 40 50 40C65 40 75 45 75 45V50C75 50 62 48 53 48V82H47V48C38 48 25 50 25 50V45Z" fill="url(#logo-grad)" />
      <path d="M50 12C41.7 12 35 18.7 35 27C35 33 39 37 43 39.5L46 42H54L57 39.5C61 37 65 33 65 27C65 18.7 58.3 12 50 12Z" stroke="url(#logo-grad)" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="50" cy="24" r="7" fill="url(#logo-grad)" opacity="0.8" />
      <circle cx="50" cy="24" r="11" stroke="#00f6ff" strokeWidth="1" strokeDasharray="2 2" />
      <circle cx="46" cy="20" r="1.5" fill="#ffffff" />
      <circle cx="54" cy="20" r="1.5" fill="#ffffff" />
      <circle cx="45" cy="26" r="1.5" fill="#ffffff" />
      <circle cx="55" cy="26" r="1.5" fill="#ffffff" />
      <circle cx="50" cy="30" r="1.5" fill="#ffffff" />
      <line x1="46" y1="20" x2="54" y2="20" stroke="#ffffff" strokeWidth="0.5" opacity="0.6" />
      <line x1="46" y1="20" x2="45" y2="26" stroke="#ffffff" strokeWidth="0.5" opacity="0.6" />
      <line x1="54" y1="20" x2="55" y2="26" stroke="#ffffff" strokeWidth="0.5" opacity="0.6" />
      <line x1="45" y1="26" x2="50" y2="30" stroke="#ffffff" strokeWidth="0.5" opacity="0.6" />
      <line x1="55" y1="26" x2="50" y2="30" stroke="#ffffff" strokeWidth="0.5" opacity="0.6" />
      <line x1="50" y1="36" x2="50" y2="40" stroke="#00f6ff" strokeWidth="2" />
    </svg>
  );
}
