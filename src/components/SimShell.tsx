import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';

interface SimShellProps {
  title: string;
  subtitle?: string;
  stepIndex: number;
  totalSteps: number;
  stepTitle: string;
  explanation: string;
  onStepChange: (index: number) => void;
  onReset: () => void;
  controls?: React.ReactNode;
  children: React.ReactNode;
}

export const SimShell: React.FC<SimShellProps> = ({
  title,
  subtitle,
  stepIndex,
  totalSteps,
  stepTitle,
  explanation,
  onStepChange,
  onReset,
  controls,
  children,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    if (stepIndex >= totalSteps - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      onStepChange(stepIndex + 1);
    }, 950);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIndex, totalSteps, onStepChange]);

  const handlePrev = () => {
    setIsPlaying(false);
    if (stepIndex > 0) {
      onStepChange(stepIndex - 1);
    }
  };

  const handleNext = () => {
    setIsPlaying(false);
    if (stepIndex < totalSteps - 1) {
      onStepChange(stepIndex + 1);
    }
  };

  const handleTogglePlay = () => {
    if (stepIndex >= totalSteps - 1) {
      onStepChange(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    onReset();
  };

  return (
    <div className="my-4 rounded-xl sim-frame corner-brackets overflow-hidden">
      <div className="border-b border-slate-800/80 bg-slate-950/75 px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-semibold theme-accent-text">{title}</h4>
            {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-xs font-mono text-slate-300">
            Adım {Math.min(stepIndex + 1, Math.max(1, totalSteps))} / {Math.max(1, totalSteps)}
          </span>
        </div>
        {controls && <div className="mt-3 flex flex-wrap items-center gap-2">{controls}</div>}
      </div>

      <div className="p-4 overflow-x-auto bg-slate-950/40">{children}</div>

      <div className="border-t border-slate-800 bg-slate-900/95 px-4 py-3">
        <div className="mb-3 rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2">
          <div className="text-xs font-semibold text-sky-300">{stepTitle}</div>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{explanation}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              disabled={stepIndex <= 0}
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Önceki
            </button>
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-sky-500 transition cursor-pointer"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? 'Duraklat' : 'Oynat'}
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={stepIndex >= totalSteps - 1}
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
            >
              Sonraki
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/70 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-700 transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Sıfırla
            </button>
          </div>

          <input
            type="range"
            min={0}
            max={Math.max(0, totalSteps - 1)}
            value={Math.min(stepIndex, Math.max(0, totalSteps - 1))}
            onChange={(e) => {
              setIsPlaying(false);
              onStepChange(Number(e.target.value));
            }}
            aria-label="Simülasyon adımı"
            className="w-36 sm:w-48 accent-sky-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
