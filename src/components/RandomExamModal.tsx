import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  Info,
  RotateCcw,
  Shuffle,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import { TableData } from '../types';
import { RandomExamEntry } from '../utils/randomQuiz';
import { getTopicCssVars, getTopicTheme } from '../utils/topicThemes';
import { CodeBlock } from './CodeBlock';
import { ImageLightbox } from './ImageLightbox';
import { SimRouter } from '../engines/SimRouter';

interface RandomExamModalProps {
  isOpen: boolean;
  entry: RandomExamEntry | null;
  seenCount: number;
  totalCount: number;
  isStarred: boolean;
  onToggleStar: (id: string) => void;
  onNext: () => void;
  onResetDeck: () => void;
  onGoToTopic: (topicId: string) => void;
  onClose: () => void;
}

const ModalDataTable: React.FC<{ table: TableData }> = ({ table }) => (
  <div className="my-3 overflow-x-auto rounded-lg border border-slate-800">
    <table className="w-full text-left text-xs border-collapse">
      <thead>
        <tr className="bg-slate-900 text-sky-300 border-b border-slate-800">
          {table.headers.map((h, i) => (
            <th key={i} className="px-3 py-2 font-semibold whitespace-nowrap">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row, ri) => (
          <tr key={ri} className="border-b border-slate-800/60 odd:bg-slate-950/40 even:bg-slate-900/30">
            {row.map((cell, ci) => (
              <td key={ci} className="px-3 py-2 text-slate-200 leading-relaxed whitespace-pre-line">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const RandomExamModal: React.FC<RandomExamModalProps> = ({
  isOpen,
  entry,
  seenCount,
  totalCount,
  isStarred,
  onToggleStar,
  onNext,
  onResetDeck,
  onGoToTopic,
  onClose,
}) => {
  const [showSolution, setShowSolution] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Hide solution and scroll to top whenever a new question is drawn
  useEffect(() => {
    setShowSolution(false);
    setConfirmReset(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [entry?.question.id]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!confirmReset) return;
    const t = window.setTimeout(() => setConfirmReset(false), 3200);
    return () => window.clearTimeout(t);
  }, [confirmReset]);

  if (!isOpen) return null;

  const remaining = Math.max(0, totalCount - seenCount);
  const pct = totalCount > 0 ? Math.round((seenCount / totalCount) * 100) : 0;
  const themeVars = getTopicCssVars(entry ? entry.topicId : '01-asymptotic-arrays');
  const topicTheme = getTopicTheme(entry ? entry.topicId : '01-asymptotic-arrays');

  return (
    <div
      style={themeVars}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-5"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl border border-slate-700/90 ornate-card corner-brackets shadow-2xl overflow-hidden"
      >
        {/* Top Header */}
        <div className="border-b border-slate-800/90 bg-slate-950/90 px-4 sm:px-5 py-3.5 space-y-2.5 shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md theme-pill px-2.5 py-1 text-xs font-bold">
                <Shuffle className="h-3.5 w-3.5" />
                Rastgele Çıkmış Sınav Modu
              </span>
              <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-200">
                Çekilen: <strong className="theme-accent-text">{seenCount}</strong> / {totalCount}
              </span>
              <span className="rounded-md border border-slate-800 bg-slate-900/70 px-2 py-1 text-xs font-mono text-slate-400">
                Kalan: {remaining}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {entry && (
                <button
                  type="button"
                  onClick={() => onToggleStar(entry.question.id)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs transition cursor-pointer ${
                    isStarred
                      ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                      : 'border-slate-700 bg-slate-900 text-slate-300 hover:text-amber-300'
                  }`}
                >
                  <Star className={`h-3.5 w-3.5 ${isStarred ? 'fill-amber-400' : ''}`} />
                  {isStarred ? 'Yıldızlı' : 'Yıldızla'}
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white transition cursor-pointer"
                title="Kapat (ESC)"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-1.5 w-full rounded-full bg-slate-800/90 overflow-hidden">
            <div
              style={{
                width: `${pct}%`,
                background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
              }}
              className="h-full transition-all duration-300"
            />
          </div>
        </div>

        {/* Scrollable Body */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {!entry ? (
            <div className="py-10 text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-500/15">
                <Trophy className="h-8 w-8 text-emerald-400" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg sm:text-xl font-bold text-slate-100">
                  Tebrikler! Tüm {totalCount} Çıkmış Soruyu Tamamladın
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                  Tekrarsız sınav destendeki tüm yıllara ve konulara ait sorular bitti. Yeni bir tekrarsız tur için desteyi yeniden karıştırabilirsin.
                </p>
              </div>
              <button
                type="button"
                onClick={onResetDeck}
                className="inline-flex items-center gap-2 rounded-xl theme-tab-active px-5 py-2.5 text-xs sm:text-sm cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Tüm {totalCount} Soruyu Yeniden Karıştır & Başla
              </button>
            </div>
          ) : (
            <>
              {/* Question Meta */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span
                    style={{
                      backgroundColor: topicTheme.soft,
                      borderColor: topicTheme.border,
                      color: topicTheme.accent,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-semibold"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: topicTheme.accent }}
                    />
                    Konu {entry.topicNumber}: {entry.topicShortTitle}
                  </span>
                  <span className="rounded bg-sky-500/20 px-2 py-0.5 font-semibold text-sky-300">
                    {entry.question.examName}
                  </span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
                    {entry.question.questionType}
                  </span>
                  {entry.question.points && (
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                      {entry.question.points}
                    </span>
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-100">
                  {entry.question.title}
                </h3>
              </div>

              {/* Question Text */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 text-xs sm:text-sm whitespace-pre-line leading-relaxed text-slate-200">
                {entry.question.questionText}
              </div>

              {/* Original Exam Photo */}
              <ImageLightbox imageKeys={entry.question.imageKeys} />

              {/* Toggle Solution Button */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowSolution((s) => !s)}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    showSolution
                      ? 'border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                      : 'theme-tab-active'
                  }`}
                >
                  {showSolution ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  {showSolution ? 'Çözümü Gizle' : 'Çözümü, Simülatörü ve Kodu Göster'}
                </button>
              </div>

              {/* Full Solution */}
              {showSolution && (
                <div className="space-y-4 pt-2 border-t border-slate-800/80">
                  <div className="rounded-lg border border-sky-500/20 bg-sky-500/5 p-3.5 space-y-1.5">
                    <div className="text-xs font-bold text-sky-300">1. Ne İsteniyor?</div>
                    <p className="text-xs sm:text-sm text-slate-200 whitespace-pre-line">
                      {entry.question.whatIsAsked}
                    </p>
                    {entry.question.strategy && (
                      <div className="pt-1.5 border-t border-sky-500/15">
                        <span className="text-xs font-bold text-indigo-300">Çözüm Stratejisi: </span>
                        <span className="text-xs sm:text-sm text-indigo-100/90 whitespace-pre-line">
                          {entry.question.strategy}
                        </span>
                      </div>
                    )}
                  </div>

                  {entry.question.steps && entry.question.steps.length > 0 && (
                    <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300 mb-2">
                        <Compass className="h-4 w-4 text-emerald-400" />
                        Adım Adım Çözüm Anlatımı
                      </div>
                      <ol className="space-y-1.5 text-xs sm:text-sm text-slate-200 list-decimal pl-5 leading-relaxed">
                        {entry.question.steps.map((st, si) => (
                          <li key={si} className="whitespace-pre-line">
                            {st}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {entry.question.traceTable && (
                    <div>
                      <div className="text-xs font-bold text-slate-300 mb-1">Adım Adım Trace Tablosu</div>
                      <ModalDataTable table={entry.question.traceTable} />
                    </div>
                  )}

                  {entry.question.sim && (
                    <div key={entry.question.id} className="space-y-1.5">
                      {entry.question.sim.title && (
                        <div className="text-xs font-bold theme-accent-text">
                          {entry.question.sim.title}
                        </div>
                      )}
                      <SimRouter config={entry.question.sim} />
                    </div>
                  )}

                  {entry.question.sims && entry.question.sims.length > 0 && (
                    <div className="space-y-4">
                      {entry.question.sims.map((simCfg, si) => (
                        <div key={`${entry.question.id}-sim-${si}`} className="space-y-1.5">
                          {simCfg.title && (
                            <div className="text-xs font-bold theme-accent-text">{simCfg.title}</div>
                          )}
                          <SimRouter config={simCfg} />
                        </div>
                      ))}
                    </div>
                  )}

                  {entry.question.code && entry.question.codeKey && (
                    <CodeBlock
                      codeKey={entry.question.codeKey}
                      title={entry.question.codeTitle || 'Çözüm Kodu'}
                      defaultCode={entry.question.code}
                      consoleOutput={entry.question.consoleOutput}
                    />
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3">
                      <div className="text-xs font-bold text-emerald-300 mb-1">Net Sonuç</div>
                      <p className="text-xs whitespace-pre-line text-emerald-100/90">
                        {entry.question.finalResult}
                      </p>
                    </div>
                    <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3">
                      <div className="flex items-center gap-1 text-xs font-bold text-rose-300 mb-1">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Sınav Hata Tuzağı
                      </div>
                      <p className="text-xs text-rose-100/90">{entry.question.pitfall}</p>
                    </div>
                  </div>

                  {entry.question.controlNote && (
                    <div className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
                      <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-400" />
                      <div>
                        <span className="font-bold">Baskı / Varsayım Notu: </span>
                        {entry.question.controlNote}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Bottom Footer Controls */}
        <div className="border-t border-slate-800/90 bg-slate-950/90 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            {entry && (
              <button
                type="button"
                onClick={() => {
                  onGoToTopic(entry.topicId);
                  onClose();
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-800 transition cursor-pointer"
              >
                Konusuna Git
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                if (!confirmReset) {
                  setConfirmReset(true);
                } else {
                  setConfirmReset(false);
                  onResetDeck();
                }
              }}
              className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs transition cursor-pointer ${
                confirmReset
                  ? 'border-amber-400/60 bg-amber-500/20 text-amber-200 font-semibold'
                  : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {confirmReset ? 'Emin misin? Tekrar Tıkla' : 'Desteyi Sıfırla'}
            </button>
          </div>

          {entry && (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1.5 rounded-lg theme-tab-active px-4 py-2 text-xs transition cursor-pointer"
            >
              {remaining > 0 ? (
                <>
                  <span>Sonraki Rastgele Soru</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Turunu Tamamla ({totalCount}/{totalCount})</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
