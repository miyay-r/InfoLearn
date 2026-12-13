import React from 'react';
import { Bookmark, Star } from 'lucide-react';
import { LearningMaterial, MaterialFormat } from '../types/infolearn';
import { MaterialCover } from './MaterialCover';

export function getFormatBadgeClass(format: MaterialFormat): string {
  switch (format) {
    case 'Buku':
      return 'bg-[#3B82F6] text-white';
    case 'Jurnal Ilmiah':
      return 'bg-[#10B981] text-white';
    case 'Karya Ilmiah':
      return 'bg-[#F59E0B] text-white';
    case 'Video Tutorial':
      return 'bg-[#EF4444] text-white';
  }
}

interface MaterialCardProps {
  material: LearningMaterial;
  variant?: 'beranda' | 'katalog';
  isBookmarked?: boolean;
  onToggleBookmark?: (id: string) => void;
  onOpenMaterial?: (material: LearningMaterial) => void;
}

export const MaterialCard: React.FC<MaterialCardProps> = ({
  material,
  variant = 'beranda',
  isBookmarked = false,
  onToggleBookmark,
  onOpenMaterial,
}) => {
  const isVideo = material.format === 'Video Tutorial';

  return (
    <article
      onClick={() => onOpenMaterial?.(material)}
      className="group bg-white rounded-2xl border border-slate-200/85 shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-[0_8px_24px_rgba(37,99,235,0.08)] hover:border-blue-200 transition-all duration-200 overflow-hidden flex flex-col cursor-pointer"
    >
      {/* Top Visual Preview */}
      <div
        className={`relative w-full overflow-hidden ${
          variant === 'katalog' ? 'h-[154px]' : 'h-[168px]'
        } ${isVideo ? 'bg-[#0F274A]' : 'bg-[#F1F5F9] flex items-center justify-center p-3.5'}`}
      >
        {/* Format Badge */}
        <span
          className={`absolute top-3 left-3 z-20 px-2.5 py-0.5 rounded-full text-[11px] font-semibold shadow-xs ${getFormatBadgeClass(
            material.format
          )}`}
        >
          {material.format}
        </span>

        {isVideo ? (
          <MaterialCover
            variant={material.coverVariant}
            title={material.coverTitle}
            subtitle={material.coverSubtitle}
          />
        ) : (
          <div className="transition-transform duration-200 group-hover:scale-[1.03]">
            <MaterialCover
              variant={material.coverVariant}
              title={material.coverTitle}
              subtitle={material.coverSubtitle}
            />
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-[14.5px] text-slate-900 leading-snug group-hover:text-[#2563EB] transition-colors line-clamp-2">
              {material.title}
            </h3>
            {variant === 'katalog' && (
              <button
                type="button"
                aria-label="Simpan ke koleksi"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleBookmark?.(material.id);
                }}
                className="p-1 -mr-1 -mt-0.5 rounded-md text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 transition-colors shrink-0 cursor-pointer"
              >
                <Bookmark
                  className={`w-4 h-4 ${
                    isBookmarked ? 'fill-[#2563EB] text-[#2563EB]' : ''
                  }`}
                />
              </button>
            )}
          </div>

          {variant === 'beranda' && (
            <p className="text-[12.5px] text-slate-600 mt-1.5 leading-relaxed line-clamp-3">
              {material.description}
            </p>
          )}
        </div>

        <div className="space-y-2 pt-0.5">
          <div className="text-[11.5px] text-slate-500 flex items-center flex-wrap gap-x-1.5 gap-y-0.5">
            <span>{material.metaText}</span>
            {material.rating && (
              <span className="inline-flex items-center gap-0.5 text-slate-600 font-medium">
                <span>•</span>
                <Star className="w-3 h-3 text-amber-400 fill-amber-400 inline" />
                <span>{material.rating}</span>
                {material.reviewCount && (
                  <span className="text-slate-400 font-normal">
                    ({material.reviewCount})
                  </span>
                )}
              </span>
            )}
          </div>

          {variant === 'katalog' && material.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {material.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[11px] font-medium text-slate-600 bg-slate-100/90 border border-slate-200/70 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
