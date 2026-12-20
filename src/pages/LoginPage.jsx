import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';
import { HeroRobotIllustration } from '../components/HeroRobotIllustration';

export const LoginPage = ({
  initialRole = 'student',
  onLogin,
}) => {
  const [selectedRole, setSelectedRole] = useState(initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSelectRole = (role) => {
    setSelectedRole(role);
    setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('Silakan masukkan alamat email yang valid.');
      return;
    }
    if (!password.trim()) {
      setErrorMsg('Silakan masukkan kata sandi Anda.');
      return;
    }
    setErrorMsg('');
    onLogin(selectedRole, trimmedEmail);
  };

  return (
    <div className="min-h-dvh bg-[#F7F9FC] relative overflow-hidden flex flex-col justify-between">
      {/* Subtle blueprint grid background */}
      <div
        className="absolute inset-0 opacity-45 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(circle at 30% 30%, black 20%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(circle at 30% 30%, black 20%, transparent 80%)',
        }}
      />

      {/* Top Brand Header */}
      <header className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-8 pt-5 sm:pt-7 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <svg
            width="28"
            height="24"
            viewBox="0 0 32 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0 sm:w-[30px] sm:h-[26px]"
          >
            <path
              d="M16 6.2C13.4 4.3 9.2 3.4 3.5 4C2.67 4.09 2 4.78 2 5.62V21.5C2 22.42 2.81 23.13 3.72 23.02C9.25 22.36 13.34 23.22 16 25C18.66 23.22 22.75 22.36 28.28 23.02C29.19 23.13 30 22.42 30 21.5V5.62C30 4.78 29.33 4.09 28.5 4C22.8 3.4 18.6 4.3 16 6.2Z"
              fill="#EFF6FF"
              stroke="#1E40AF"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M16 6.2V25" stroke="#1E40AF" strokeWidth="1.8" strokeLinecap="round" />
            <path
              d="M10.5 11.2L7.2 14L10.5 16.8"
              stroke="#2563EB"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21.5 11.2L24.8 14L21.5 16.8"
              stroke="#2563EB"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[19px] sm:text-[22px] font-extrabold tracking-tight text-[#1E3A8A]">
            InfoLearn
          </span>
        </div>

        <span className="text-[11px] sm:text-[13px] font-medium text-slate-500 text-right leading-tight">
          Repositori Literasi Informatika
        </span>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-8 py-6 sm:py-10 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-12 items-center">
          {/* Left Showcase (Desktop & Tablet Summary) */}
          <div className="hidden lg:flex flex-col justify-center space-y-6 pr-4">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white border border-blue-200/80 shadow-xs text-[12.5px] font-semibold text-[#2563EB]">
              <Sparkles className="w-4 h-4 text-[#7C3AED]" />
              <span>Didukung Smart Tutor AI Interaktif</span>
            </div>

            <div>
              <h1 className="text-[34px] xl:text-[38px] font-extrabold text-slate-900 tracking-tight leading-tight">
                Platform Belajar Informatika &amp; Repositori Literasi Cerdas
              </h1>
              <p className="text-[15.5px] text-slate-600 mt-3 leading-relaxed max-w-[560px]">
                Satu portal terintegrasi untuk mahasiswa mengakses literatur, video tutorial, serta panel kurasi khusus bagi admin pengelola repositori.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3.5 max-w-[540px]">
              <div className="bg-white rounded-2xl border border-slate-200/85 p-3.5 shadow-xs">
                <BookOpen className="w-5 h-5 text-[#2563EB] mb-2" />
                <div className="text-[16px] font-extrabold text-slate-900">1.248+</div>
                <div className="text-[12px] text-slate-500">Buku &amp; Jurnal</div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200/85 p-3.5 shadow-xs">
                <Video className="w-5 h-5 text-[#EF4444] mb-2" />
                <div className="text-[16px] font-extrabold text-slate-900">315+</div>
                <div className="text-[12px] text-slate-500">Video Tutorial</div>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200/85 p-3.5 shadow-xs">
                <Sparkles className="w-5 h-5 text-[#7C3AED] mb-2" />
                <div className="text-[16px] font-extrabold text-slate-900">98,4%</div>
                <div className="text-[12px] text-slate-500">Akurasi AI</div>
              </div>
            </div>

            <div className="pt-1 flex items-center gap-4">
              <div className="scale-90 origin-left -my-6">
                <HeroRobotIllustration />
              </div>
              <div className="bg-white/90 border border-indigo-100 rounded-2xl p-4 shadow-xs max-w-[300px]">
                <p className="text-[13px] font-semibold text-slate-800">
                  &ldquo;Pilih peran Student untuk belajar atau Admin untuk mengelola konten &amp; analitik.&rdquo;
                </p>
                <p className="text-[11.5px] text-slate-500 mt-1">
                  Asisten Pintar InfoLearn
                </p>
              </div>
            </div>
          </div>

          {/* Right Login Card */}
          <div className="w-full max-w-[480px] mx-auto bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-[0_12px_40px_rgba(15,23,42,0.08)] p-5 sm:p-8">
            <div className="mb-6">
              <h2 className="text-[22px] sm:text-[25px] font-extrabold text-slate-900 tracking-tight">
                Masuk ke InfoLearn
              </h2>
              <p className="text-[13.5px] text-slate-600 mt-1">
                Pilih peran akses Anda untuk masuk ke dashboard yang sesuai.
              </p>
            </div>

            {/* 2-Role Selector */}
            <div className="mb-5">
              <label className="block text-[12.5px] font-bold text-slate-700 mb-2">
                Pilih Role Pengguna
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectRole('student')}
                  className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                    selectedRole === 'student'
                      ? 'border-[#2563EB] bg-blue-50/70 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        selectedRole === 'student'
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        selectedRole === 'student'
                          ? 'border-[#2563EB]'
                          : 'border-slate-300'
                      }`}
                    >
                      {selectedRole === 'student' && (
                        <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                      )}
                    </span>
                  </div>
                  <div className="text-[14px] font-bold text-slate-900">Student</div>
                  <div className="text-[11.5px] text-slate-500 leading-snug mt-0.5">
                    Beranda, Katalog, Video, AI &amp; Koleksi
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectRole('admin')}
                  className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                    selectedRole === 'admin'
                      ? 'border-[#2563EB] bg-blue-50/70 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        selectedRole === 'admin'
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        selectedRole === 'admin'
                          ? 'border-[#2563EB]'
                          : 'border-slate-300'
                      }`}
                    >
                      {selectedRole === 'admin' && (
                        <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                      )}
                    </span>
                  </div>
                  <div className="text-[14px] font-bold text-slate-900">Admin / Kurator</div>
                  <div className="text-[11.5px] text-slate-500 leading-snug mt-0.5">
                    Panel Kurator, Kelola Materi &amp; Analitik
                  </div>
                </button>
              </div>
            </div>

            {/* Credentials Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[12.5px] font-bold text-slate-700 mb-1.5">
                  Email Akun
                </label>
                <div className="h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50/60 focus-within:bg-white focus-within:border-[#2563EB] flex items-center gap-2.5 transition-colors">
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={
                      selectedRole === 'admin'
                        ? 'Masukkan email admin Anda'
                        : 'Masukkan email mahasiswa Anda'
                    }
                    className="w-full bg-transparent text-base sm:text-[13.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[12.5px] font-bold text-slate-700">
                    Kata Sandi
                  </label>
                  <button
                    type="button"
                    className="text-[12px] font-medium text-[#2563EB] hover:underline cursor-pointer"
                  >
                    Lupa kata sandi?
                  </button>
                </div>
                <div className="h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50/60 focus-within:bg-white focus-within:border-[#2563EB] flex items-center gap-2.5 transition-colors">
                  <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Masukkan kata sandi Anda"
                    className="w-full bg-transparent text-base sm:text-[13.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Sembunyikan sandi' : 'Lihat sandi'}
                    className="text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="text-[12.5px] font-medium text-red-600 bg-red-50 border border-red-200/80 rounded-xl px-3 py-2"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-11 sm:h-12 mt-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-[14px] shadow-[0_6px_18px_rgba(37,99,235,0.28)] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>
                  Masuk sebagai {selectedRole === 'admin' ? 'Admin / Kurator' : 'Student'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-8 py-4 text-center sm:text-left text-[12px] text-slate-500">
        © 2026 InfoLearn — Platform Belajar Informatika &amp; Repositori Literasi Cerdas
      </footer>
    </div>
  );
};
