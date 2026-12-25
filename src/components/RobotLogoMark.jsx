import React from 'react';

export const ROBOT_LOGO_SVG_STRING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="62 12 136 196" width="272" height="392" fill="none">
  <defs>
    <linearGradient id="wmBody" x1="80" y1="55" x2="180" y2="188" gradientUnits="userSpaceOnUse">
      <stop stop-color="#FFFFFF" />
      <stop offset="1" stop-color="#DBEAFE" />
    </linearGradient>
    <linearGradient id="wmBlue" x1="70" y1="20" x2="190" y2="200" gradientUnits="userSpaceOnUse">
      <stop stop-color="#60A5FA" />
      <stop offset="1" stop-color="#2563EB" />
    </linearGradient>
    <linearGradient id="wmVisor" x1="92" y1="64" x2="168" y2="106" gradientUnits="userSpaceOnUse">
      <stop stop-color="#0F172A" />
      <stop offset="1" stop-color="#1E3A8A" />
    </linearGradient>
  </defs>
  <rect x="104" y="178" width="16" height="22" rx="8" fill="url(#wmBlue)" />
  <rect x="140" y="178" width="16" height="22" rx="8" fill="url(#wmBlue)" />
  <rect x="75" y="132" width="18" height="38" rx="9" transform="rotate(14 75 132)" fill="url(#wmBody)" stroke="#3B82F6" stroke-width="2.6" />
  <rect x="167" y="136" width="18" height="38" rx="9" transform="rotate(-14 167 136)" fill="url(#wmBody)" stroke="#3B82F6" stroke-width="2.6" />
  <rect x="92" y="124" width="76" height="58" rx="22" fill="url(#wmBody)" stroke="#3B82F6" stroke-width="2.8" />
  <circle cx="130" cy="153" r="16" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2.2" />
  <text x="130" y="158" text-anchor="middle" fill="#2563EB" font-size="13" font-weight="800" font-family="Arial, sans-serif">AI</text>
  <line x1="130" y1="48" x2="130" y2="30" stroke="#3B82F6" stroke-width="4" stroke-linecap="round" />
  <circle cx="130" cy="25" r="7" fill="url(#wmBlue)" />
  <circle cx="128" cy="23" r="2" fill="#BAE6FD" />
  <rect x="73" y="76" width="12" height="30" rx="6" fill="url(#wmBlue)" />
  <rect x="175" y="76" width="12" height="30" rx="6" fill="url(#wmBlue)" />
  <rect x="82" y="48" width="96" height="72" rx="30" fill="url(#wmBody)" stroke="#3B82F6" stroke-width="2.8" />
  <rect x="93" y="64" width="74" height="40" rx="16" fill="url(#wmVisor)" stroke="#60A5FA" stroke-width="1.8" />
  <rect x="108" y="77" width="11" height="14" rx="5.5" fill="#38BDF8" />
  <circle cx="111" cy="81" r="2.2" fill="#E0F2FE" />
  <rect x="141" y="77" width="11" height="14" rx="5.5" fill="#38BDF8" />
  <circle cx="144" cy="81" r="2.2" fill="#E0F2FE" />
  <path d="M123 94 C126 97.5 134 97.5 137 94" stroke="#60A5FA" stroke-width="2.2" stroke-linecap="round" />
</svg>`;

export const RobotLogoMark = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="62 12 136 196"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="104" y="178" width="16" height="22" rx="8" fill="#2563EB" />
    <rect x="140" y="178" width="16" height="22" rx="8" fill="#2563EB" />
    <rect
      x="75"
      y="132"
      width="18"
      height="38"
      rx="9"
      transform="rotate(14 75 132)"
      fill="#EFF6FF"
      stroke="#2563EB"
      strokeWidth="3"
    />
    <rect
      x="167"
      y="136"
      width="18"
      height="38"
      rx="9"
      transform="rotate(-14 167 136)"
      fill="#EFF6FF"
      stroke="#2563EB"
      strokeWidth="3"
    />
    <rect x="92" y="124" width="76" height="58" rx="22" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
    <circle cx="130" cy="153" r="16" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2.4" />
    <text
      x="130"
      y="158"
      textAnchor="middle"
      fill="#2563EB"
      fontSize="13"
      fontWeight="800"
      fontFamily="Plus Jakarta Sans, Arial, sans-serif"
    >
      AI
    </text>
    <line x1="130" y1="48" x2="130" y2="30" stroke="#2563EB" strokeWidth="4.2" strokeLinecap="round" />
    <circle cx="130" cy="25" r="7" fill="#3B82F6" />
    <rect x="73" y="76" width="12" height="30" rx="6" fill="#3B82F6" />
    <rect x="175" y="76" width="12" height="30" rx="6" fill="#3B82F6" />
    <rect x="82" y="48" width="96" height="72" rx="30" fill="#FFFFFF" stroke="#2563EB" strokeWidth="3" />
    <rect x="93" y="64" width="74" height="40" rx="16" fill="#0F172A" stroke="#60A5FA" strokeWidth="2" />
    <rect x="108" y="77" width="11" height="14" rx="5.5" fill="#38BDF8" />
    <circle cx="111" cy="81" r="2.2" fill="#E0F2FE" />
    <rect x="141" y="77" width="11" height="14" rx="5.5" fill="#38BDF8" />
    <circle cx="144" cy="81" r="2.2" fill="#E0F2FE" />
    <path d="M123 94 C126 97.5 134 97.5 137 94" stroke="#60A5FA" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);
