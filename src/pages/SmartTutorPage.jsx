import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Eraser,
  History,
  MessageSquare,
  Mic,
  Paperclip,
  Plus,
  Settings,
  Share2,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { INITIAL_CONVERSATIONS } from '../data/mockMaterials';
import { getFormatBadgeClass } from '../components/MaterialCard';
import { MaterialCover } from '../components/MaterialCover';

const PROMPT_SUGGESTIONS = [
  { icon: '💡', label: 'Contoh Kasus 3NF' },
  { icon: '📝', label: 'Latihan Soal Normalisasi' },
  { icon: '❓', label: 'Beda 2NF & 3NF' },
  { icon: '🔍', label: 'Ketergantungan Transitif' },
];

export const SmartTutorPage = ({
  pendingPrompt,
  onConsumePendingPrompt,
  onNavigate,
}) => {
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
  const [activeConvId, setActiveConvId] = useState('conv-1');
  const [inputText, setInputText] = useState('');
  const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);
  const messagesContainerRef = useRef(null);
  const hasMountedRef = useRef(false);

  const activeConv =
    conversations.find((c) => c.id === activeConvId) || conversations[0];

  const sendMessage = (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const now = new Date();
    const timestamp = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp,
    };

    const replyMsg = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: `Berikut ringkasan konsep terkait "${trimmed}" untuk membantu pemahaman Anda:`,
      numberedPoints: [
        {
          title: 'Konsep Inti',
          body: 'Pastikan setiap entitas memiliki primary key yang unik dan atribut non-key tidak saling bergantung secara transitif.',
        },
        {
          title: 'Langkah Praktis',
          body: 'Pisahkan atribut yang bergantung pada atribut non-key ke tabel relasional baru dengan foreign key yang terhubung.',
        },
      ],
      closingText:
        'Anda juga dapat membuka katalog literatur untuk melihat buku dan video tutorial terkait topik ini.',
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConv.id
          ? { ...c, messages: [...c.messages, userMsg, replyMsg] }
          : c
      )
    );
    setInputText('');
  };

  useEffect(() => {
    if (pendingPrompt) {
      setInputText(pendingPrompt);
      onConsumePendingPrompt();
    }
  }, [pendingPrompt, onConsumePendingPrompt]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    const el = messagesContainerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [activeConv.messages.length]);

  const handleNewConversation = () => {
    const newId = `conv-${Date.now()}`;
    const newConv = {
      id: newId,
      title: 'Percakapan Baru',
      timeAgo: 'Baru saja',
      messages: [
        {
          id: `welcome-${Date.now()}`,
          role: 'assistant',
          text: 'Halo! Saya Smart Tutor AI InfoLearn. Tanyakan topik informatika, basis data, struktur data, atau pemrograman yang ingin Anda pelajari hari ini.',
        },
      ],
    };
    setConversations((prev) => [newConv, ...prev]);
    setActiveConvId(newId);
  };

  const handleClearChat = () => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConv.id
          ? {
              ...c,
              messages: [
                {
                  id: `cleared-${Date.now()}`,
                  role: 'assistant',
                  text: 'Percakapan telah dibersihkan. Silakan ajukan pertanyaan baru seputar informatika!',
                },
              ],
            }
          : c
      )
    );
  };

  return (
    <main className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-5">
      {/* Mobile History Drawer Backdrop */}
      {mobileHistoryOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-40 lg:hidden"
          onClick={() => setMobileHistoryOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-4 sm:gap-5 items-stretch h-[calc(100dvh-132px)] min-h-[380px] sm:h-[calc(100dvh-140px)] lg:h-[calc(100vh-106px)] lg:min-h-[540px] relative">
        {/* Left Sidebar: Riwayat Percakapan (slide-over drawer on mobile/tablet, static on lg+) */}
        <aside
          className={`${
            mobileHistoryOpen
              ? 'flex fixed inset-y-0 left-0 z-50 w-[min(300px,84vw)] rounded-r-2xl shadow-2xl'
              : 'hidden'
          } lg:static lg:flex lg:w-auto lg:rounded-2xl lg:shadow-xs bg-white border border-slate-200/90 flex-col justify-between p-4 overflow-y-auto`}
        >
          <div>
            <div className="flex items-center justify-between gap-2 lg:block">
              <button
                type="button"
                onClick={() => {
                  handleNewConversation();
                  setMobileHistoryOpen(false);
                }}
                className="flex-1 lg:w-full py-2.5 px-4 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-[13.5px] flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Percakapan Baru</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileHistoryOpen(false)}
                aria-label="Tutup riwayat"
                className="lg:hidden w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h2 className="text-[13.5px] font-bold text-slate-900 mt-5 mb-2.5 px-1">
              Riwayat Percakapan
            </h2>

            <div className="space-y-1">
              {conversations.map((conv) => {
                const isActive = conv.id === activeConv.id;
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => {
                      setActiveConvId(conv.id);
                      setMobileHistoryOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl flex items-start gap-2.5 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-blue-50/80 border-l-[3px] border-l-[#2563EB]'
                        : 'hover:bg-slate-50'
                    }`}
                  >
                    <MessageSquare
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        isActive ? 'text-[#2563EB]' : 'text-slate-400'
                      }`}
                    />
                    <div className="min-w-0">
                      <div
                        className={`text-[13px] leading-snug truncate ${
                          isActive ? 'font-bold text-slate-900' : 'font-medium text-slate-700'
                        }`}
                      >
                        {conv.title}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{conv.timeAgo}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom User/Tutor Status */}
          <div className="pt-3 mt-4 border-t border-slate-100 flex items-center gap-3 px-1">
            <div className="w-9 h-9 rounded-full bg-slate-200 border border-slate-200 overflow-hidden shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full">
                <rect width="36" height="36" fill="#E2E8F0" />
                <circle cx="18" cy="13" r="6" fill="#D4A383" />
                <path d="M12 12c0-3.5 2.7-6 6-6s6 2.5 6 6c-1.5-1-3.8-1.5-6-1.5s-4.5.5-6 1.5z" fill="#1E293B" />
                <path d="M7 36c0-6.5 5-10 11-10s11 3.5 11 10" fill="#1E3A8A" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-slate-800 truncate">
                Tanya Smart Tutor AI
              </div>
              <div className="text-[11px] text-slate-500">Online</div>
            </div>
          </div>
        </aside>

        {/* Right Main Chat Area */}
        <section className="bg-white rounded-2xl border border-slate-200/90 shadow-xs flex flex-col overflow-hidden min-h-0">
          {/* Chat Header */}
          <div className="px-4 sm:px-6 py-3 sm:py-3.5 border-b border-slate-200/80 flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileHistoryOpen((p) => !p)}
                aria-label="Riwayat Percakapan"
                className="lg:hidden w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 shrink-0 cursor-pointer"
              >
                <History className="w-4 h-4" />
              </button>
              <Sparkles className="w-5 h-5 text-[#7C3AED] fill-[#7C3AED]/20 shrink-0" />
              <div className="min-w-0">
                <div className="text-[14.5px] sm:text-[15.5px] font-bold text-slate-900 leading-tight truncate">
                  Smart Tutor AI
                </div>
                <div className="flex items-center gap-1.5 text-[11px] sm:text-[11.5px] mt-0.5 truncate">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                  <span className="text-[#10B981] font-semibold">Online</span>
                  <span className="text-slate-400 hidden sm:inline">•</span>
                  <span className="text-slate-500 hidden sm:inline">Asisten Pintar Informatika</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-4 text-[12.5px] text-slate-600 shrink-0">
              <button
                type="button"
                onClick={handleClearChat}
                className="flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto rounded-lg hover:bg-slate-100 sm:hover:bg-transparent hover:text-slate-900 cursor-pointer"
                title="Bersihkan Chat"
                aria-label="Bersihkan Chat"
              >
                <Eraser className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                <span className="hidden sm:inline">Bersihkan Chat</span>
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto rounded-lg hover:bg-slate-100 sm:hover:bg-transparent hover:text-slate-900 cursor-pointer"
                title="Bagikan"
                aria-label="Bagikan"
              >
                <Share2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                <span className="hidden sm:inline">Bagikan</span>
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto rounded-lg hover:bg-slate-100 sm:hover:bg-transparent hover:text-slate-900 cursor-pointer"
                title="Pengaturan"
                aria-label="Pengaturan"
              >
                <Settings className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                <span className="hidden sm:inline">Pengaturan</span>
              </button>
            </div>
          </div>

          {/* Messages Scroll Container */}
          <div
            ref={messagesContainerRef}
            className="flex-1 overflow-y-auto px-3.5 sm:px-6 py-4 sm:py-5 space-y-5 sm:space-y-6 overscroll-contain"
          >
            {activeConv.messages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div key={msg.id} className="flex flex-col items-end">
                    <div className="flex items-start gap-2.5 max-w-[92%] sm:max-w-[85%]">
                      <div className="bg-[#EFF6FF] border border-blue-100 rounded-2xl px-3.5 sm:px-4 py-2.5 text-[13px] sm:text-[13.5px] text-slate-800 leading-relaxed">
                        {msg.text}
                      </div>
                      <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden shrink-0 mt-0.5">
                        <svg viewBox="0 0 36 36" className="w-full h-full">
                          <rect width="36" height="36" fill="#E2E8F0" />
                          <circle cx="18" cy="13" r="6" fill="#D4A383" />
                          <path d="M12 12c0-3.5 2.7-6 6-6s6 2.5 6 6c-1.5-1-3.8-1.5-6-1.5s-4.5.5-6 1.5z" fill="#1E293B" />
                          <path d="M7 36c0-6.5 5-10 11-10s11 3.5 11 10" fill="#1E3A8A" />
                        </svg>
                      </div>
                    </div>
                    {msg.timestamp && (
                      <span className="text-[11px] text-slate-400 mt-1 mr-11">
                        {msg.timestamp}
                      </span>
                    )}
                  </div>
                );
              }

              return (
                <div key={msg.id} className="flex items-start gap-3">
                  {/* Bot Avatar */}
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6366F1] to-[#4F46E5] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    <Bot className="w-4 h-4" />
                  </div>

                  {/* Bot Content */}
                  <div className="flex-1 min-w-0 text-[13.5px] text-slate-800 leading-relaxed space-y-3">
                    <p>{msg.text}</p>

                    {msg.numberedPoints && (
                      <ol className="space-y-2 pl-4 list-decimal">
                        {msg.numberedPoints.map((pt) => (
                          <li key={pt.title} className="pl-1">
                            <span className="font-bold text-slate-900">{pt.title}:</span>{' '}
                            <span className="text-slate-700">{pt.body}</span>
                          </li>
                        ))}
                      </ol>
                    )}

                    {msg.closingText && <p className="text-slate-700">{msg.closingText}</p>}

                    {/* Embedded Rekomendasi Materi Terkait */}
                    {msg.recommendations && msg.recommendations.length > 0 && (
                      <div className="pt-3 border-t border-slate-100">
                        <h3 className="text-[13px] font-bold text-slate-900 mb-3">
                          Rekomendasi Materi Terkait
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                          {msg.recommendations.map((rec) => {
                            const isVideo = rec.format === 'Video Tutorial';
                            return (
                              <article
                                key={rec.id}
                                onClick={() =>
                                  onNavigate(isVideo ? 'video' : 'katalog')
                                }
                                className="rounded-xl border border-slate-200/90 bg-white overflow-hidden hover:border-blue-200 hover:shadow-sm transition-all flex flex-col cursor-pointer"
                              >
                                <div
                                  className={`relative h-[108px] ${
                                    isVideo
                                      ? 'bg-[#0F274A]'
                                      : 'bg-[#F1F5F9] flex items-center justify-center p-2.5'
                                  }`}
                                >
                                  <span
                                    className={`absolute top-2 left-2 z-20 px-2 py-0.5 rounded-full text-[10px] font-semibold ${getFormatBadgeClass(
                                      rec.format
                                    )}`}
                                  >
                                    {rec.format}
                                  </span>
                                  {isVideo ? (
                                    <MaterialCover
                                      variant={rec.coverVariant}
                                      title={rec.coverTitle}
                                      compact
                                    />
                                  ) : (
                                    <div className="w-[62px] h-[84px]">
                                      <MaterialCover
                                        variant={rec.coverVariant}
                                        title={rec.coverTitle}
                                        subtitle={rec.coverSubtitle}
                                        compact
                                      />
                                    </div>
                                  )}
                                </div>

                                <div className="p-2.5 flex-1 flex flex-col justify-between">
                                  <h4 className="font-bold text-[12px] text-slate-900 leading-snug line-clamp-2">
                                    {rec.title}
                                  </h4>
                                  <div className="text-[10.5px] text-slate-500 mt-1.5 flex items-center flex-wrap gap-1">
                                    <span className="line-clamp-1">{rec.meta}</span>
                                    {rec.rating && (
                                      <span className="inline-flex items-center gap-0.5 text-slate-700 font-medium">
                                        <span>•</span>
                                        <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                                        <span>{rec.rating}</span>
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </article>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Suggestion Chips + Chat Input */}
          <div className="px-4 sm:px-6 py-3 sm:py-3.5 border-t border-slate-100 bg-white">
            <div className="flex items-center sm:flex-wrap gap-2 mb-2.5 sm:mb-3 overflow-x-auto no-scrollbar">
              {PROMPT_SUGGESTIONS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => sendMessage(chip.label)}
                  className="px-3 py-1 rounded-full bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 text-[12px] font-medium text-slate-700 flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>{chip.icon}</span>
                  <span>{chip.label}</span>
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(inputText);
              }}
              className="flex items-center gap-2 sm:gap-2.5"
            >
              <div className="flex-1 min-w-0 min-h-[44px] px-3 sm:px-4 rounded-xl border border-slate-200 bg-white focus-within:border-[#2563EB] flex items-center gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Tanya Smart Tutor AI..."
                  className="w-full min-w-0 bg-transparent text-base sm:text-[13.5px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Lampirkan file"
                  className="hidden sm:inline-flex text-slate-400 hover:text-slate-600 cursor-pointer shrink-0"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Input suara"
                  className="text-slate-400 hover:text-slate-600 cursor-pointer shrink-0 p-1"
                >
                  <Mic className="w-4 h-4" />
                </button>
              </div>

              <button
                type="submit"
                className="min-h-[44px] px-3.5 sm:px-5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#2563EB] hover:opacity-95 text-white font-semibold text-[13.5px] shadow-sm flex items-center justify-center gap-1.5 sm:gap-2 shrink-0 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 fill-white/30 shrink-0" />
                <span className="sm:hidden">Kirim</span>
                <span className="hidden sm:inline">Tanya Smart Tutor AI</span>
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
};
