"use client";

interface AnimatedLogoProps {
  size?: number;
  className?: string;
}

export default function AnimatedLogo({ size = 40, className = "" }: AnimatedLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="logo-grad-animated" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6">
            <animate
              attributeName="stop-color"
              values="#3b82f6;#00f6ff;#3b82f6"
              dur="4s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="100%" stopColor="#00f6ff">
            <animate
              attributeName="stop-color"
              values="#00f6ff;#3b82f6;#00f6ff"
              dur="4s"
              repeatCount="indefinite"
            />
          </stop>
        </linearGradient>

        <filter id="logo-glow-animated" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Stylized 'T' (shoulders & base) */}
      <path
        d="M25 45C25 45 35 40 50 40C65 40 75 45 75 45V50C75 50 62 48 53 48V82H47V48C38 48 25 50 25 50V45Z"
        fill="url(#logo-grad-animated)"
        filter="url(#logo-glow-animated)"
      />

      {/* AI Human Head */}
      <path
        d="M50 12C41.7 12 35 18.7 35 27C35 33 39 37 43 39.5L46 42H54L57 39.5C61 37 65 33 65 27C65 18.7 58.3 12 50 12Z"
        stroke="url(#logo-grad-animated)"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Neural brain core */}
      <circle cx="50" cy="24" r="7" fill="url(#logo-grad-animated)" opacity="0.85">
        <animate attributeName="opacity" values="0.85;0.4;0.85" dur="2.5s" repeatCount="indefinite" />
      </circle>

      {/* Rotating dashed ring */}
      <circle
        cx="50"
        cy="24"
        r="11"
        stroke="#00f6ff"
        strokeWidth="1"
        strokeDasharray="2 2"
        fill="none"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 50 24"
          to="360 50 24"
          dur="8s"
          repeatCount="indefinite"
        />
      </circle>

      {/* Neural nodes — pulsing */}
      <circle cx="46" cy="20" r="1.5" fill="#ffffff">
        <animate attributeName="r" values="1.5;2.2;1.5" dur="1.8s" repeatCount="indefinite" />
      </circle>
      <circle cx="54" cy="20" r="1.5" fill="#ffffff">
        <animate attributeName="r" values="1.5;2.2;1.5" dur="1.8s" begin="0.3s" repeatCount="indefinite" />
      </circle>
      <circle cx="45" cy="26" r="1.5" fill="#ffffff">
        <animate attributeName="r" values="1.5;2.2;1.5" dur="1.8s" begin="0.6s" repeatCount="indefinite" />
      </circle>
      <circle cx="55" cy="26" r="1.5" fill="#ffffff">
        <animate attributeName="r" values="1.5;2.2;1.5" dur="1.8s" begin="0.9s" repeatCount="indefinite" />
      </circle>
      <circle cx="50" cy="30" r="1.5" fill="#ffffff">
        <animate attributeName="r" values="1.5;2.2;1.5" dur="1.8s" begin="1.2s" repeatCount="indefinite" />
      </circle>

      {/* Connecting lines */}
      <line x1="46" y1="20" x2="54" y2="20" stroke="#ffffff" strokeWidth="0.5" opacity="0.6" />
      <line x1="46" y1="20" x2="45" y2="26" stroke="#ffffff" strokeWidth="0.5" opacity="0.6" />
      <line x1="54" y1="20" x2="55" y2="26" stroke="#ffffff" strokeWidth="0.5" opacity="0.6" />
      <line x1="45" y1="26" x2="50" y2="30" stroke="#ffffff" strokeWidth="0.5" opacity="0.6" />
      <line x1="55" y1="26" x2="50" y2="30" stroke="#ffffff" strokeWidth="0.5" opacity="0.6" />
      <line x1="50" y1="36" x2="50" y2="40" stroke="#00f6ff" strokeWidth="2" />
    </svg>
  );
}
