import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, X, Image as ImageIcon } from 'lucide-react';
import { EXAM_IMAGES } from '../generated/examImages';

interface ImageLightboxProps {
  imageKeys: string[];
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({ imageKeys }) => {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);

  const validKeys = imageKeys.filter((k) => Boolean(EXAM_IMAGES[k]));
  if (validKeys.length === 0) {
    return null;
  }

  return (
    <div className="my-3">
      <div className="flex flex-wrap gap-3">
        {validKeys.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setActiveKey(key);
              setZoom(1);
            }}
            className="group photo-frame corner-brackets overflow-hidden rounded-xl bg-slate-950 text-left cursor-pointer"
          >
            <div className="relative overflow-hidden">
              <img
                src={EXAM_IMAGES[key]}
                alt={key}
                loading="lazy"
                className="h-28 w-44 object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition duration-300"
              />
              <span className="absolute top-1.5 right-1.5 inline-flex items-center gap-1 rounded-md bg-slate-950/80 border border-white/15 px-1.5 py-0.5 text-[10px] font-medium text-slate-200 opacity-85 group-hover:opacity-100">
                <ZoomIn className="h-2.5 w-2.5 theme-accent-text" />
                Büyüt
              </span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-900/95 border-t border-slate-800/80 px-2.5 py-1.5 text-[10px] text-slate-300">
              <ImageIcon className="h-3 w-3 theme-accent-text shrink-0" />
              <span className="truncate max-w-[140px]">{key.split('/').pop()}</span>
            </div>
          </button>
        ))}
      </div>

      {activeKey && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 p-3 sm:p-6"
          onClick={() => setActiveKey(null)}
        >
          <div
            className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs font-mono text-slate-300 truncate">{activeKey}</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
                className="rounded border border-slate-700 bg-slate-800 p-1.5 text-slate-200 hover:bg-slate-700 cursor-pointer"
                title="Uzaklaştır"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="w-12 text-center font-mono text-xs text-slate-300">{Math.round(zoom * 100)}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))))}
                className="rounded border border-slate-700 bg-slate-800 p-1.5 text-slate-200 hover:bg-slate-700 cursor-pointer"
                title="Yakınlaştır"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="rounded border border-slate-700 bg-slate-800 p-1.5 text-slate-200 hover:bg-slate-700 cursor-pointer"
                title="Sıfırla"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveKey(null)}
                className="ml-2 rounded bg-rose-600/80 p-1.5 text-white hover:bg-rose-500 cursor-pointer"
                title="Kapat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 overflow-auto rounded-lg border border-slate-800 bg-black/70 p-4 flex items-start justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={EXAM_IMAGES[activeKey]}
              alt={activeKey}
              style={{ width: `${zoom * 100}%`, maxWidth: 'none' }}
              className="rounded shadow-2xl transition-all"
            />
          </div>
        </div>
      )}
    </div>
  );
};
