import React from 'react';
import { HeroRobotIllustration } from './HeroRobotIllustration';

export const LoginLoadingScreen = ({ role, email }) => {
  const isAdmin = role === 'admin';
  const greetingName = email ? email.split('@')[0] : '';

  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-dvh bg-[#F7F9FC] relative overflow-hidden flex flex-col items-center justify-center px-6 py-10 text-center"
    >
      {/* Subtle blueprint grid background matching Login & Beranda */}
      <div
        className="absolute inset-0 opacity-45 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(circle at 50% 45%, black 18%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 45%, black 18%, transparent 78%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-md w-full">
        <HeroRobotIllustration variant="loading" />

        <h1 className="text-[22px] sm:text-[26px] font-extrabold text-slate-900 tracking-tight mt-2">
          Halo{greetingName ? `, ${greetingName}` : ''}!
        </h1>
        <p className="text-[13.5px] sm:text-[14.5px] text-slate-600 mt-1.5">
          {isAdmin
            ? 'Menyiapkan panel Admin / Kurator InfoLearn...'
            : 'Menyiapkan halaman utama InfoLearn untuk Anda...'}
        </p>

        {/* Minimal smooth loading bar */}
        <div className="mt-6 w-full max-w-[240px] h-1.5 rounded-full bg-slate-200/90 overflow-hidden">
          <div className="login-loading-bar h-full w-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#38BDF8]" />
        </div>
      </div>
    </div>
  );
};
