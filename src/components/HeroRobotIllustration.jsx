import React, { useEffect, useId, useRef, useState } from 'react';

export const HeroRobotIllustration = ({ variant = 'default' }) => {
  const isLoading = variant === 'loading';
  const [isExcited, setIsExcited] = useState(false);
  const timerRef = useRef(null);
  const uid = useId().replace(/:/g, '');
  const bodyGradId = `botBody-${uid}`;
  const blueGradId = `botBlue-${uid}`;
  const visorGradId = `visorGrad-${uid}`;

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCheer = () => {
    if (isLoading) return;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setIsExcited(false);
    // Retrigger keyframe cleanly on rapid repeated clicks
    requestAnimationFrame(() => {
      setIsExcited(true);
      timerRef.current = setTimeout(() => {
        setIsExcited(false);
      }, 760);
    });
  };

  const showHappyFace = isLoading || isExcited;

  const svgContent = (
    <>
      {/* Soft radial glow */}
      <div className="robot-glow absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.18)_0%,rgba(99,102,241,0.08)_55%,transparent_75%)] pointer-events-none" />

      <svg
        viewBox="0 0 260 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        overflow="visible"
        className="w-full h-full relative z-10 drop-shadow-[0_12px_20px_rgba(37,99,235,0.14)]"
      >
        <defs>
          <linearGradient id={bodyGradId} x1="80" y1="60" x2="180" y2="190" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#DBEAFE" />
          </linearGradient>
          <linearGradient id={blueGradId} x1="70" y1="40" x2="190" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60A5FA" />
            <stop offset="1" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id={visorGradId} x1="90" y1="75" x2="170" y2="115" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0F172A" />
            <stop offset="1" stopColor="#1E3A8A" />
          </linearGradient>
        </defs>

        {/* Left Speech Bubble (staggered gentle float) */}
        <g className="robot-bubble-left" opacity="0.92">
          <rect x="20" y="96" width="52" height="36" rx="8" fill="#F8FAFC" stroke="#93C5FD" strokeWidth="1.5" />
          <path d="M58 132L66 138L64 130" fill="#F8FAFC" stroke="#93C5FD" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="30" y1="108" x2="62" y2="108" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="30" y1="115" x2="56" y2="115" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="30" y1="122" x2="48" y2="122" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Top-Right Speech Bubble (opposite phase gentle float) */}
        <g className="robot-bubble-right" opacity="0.92">
          <rect x="184" y="42" width="54" height="36" rx="8" fill="#F8FAFC" stroke="#93C5FD" strokeWidth="1.5" />
          <path d="M192 78L185 84L188 76" fill="#F8FAFC" stroke="#93C5FD" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="194" y1="54" x2="226" y2="54" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="194" y1="61" x2="220" y2="61" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="194" y1="68" x2="212" y2="68" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Subtle click-reaction / loading sparkle accents */}
        <g className="robot-sparkle" opacity="0">
          <path
            d="M84 44 L86.5 37 L89 44 L96 46.5 L89 49 L86.5 56 L84 49 L77 46.5 Z"
            fill="#60A5FA"
          />
          <path
            d="M170 22 L171.8 17 L173.6 22 L178.6 23.8 L173.6 25.6 L171.8 30.6 L170 25.6 L165 23.8 Z"
            fill="#818CF8"
          />
        </g>

        {/* Ground Shadow synced with float */}
        <ellipse className="robot-shadow-pulse" cx="130" cy="204" rx="46" ry="8" fill="#93C5FD" />

        {/* Cheer hop wrapper composes with continuous idle float */}
        <g className="robot-cheer-wrap">
          <g className="robot-body-float">
            {/* Legs */}
            <rect x="104" y="178" width="16" height="22" rx="8" fill={`url(#${blueGradId})`} />
            <rect x="140" y="178" width="16" height="22" rx="8" fill={`url(#${blueGradId})`} />

            {/* Left Arm (gentle sway) */}
            <g className="robot-arm-left">
              <rect
                x="75"
                y="132"
                width="18"
                height="38"
                rx="9"
                transform="rotate(14 75 132)"
                fill={`url(#${bodyGradId})`}
                stroke="#3B82F6"
                strokeWidth="2.2"
              />
            </g>

            {/* Right Arm (friendly wave, faster on hover/click/loading) */}
            <g className="robot-arm-right">
              <rect
                x="167"
                y="136"
                width="18"
                height="38"
                rx="9"
                transform="rotate(-14 167 136)"
                fill={`url(#${bodyGradId})`}
                stroke="#3B82F6"
                strokeWidth="2.2"
              />
            </g>

            {/* Torso */}
            <rect x="92" y="124" width="76" height="58" rx="22" fill={`url(#${bodyGradId})`} stroke="#3B82F6" strokeWidth="2.5" />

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

            {/* Head + Antenna + Ears tilt gently on hover */}
            <g className="robot-head-tilt">
              {/* Antenna */}
              <line x1="130" y1="48" x2="130" y2="30" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" />
              <g className="robot-antenna-tip">
                <circle cx="130" cy="25" r="7" fill={`url(#${blueGradId})`} />
                <circle cx="128" cy="23" r="2" fill="#BAE6FD" />
              </g>

              {/* Robot Ears / Headphones */}
              <rect x="73" y="76" width="12" height="30" rx="6" fill={`url(#${blueGradId})`} />
              <rect x="175" y="76" width="12" height="30" rx="6" fill={`url(#${blueGradId})`} />

              {/* Robot Head */}
              <rect x="82" y="48" width="96" height="72" rx="30" fill={`url(#${bodyGradId})`} stroke="#3B82F6" strokeWidth="2.5" />

              {/* Visor */}
              <rect x="93" y="64" width="74" height="40" rx="16" fill={`url(#${visorGradId})`} stroke="#60A5FA" strokeWidth="1.5" />

              {/* Eyes: natural blink idle, happy arcs when clicked or loading */}
              {showHappyFace ? (
                <g>
                  <path d="M106 86 Q113.5 76 121 86" stroke="#38BDF8" strokeWidth="3.2" strokeLinecap="round" />
                  <path d="M139 86 Q146.5 76 154 86" stroke="#38BDF8" strokeWidth="3.2" strokeLinecap="round" />
                </g>
              ) : (
                <g>
                  <g className="robot-eye-blink">
                    <rect x="108" y="77" width="11" height="14" rx="5.5" fill="#38BDF8" />
                    <circle cx="111" cy="81" r="2.2" fill="#E0F2FE" />
                  </g>
                  <g className="robot-eye-blink">
                    <rect x="141" y="77" width="11" height="14" rx="5.5" fill="#38BDF8" />
                    <circle cx="144" cy="81" r="2.2" fill="#E0F2FE" />
                  </g>
                </g>
              )}

              {/* Smile widens cheerfully on click or loading */}
              <path
                d={
                  showHappyFace
                    ? 'M120 93 C125 99.5 135 99.5 140 93'
                    : 'M123 94 C126 97.5 134 97.5 137 94'
                }
                stroke={showHappyFace ? '#93C5FD' : '#60A5FA'}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </g>
          </g>
        </g>
      </svg>
    </>
  );

  if (isLoading) {
    return (
      <div
        role="img"
        aria-label="Robot InfoLearn sedang melambaikan tangan menyambut Anda"
        className="robot-mascot-loading relative w-[240px] h-[220px] sm:w-[270px] sm:h-[240px] flex items-center justify-center select-none"
      >
        {svgContent}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCheer}
      aria-label="Maskot robot InfoLearn, klik untuk menyapa"
      title="Klik robot untuk menyapa"
      className={`robot-mascot-trigger ${
        isExcited ? 'is-excited' : ''
      } relative w-[240px] h-[220px] sm:w-[270px] sm:h-[240px] flex items-center justify-center select-none cursor-pointer bg-transparent border-0 p-0 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]/60 focus-visible:ring-offset-2`}
    >
      {svgContent}
    </button>
  );
};
