import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Check,
  Download,
  FileText,
  Loader2,
  Share2,
  Star,
  User,
  X,
} from 'lucide-react';
import { getFormatBadgeClass } from './MaterialCard';
import { RobotLogoMark } from './RobotLogoMark';
import { generateWatermarkedPdf } from '../utils/generateWatermarkedPdf';
import { copyTextSafely } from '../utils/clipboard';

export const LiteraturePreviewModal = ({ material, onClose }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    if (!material) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [material, onClose]);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  if (!material) return null;

  const shareUrl = `${window.location.origin}/katalog?materi=${encodeURIComponent(material.id)}`;

  const handleDownloadPdf = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const fileName = await generateWatermarkedPdf(material);
      setToastMessage(`PDF berhasil diunduh: ${fileName}`);
    } catch {
      setToastMessage('Maaf, gagal membuat PDF. Silakan coba lagi.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShareLink = async () => {
    const ok = await copyTextSafely(shareUrl);
    setCopiedShare(true);
    setToastMessage(
      ok
        ? 'Tautan literatur berhasil disalin ke papan klip.'
        : 'Tautan siap dibagikan dari bilah alamat browser.'
    );
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-[2px] p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[820px] max-h-[90dvh] bg-[#F1F5F9] rounded-2xl border border-slate-200 shadow-[0_24px_60px_rgba(15,23,42,0.32)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Action Toolbar */}
        <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="min-w-0 flex items-center gap-2.5">
            <span
              className={`inline-flex shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getFormatBadgeClass(
                material.format
              )}`}
            >
              {material.format}
            </span>
            <h2
              id="preview-modal-title"
              className="text-[14px] sm:text-[15.5px] font-bold text-slate-900 truncate"
            >
              {material.title}
            </h2>
          </div>

          <div className="grid grid-cols-3 sm:flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isDownloading}
              className="min-h-[40px] px-2 sm:px-4 rounded-lg bg-[#2563EB] hover:bg-blue-700 disabled:opacity-70 text-white text-[12px] sm:text-[13px] font-semibold flex items-center justify-center gap-1 sm:gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isDownloading ? (
                <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin shrink-0" />
              ) : (
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              )}
              <span>{isDownloading ? 'Proses...' : 'Unduh'}</span>
            </button>

            <button
              type="button"
              onClick={handleShareLink}
              className="min-h-[40px] px-2 sm:px-4 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-[12px] sm:text-[13px] font-semibold flex items-center justify-center gap-1 sm:gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedShare ? (
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0" />
              ) : (
                <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600 shrink-0" />
              )}
              <span>{copiedShare ? 'Disalin' : 'Share'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] px-2 sm:px-4 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-[12px] sm:text-[13px] font-semibold flex items-center justify-center gap-1 sm:gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>Exit</span>
            </button>
          </div>
        </div>

        {/* Non-intrusive inline toast feedback */}
        {toastMessage && (
          <div className="bg-emerald-50 border-b border-emerald-200 px-4 sm:px-6 py-2 text-[12.5px] font-medium text-emerald-800 flex items-center justify-between gap-3 shrink-0">
            <span className="flex items-center gap-2 min-w-0">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="truncate">{toastMessage}</span>
            </span>
          </div>
        )}

        {/* Scrollable PDF-Style Document Paper Preview */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-6">
          <article className="relative bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden px-4 sm:px-10 py-6 sm:py-9 max-w-[720px] mx-auto">
            {/* Top accent stripe */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-[#2563EB]" />

            {/* Centered transparent robot watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-0 flex flex-col items-center justify-center opacity-[0.08] z-0"
            >
              <RobotLogoMark className="w-44 h-60 sm:w-56 sm:h-72" />
              <span className="mt-1 text-[18px] sm:text-[22px] font-extrabold tracking-[0.22em] text-[#2563EB]">
                INFOLEARN
              </span>
            </div>

            {/* Foreground Readable Document Content */}
            <div className="relative z-10">
              {/* Small Header with Robot Logo */}
              <header className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                    <RobotLogoMark className="w-6 h-7" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-extrabold text-slate-900 leading-tight">
                      InfoLearn
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      Pratinjau Dokumen Resmi
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wide text-[#2563EB] shrink-0">
                  {material.category}
                </span>
              </header>

              {/* Document Title */}
              <div className="mt-6">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getFormatBadgeClass(
                    material.format
                  )}`}
                >
                  {material.format}
                </span>
                <h3 className="mt-3 text-[20px] sm:text-[24px] font-extrabold text-slate-900 leading-snug tracking-tight">
                  {material.title}
                </h3>
              </div>

              {/* Metadata Summary */}
              <div className="mt-4 rounded-xl bg-slate-50/90 border border-slate-200/90 p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[12.5px] sm:text-[13px] text-slate-700">
                <div className="flex items-start gap-2">
                  <User className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">Penulis:</strong> {material.author}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">Tahun:</strong> {material.year}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <BookOpen className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">Tingkat:</strong> {material.difficulty}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <FileText className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">Info:</strong>{' '}
                    {material.pages || 'Dokumen Digital'}
                    {material.rating ? ` • Rating ${material.rating}` : ''}
                  </span>
                </div>
              </div>

              {material.rating && (
                <div className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-700">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>{material.rating}</span>
                  {material.reviewCount && (
                    <span className="text-slate-500 font-normal">({material.reviewCount})</span>
                  )}
                </div>
              )}

              {/* Tags */}
              {Array.isArray(material.tags) && material.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {material.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-[#2563EB] text-[11.5px] font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Abstract */}
              <section className="mt-6">
                <h4 className="text-[14px] sm:text-[15px] font-bold text-slate-900 border-b border-slate-100 pb-1.5">
                  Abstrak / Ringkasan
                </h4>
                <p className="mt-2.5 text-[13.5px] sm:text-[14px] text-slate-700 leading-relaxed">
                  {material.abstract || material.description}
                </p>
              </section>

              {/* Preview Sections */}
              {Array.isArray(material.previewSections) && material.previewSections.length > 0 && (
                <div className="mt-6 space-y-5">
                  {material.previewSections.map((section) => (
                    <section key={section.heading}>
                      <h4 className="text-[14px] sm:text-[14.5px] font-bold text-[#1E40AF]">
                        {section.heading}
                      </h4>
                      <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-slate-700 leading-relaxed">
                        {section.body}
                      </p>
                    </section>
                  ))}
                </div>
              )}

              {/* Watermark & Share Link Footer */}
              <footer className="mt-8 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11.5px] text-slate-500">
                <span>
                  File PDF unduhan dilengkapi watermark logo robot InfoLearn di tengah dan header setiap halaman.
                </span>
                <span className="font-medium text-slate-600 shrink-0">Halaman 1</span>
              </footer>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
