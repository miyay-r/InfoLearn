import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
  Video,
} from 'lucide-react';
import { HeroRobotIllustration } from '../components/HeroRobotIllustration';
import { RobotLogoMark } from '../components/RobotLogoMark';

const STUDENT_ACCOUNTS_KEY = 'infolearn_student_accounts';

function readStudentAccounts() {
  try {
    const raw = window.localStorage.getItem(STUDENT_ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStudentAccounts(accounts) {
  try {
    window.localStorage.setItem(STUDENT_ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage write errors
  }
}

async function hashPassword(plainText) {
  try {
    if (window.crypto && window.crypto.subtle) {
      const encoded = new TextEncoder().encode(`infolearn:${plainText}`);
      const digest = await window.crypto.subtle.digest('SHA-256', encoded);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // Fall back to deterministic hash below
  }
  let h = 2166136261;
  const input = `infolearn:${plainText}`;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fb_${(h >>> 0).toString(16)}`;
}

export const LoginPage = ({
  initialRole = 'student',
  onLogin,
}) => {
  const [selectedRole, setSelectedRole] = useState(initialRole);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'

  // Shared login/signup inputs
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const isSignUpMode = selectedRole === 'student' && authMode === 'signup';

  const handleSelectRole = (role) => {
    setSelectedRole(role);
    setErrorMsg('');
    setSuccessMsg('');
    if (role !== 'student') {
      setAuthMode('login');
    }
  };

  const handleSwitchMode = (mode) => {
    setAuthMode(mode);
    setErrorMsg('');
    setSuccessMsg('');
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const trimmedEmail = email.trim().toLowerCase();

    if (isSignUpMode) {
      const trimmedName = fullName.trim();
      if (trimmedName.length < 3) {
        setErrorMsg('Silakan masukkan nama lengkap Anda (minimal 3 karakter).');
        return;
      }
      if (!trimmedEmail || !trimmedEmail.includes('@')) {
        setErrorMsg('Silakan masukkan alamat email yang valid.');
        return;
      }
      if (password.trim().length < 6) {
        setErrorMsg('Kata sandi minimal 6 karakter.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Konfirmasi kata sandi tidak cocok.');
        return;
      }

      const existing = readStudentAccounts();
      const duplicate = existing.some((acc) => acc.email === trimmedEmail);
      if (duplicate) {
        setErrorMsg('Email tersebut sudah terdaftar. Silakan masuk melalui halaman Login.');
        return;
      }

      const passwordHash = await hashPassword(password);
      saveStudentAccounts([
        ...existing,
        {
          fullName: trimmedName,
          email: trimmedEmail,
          passwordHash,
          createdAt: new Date().toISOString(),
        },
      ]);

      setAuthMode('login');
      setPassword('');
      setConfirmPassword('');
      setFullName('');
      setEmail(trimmedEmail);
      setSuccessMsg('Akun Student berhasil dibuat! Silakan masuk menggunakan email dan kata sandi Anda.');
      return;
    }

    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('Silakan masukkan alamat email yang valid.');
      return;
    }
    if (!password.trim()) {
      setErrorMsg('Silakan masukkan kata sandi Anda.');
      return;
    }

    // If this student email was registered via Sign Up, verify its password hash
    if (selectedRole === 'student') {
      const accounts = readStudentAccounts();
      const matched = accounts.find((acc) => acc.email === trimmedEmail);
      if (matched) {
        const enteredHash = await hashPassword(password);
        if (enteredHash !== matched.passwordHash) {
          setErrorMsg('Kata sandi yang Anda masukkan salah untuk akun ini.');
          return;
        }
      }
    }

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

          {/* Right Auth Card */}
          <div className="relative w-full max-w-[492px] mx-auto">
            {/* Soft ambient glow behind login card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 sm:-inset-6 rounded-[40px] bg-[radial-gradient(circle_at_30%_20%,rgba(37,99,235,0.16),transparent_55%),radial-gradient(circle_at_80%_85%,rgba(99,102,241,0.14),transparent_55%)] blur-2xl"
            />

            <div className="relative bg-white/95 backdrop-blur-md rounded-[26px] sm:rounded-[30px] border border-white ring-1 ring-slate-200/80 shadow-[0_24px_60px_-15px_rgba(30,58,138,0.16),0_6px_20px_-6px_rgba(15,23,42,0.06)] overflow-hidden">
              {/* Top Gradient Accent Ribbon */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#6366F1]" />

              <div className="p-6 sm:p-8 lg:p-9">
                {/* Card Header with Emblem */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                      {isSignUpMode ? 'Registrasi Mahasiswa' : 'Portal Akses'}
                    </p>
                    <h2 className="text-[23px] sm:text-[26px] font-extrabold text-slate-900 tracking-tight leading-tight mt-1">
                      {isSignUpMode ? 'Daftar Akun Student' : 'Masuk ke InfoLearn'}
                    </h2>
                    <p className="text-[13.5px] text-slate-500 mt-1.5 leading-relaxed">
                      {isSignUpMode
                        ? 'Buat akun mahasiswa baru untuk mengakses repositori & video tutorial.'
                        : 'Pilih peran Anda dan masuk terlebih dahulu sebelum membuka beranda.'}
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200/70 shadow-xs flex items-center justify-center shrink-0">
                    <RobotLogoMark className="w-8 h-9" />
                  </div>
                </div>

                {/* 2-Role Selector */}
                {!isSignUpMode ? (
                  <div className="mb-6">
                    <label className="block text-[12px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                      Pilih Role Pengguna
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => handleSelectRole('student')}
                        className={`group text-left p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                          selectedRole === 'student'
                            ? 'border-[#2563EB] bg-gradient-to-br from-blue-50/90 via-white to-indigo-50/50 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.28)] ring-1 ring-[#2563EB]/20'
                            : 'border-slate-200/90 bg-slate-50/50 hover:bg-white hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                              selectedRole === 'student'
                                ? 'bg-gradient-to-br from-[#2563EB] to-[#4F46E5] text-white shadow-[0_4px_12px_rgba(37,99,235,0.3)]'
                                : 'bg-white border border-slate-200/80 text-slate-500 group-hover:text-slate-700'
                            }`}
                          >
                            <GraduationCap className="w-5 h-5" />
                          </div>
                          <span
                            className={`w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center transition-colors ${
                              selectedRole === 'student'
                                ? 'border-[#2563EB] bg-blue-50'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {selectedRole === 'student' && (
                              <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                            )}
                          </span>
                        </div>
                        <div
                          className={`text-[14px] font-bold ${
                            selectedRole === 'student' ? 'text-[#1E3A8A]' : 'text-slate-900'
                          }`}
                        >
                          Student
                        </div>
                        <div className="text-[11.5px] text-slate-500 leading-snug mt-0.5">
                          Beranda, Katalog, Video, AI &amp; Koleksi
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectRole('admin')}
                        className={`group text-left p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                          selectedRole === 'admin'
                            ? 'border-[#2563EB] bg-gradient-to-br from-blue-50/90 via-white to-indigo-50/50 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.28)] ring-1 ring-[#2563EB]/20'
                            : 'border-slate-200/90 bg-slate-50/50 hover:bg-white hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                              selectedRole === 'admin'
                                ? 'bg-gradient-to-br from-[#2563EB] to-[#4F46E5] text-white shadow-[0_4px_12px_rgba(37,99,235,0.3)]'
                                : 'bg-white border border-slate-200/80 text-slate-500 group-hover:text-slate-700'
                            }`}
                          >
                            <ShieldCheck className="w-5 h-5" />
                          </div>
                          <span
                            className={`w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center transition-colors ${
                              selectedRole === 'admin'
                                ? 'border-[#2563EB] bg-blue-50'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {selectedRole === 'admin' && (
                              <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                            )}
                          </span>
                        </div>
                        <div
                          className={`text-[14px] font-bold ${
                            selectedRole === 'admin' ? 'text-[#1E3A8A]' : 'text-slate-900'
                          }`}
                        >
                          Admin / Kurator
                        </div>
                        <div className="text-[11.5px] text-slate-500 leading-snug mt-0.5">
                          Panel Kurator, Kelola Materi &amp; Analitik
                        </div>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mb-5 flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50/70 border border-blue-200/70 px-4 py-3 text-[12.5px] font-semibold text-[#1E40AF]">
                    <div className="w-7 h-7 rounded-lg bg-[#2563EB] text-white flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <span>Pendaftaran khusus akun Student (Mahasiswa)</span>
                  </div>
                )}

                {/* Credentials Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  {isSignUpMode && (
                    <div>
                      <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                        Nama Lengkap
                      </label>
                      <div className="group h-12 px-3.5 rounded-2xl border border-slate-200/90 bg-slate-50/70 focus-within:bg-white focus-within:border-[#2563EB] focus-within:ring-4 focus-within:ring-blue-500/10 flex items-center gap-2.5 transition-all">
                        <User className="w-4 h-4 text-slate-400 group-focus-within:text-[#2563EB] transition-colors shrink-0" />
                        <input
                          type="text"
                          required
                          autoComplete="name"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errorMsg) setErrorMsg('');
                          }}
                          placeholder="Masukkan nama lengkap Anda"
                          className="w-full bg-transparent text-base sm:text-[13.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                      Email Akun
                    </label>
                    <div className="group h-12 px-3.5 rounded-2xl border border-slate-200/90 bg-slate-50/70 focus-within:bg-white focus-within:border-[#2563EB] focus-within:ring-4 focus-within:ring-blue-500/10 flex items-center gap-2.5 transition-all">
                      <Mail className="w-4 h-4 text-slate-400 group-focus-within:text-[#2563EB] transition-colors shrink-0" />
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
                      <label className="text-[12.5px] font-semibold text-slate-700">
                        Kata Sandi
                      </label>
                      {!isSignUpMode && (
                        <button
                          type="button"
                          className="text-[12px] font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline cursor-pointer"
                        >
                          Lupa kata sandi?
                        </button>
                      )}
                    </div>
                    <div className="group h-12 px-3.5 rounded-2xl border border-slate-200/90 bg-slate-50/70 focus-within:bg-white focus-within:border-[#2563EB] focus-within:ring-4 focus-within:ring-blue-500/10 flex items-center gap-2.5 transition-all">
                      <Lock className="w-4 h-4 text-slate-400 group-focus-within:text-[#2563EB] transition-colors shrink-0" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete={isSignUpMode ? 'new-password' : 'current-password'}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (errorMsg) setErrorMsg('');
                        }}
                        placeholder={
                          isSignUpMode
                            ? 'Buat kata sandi (minimal 6 karakter)'
                            : 'Masukkan kata sandi Anda'
                        }
                        className="w-full bg-transparent text-base sm:text-[13.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Sembunyikan sandi' : 'Lihat sandi'}
                        className="p-1 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {isSignUpMode && (
                    <div>
                      <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">
                        Konfirmasi Kata Sandi
                      </label>
                      <div className="group h-12 px-3.5 rounded-2xl border border-slate-200/90 bg-slate-50/70 focus-within:bg-white focus-within:border-[#2563EB] focus-within:ring-4 focus-within:ring-blue-500/10 flex items-center gap-2.5 transition-all">
                        <Lock className="w-4 h-4 text-slate-400 group-focus-within:text-[#2563EB] transition-colors shrink-0" />
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          required
                          autoComplete="new-password"
                          value={confirmPassword}
                          onChange={(e) => {
                            setConfirmPassword(e.target.value);
                            if (errorMsg) setErrorMsg('');
                          }}
                          placeholder="Ulangi kata sandi Anda"
                          className="w-full bg-transparent text-base sm:text-[13.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword((prev) => !prev)}
                          aria-label={showConfirmPassword ? 'Sembunyikan konfirmasi sandi' : 'Lihat konfirmasi sandi'}
                          className="p-1 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {successMsg && (
                    <p
                      role="status"
                      className="text-[12.5px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-2xl px-3.5 py-2.5 flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{successMsg}</span>
                    </p>
                  )}

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-[12.5px] font-medium text-red-600 bg-red-50 border border-red-200/80 rounded-2xl px-3.5 py-2.5"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="group w-full h-12 mt-2 rounded-2xl bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#4F46E5] hover:brightness-105 active:scale-[0.99] text-white font-semibold text-[14px] shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)] flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    {isSignUpMode ? (
                      <span>Sign Up</span>
                    ) : (
                      <>
                        <span>
                          Masuk sebagai {selectedRole === 'admin' ? 'Admin / Kurator' : 'Student'}
                        </span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>

                  {/* Student-only Sign Up Button */}
                  {selectedRole === 'student' && !isSignUpMode && (
                    <div className="pt-2 space-y-3">
                      <div className="flex items-center gap-3 text-[11.5px] font-medium text-slate-400">
                        <span className="flex-1 h-px bg-slate-200/90" />
                        <span>Belum punya akun Student?</span>
                        <span className="flex-1 h-px bg-slate-200/90" />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSwitchMode('signup')}
                        className="w-full h-11 rounded-2xl border border-blue-200 bg-blue-50/50 hover:bg-blue-50 hover:border-[#2563EB]/60 text-[#1D4ED8] font-semibold text-[13.5px] flex items-center justify-center transition-all cursor-pointer"
                      >
                        <span>Sign Up</span>
                      </button>
                    </div>
                  )}

                  {isSignUpMode && (
                    <button
                      type="button"
                      onClick={() => handleSwitchMode('login')}
                      className="w-full h-11 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-[13.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Kembali ke Halaman Login</span>
                    </button>
                  )}
                </form>

                {/* Subtle Bottom Trust Footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[11.5px] text-slate-400">
                  <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Akses portal InfoLearn memerlukan autentikasi terlebih dahulu</span>
                </div>
              </div>
            </div>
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
