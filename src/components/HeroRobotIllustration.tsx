import React from 'react';

export const HeroRobotIllustration: React.FC = () => {
  return (
    <div className="relative w-[240px] h-[220px] sm:w-[270px] sm:h-[240px] flex items-center justify-center select-none">
      {/* Soft radial glow */}
      <div className="absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16)_0%,rgba(99,102,241,0.06)_55%,transparent_75%)] pointer-events-none" />

      <svg
        viewBox="0 0 260 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 drop-shadow-[0_12px_20px_rgba(37,99,235,0.14)]"
      >
        <defs>
          <linearGradient id="botBody" x1="80" y1="60" x2="180" y2="190" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#DBEAFE" />
          </linearGradient>
          <linearGradient id="botBlue" x1="70" y1="40" x2="190" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60A5FA" />
            <stop offset="1" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="visorGrad" x1="90" y1="75" x2="170" y2="115" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0F172A" />
            <stop offset="1" stopColor="#1E3A8A" />
          </linearGradient>
        </defs>

        {/* Left Speech Bubble */}
        <g opacity="0.92">
          <rect x="20" y="96" width="52" height="36" rx="8" fill="#F8FAFC" stroke="#93C5FD" strokeWidth="1.5" />
          <path d="M58 132L66 138L64 130" fill="#F8FAFC" stroke="#93C5FD" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="30" y1="108" x2="62" y2="108" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="30" y1="115" x2="56" y2="115" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="30" y1="122" x2="48" y2="122" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Top-Right Speech Bubble */}
        <g opacity="0.92">
          <rect x="184" y="42" width="54" height="36" rx="8" fill="#F8FAFC" stroke="#93C5FD" strokeWidth="1.5" />
          <path d="M192 78L185 84L188 76" fill="#F8FAFC" stroke="#93C5FD" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="194" y1="54" x2="226" y2="54" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="194" y1="61" x2="220" y2="61" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="194" y1="68" x2="212" y2="68" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Ground Shadow */}
        <ellipse cx="130" cy="204" rx="46" ry="8" fill="#93C5FD" fillOpacity="0.28" />

        {/* Antenna */}
        <line x1="130" y1="48" x2="130" y2="30" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" />
        <circle cx="130" cy="25" r="7" fill="url(#botBlue)" />
        <circle cx="128" cy="23" r="2" fill="#BAE6FD" />

        {/* Robot Ears / Headphones */}
        <rect x="73" y="76" width="12" height="30" rx="6" fill="url(#botBlue)" />
        <rect x="175" y="76" width="12" height="30" rx="6" fill="url(#botBlue)" />

        {/* Robot Head */}
        <rect x="82" y="48" width="96" height="72" rx="30" fill="url(#botBody)" stroke="#3B82F6" strokeWidth="2.5" />

        {/* Visor */}
        <rect x="93" y="64" width="74" height="40" rx="16" fill="url(#visorGrad)" stroke="#60A5FA" strokeWidth="1.5" />

        {/* Glowing Eyes */}
        <rect x="108" y="77" width="11" height="14" rx="5.5" fill="#38BDF8" />
        <circle cx="111" cy="81" r="2.2" fill="#E0F2FE" />
        <rect x="141" y="77" width="11" height="14" rx="5.5" fill="#38BDF8" />
        <circle cx="144" cy="81" r="2.2" fill="#E0F2FE" />

        {/* Smile */}
        <path d="M123 94C126 97.5 134 97.5 137 94" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />

        {/* Left & Right Arms */}
        <rect x="75" y="132" width="18" height="38" rx="9" transform="rotate(14 75 132)" fill="url(#botBody)" stroke="#3B82F6" strokeWidth="2.2" />
        <rect x="167" y="136" width="18" height="38" rx="9" transform="rotate(-14 167 136)" fill="url(#botBody)" stroke="#3B82F6" strokeWidth="2.2" />

        {/* Torso */}
        <rect x="92" y="124" width="76" height="58" rx="22" fill="url(#botBody)" stroke="#3B82F6" strokeWidth="2.5" />

        {/* Chest AI Badge */}
        <circle cx="130" cy="153" r="16" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
        <text
          x="130"
          y="158"
          textAnchor="middle"
          fill="#2563EB"
          fontSize="13"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          AI
        </text>

        {/* Legs */}
        <rect x="104" y="178" width="16" height="22" rx="8" fill="url(#botBlue)" />
        <rect x="140" y="178" width="16" height="22" rx="8" fill="url(#botBlue)" />
      </svg>
    </div>
  );
};
