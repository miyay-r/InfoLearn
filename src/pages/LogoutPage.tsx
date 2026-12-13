import React from 'react';
import { ArrowLeft, CheckCircle2, GraduationCap, LogIn, ShieldCheck } from 'lucide-react';
import { UserRole } from '../types/infolearn';

interface LogoutPageProps {
  lastRole: UserRole;
  lastEmail: string;
  onBackToLogin: (preferredRole?: UserRole) => void;
}

export const LogoutPage: React.FC<LogoutPageProps> = ({
  lastRole,
  lastEmail,
  onBackToLogin,
}) => {
  const roleLabel = lastRole === 'admin' ? 'Admin / Kurator' : 'Student';

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(circle at 50% 45%, black 15%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 45%, black 15%, transparent 75%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[440px] bg-white rounded-3xl border border-slate-200/90 shadow-[0_12px_40px_rgba(15,23,42,0.08)] p-6 sm:p-8 text-center">
        {/* InfoLearn Mini Header */}
        <div className="inline-flex items-center gap-2 mb-6">
          <svg
            width="28"
            height="24"
            viewBox="0 0 32 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16 6.2C13.4 4.3 9.2 3.4 3.5 4C2.67 4.09 2 4.78 2 5.62V21.5C2 22.42 2.81 23.13 3.72 23.02C9.25 22.36 13.34 23.22 16 25C18.66 23.22 22.75 22.36 28.28 23.02C29.19 23.13 30 22.42 30 21.5V5.62C30 4.78 29.33 4.09 28.5 4C22.8 3.4 18.6 4.3 16 6.2Z"
              fill="#EFF6FF"
              stroke="#1E40AF"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M16 6.2V25" stroke="#1E40AF" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span className="text-[19px] font-extrabold text-[#1E3A8A]">InfoLearn</span>
        </div>

        {/* Status Icon */}
        <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-600 mb-5">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <h1 className="text-[22px] sm:text-[24px] font-extrabold text-slate-900 tracking-tight">
          Anda Berhasil Keluar
        </h1>
        <p className="text-[13.5px] sm:text-[14px] text-slate-600 mt-2 leading-relaxed">
          Sesi <span className="font-semibold text-slate-800">{roleLabel}</span> ({lastEmail}) telah berakhir dengan aman.
        </p>

        {/* Primary CTA back to Login */}
        <button
          type="button"
          onClick={() => onBackToLogin(lastRole)}
          className="w-full h-11 sm:h-12 mt-6 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-[14px] shadow-[0_6px_18px_rgba(37,99,235,0.28)] flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <LogIn className="w-4 h-4" />
          <span>Kembali ke Halaman Login</span>
        </button>

        {/* Quick Role Switch Links */}
        <div className="mt-5 pt-5 border-t border-slate-100">
          <p className="text-[12px] font-medium text-slate-500 mb-2.5">
            Atau masuk kembali dengan memilih role:
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onBackToLogin('student')}
              className="py-2 px-3 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 text-[12.5px] font-semibold text-slate-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 text-[#2563EB]" />
              <span>Login Student</span>
            </button>
            <button
              type="button"
              onClick={() => onBackToLogin('admin')}
              className="py-2 px-3 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 text-[12.5px] font-semibold text-slate-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
              <span>Login Admin</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onBackToLogin(lastRole)}
          className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Ke layar awal login</span>
        </button>
      </div>
    </div>
  );
};
