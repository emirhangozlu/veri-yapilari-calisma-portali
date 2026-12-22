import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Compass,
  Eye,
  EyeOff,
  FileQuestion,
  Info,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { ExamQuestion, PredictedQuestion, TableData, TopicData } from '../types';
import { getTopicTheme } from '../utils/topicThemes';
import { CodeBlock } from './CodeBlock';
import { ImageLightbox } from './ImageLightbox';
import { SimRouter } from '../engines/SimRouter';

interface StarredQuestionsModalProps {
  isOpen: boolean;
  topics: TopicData[];
  starredIds: string[];
  onToggleStar: (id: string) => void;
  onGoToTopic: (topicId: string) => void;
  onClose: () => void;
}

type StarredItem =
  | {
      kind: 'exam';
      id: string;
      topicId: string;
      topicNumber: string;
      topicShortTitle: string;
      exam: ExamQuestion;
    }
  | {
      kind: 'predicted';
      id: string;
      topicId: string;
      topicNumber: string;
      topicShortTitle: string;
      pred: PredictedQuestion;
    };

const StarTable: React.FC<{ table: TableData }> = ({ table }) => (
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

export const StarredQuestionsModal: React.FC<StarredQuestionsModalProps> = ({
  isOpen,
  topics,
  starredIds,
  onToggleStar,
  onGoToTopic,
  onClose,
}) => {
  const [kindFilter, setKindFilter] = useState<'ALL' | 'exam' | 'predicted'>('ALL');
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const items = useMemo(() => {
    const idSet = new Set(starredIds);
    const list: StarredItem[] = [];
    for (const t of topics) {
      for (const q of t.examQuestions) {
        if (idSet.has(q.id)) {
          list.push({
            kind: 'exam',
            id: q.id,
            topicId: t.id,
            topicNumber: t.number,
            topicShortTitle: t.shortTitle,
            exam: q,
          });
        }
      }
      for (const p of t.predictedQuestions) {
        if (idSet.has(p.id)) {
          list.push({
            kind: 'predicted',
            id: p.id,
            topicId: t.id,
            topicNumber: t.number,
            topicShortTitle: t.shortTitle,
            pred: p,
          });
        }
      }
    }
    return list;
  }, [topics, starredIds]);

  const examCount = items.filter((i) => i.kind === 'exam').length;
  const predCount = items.filter((i) => i.kind === 'predicted').length;

  const filtered = items.filter((item) => {
    if (kindFilter === 'ALL') return true;
    return item.kind === kindFilter;
  });

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-5"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl border border-amber-500/35 ornate-card corner-brackets shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="border-b border-slate-800/90 bg-slate-950/90 px-4 sm:px-5 py-3.5 space-y-3 shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-300">
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                Yıldızlı Sorularım
              </span>
              <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-mono text-slate-200">
                Toplam: {items.length}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white transition cursor-pointer"
              title="Kapat (ESC)"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {items.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['ALL', 'Tümü', items.length],
                  ['exam', 'Çıkmış Sorular', examCount],
                  ['predicted', 'Tahmini Sorular', predCount],
                ] as ['ALL' | 'exam' | 'predicted', string, number][]
              ).map(([k, label, cnt]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setKindFilter(k)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                    kindFilter === k
                      ? 'bg-amber-500/25 border border-amber-400/50 text-amber-200'
                      : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>{label}</span>
                  <span className="rounded-full bg-black/30 px-1.5 text-[10px] font-mono">{cnt}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {filtered.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10">
                <Star className="h-7 w-7 text-amber-400" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-100">
                {items.length === 0 ? 'Henüz Yıldızlı Sorun Yok' : 'Bu Kategoride Yıldızlı Soru Yok'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
                Herhangi bir konudaki çıkmış soruda, tahmini soruda veya Rastgele Çıkmış penceresinde{' '}
                <strong className="text-amber-300">Yıldızla</strong> butonuna tıklayarak zorlandığın soruları burada toplayabilirsin.
              </p>
            </div>
          ) : (
            filtered.map((item) => {
              const tTheme = getTopicTheme(item.topicId);
              const isOpen = Boolean(openSolutions[item.id]);

              if (item.kind === 'exam') {
                const q = item.exam;
                return (
                  <article
                    key={item.id}
                    className="rounded-xl border border-slate-800 bg-slate-950/75 p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                          <span
                            style={{
                              backgroundColor: tTheme.soft,
                              borderColor: tTheme.border,
                              color: tTheme.accent,
                            }}
                            className="inline-flex items-center gap-1 rounded border px-2 py-0.5 font-semibold"
                          >
                            Konu {item.topicNumber}: {item.topicShortTitle}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded bg-sky-500/20 px-2 py-0.5 font-semibold text-sky-300">
                            <FileQuestion className="h-3 w-3" />
                            {q.examName}
                          </span>
                          {q.points && (
                            <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                              {q.points}
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm sm:text-base font-bold text-slate-100">{q.title}</h4>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            onGoToTopic(item.topicId);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-sky-300 hover:bg-slate-800 cursor-pointer"
                        >
                          Konuya Git
                          <ArrowRight className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleStar(item.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                          title="Yıldızlılardan Kaldır"
                        >
                          <Trash2 className="h-3 w-3" />
                          Kaldır
                        </button>
                      </div>
                    </div>

                    <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-xs sm:text-sm whitespace-pre-line text-slate-200">
                      {q.questionText}
                    </div>

                    <ImageLightbox imageKeys={q.imageKeys} />

                    <button
                      type="button"
                      onClick={() => setOpenSolutions((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/20 transition cursor-pointer"
                    >
                      {isOpen ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {isOpen ? 'Çözümü Gizle' : 'Çözümü Göster'}
                    </button>

                    {isOpen && (
                      <div className="space-y-3 pt-2 border-t border-slate-800">
                        <div className="rounded-lg border border-sky-500/20 bg-sky-500/5 p-3 space-y-1.5">
                          <div className="text-xs font-bold text-sky-300">1. Ne İsteniyor?</div>
                          <p className="text-xs sm:text-sm text-slate-200 whitespace-pre-line">{q.whatIsAsked}</p>
                          {q.strategy && (
                            <div className="pt-1.5 border-t border-sky-500/15">
                              <span className="text-xs font-bold text-indigo-300">Çözüm Stratejisi: </span>
                              <span className="text-xs sm:text-sm text-indigo-100/90 whitespace-pre-line">
                                {q.strategy}
                              </span>
                            </div>
                          )}
                        </div>

                        {q.steps && q.steps.length > 0 && (
                          <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300 mb-1.5">
                              <Compass className="h-3.5 w-3.5 text-emerald-400" />
                              Adım Adım Çözüm
                            </div>
                            <ol className="space-y-1 text-xs text-slate-200 list-decimal pl-5">
                              {q.steps.map((st, si) => (
                                <li key={si} className="whitespace-pre-line">{st}</li>
                              ))}
                            </ol>
                          </div>
                        )}

                        {q.traceTable && <StarTable table={q.traceTable} />}

                        {q.sim && <SimRouter config={q.sim} />}

                        {q.code && q.codeKey && (
                          <CodeBlock
                            codeKey={q.codeKey}
                            title={q.codeTitle || 'Çözüm Kodu'}
                            defaultCode={q.code}
                            consoleOutput={q.consoleOutput}
                          />
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3">
                            <div className="text-xs font-bold text-emerald-300 mb-1">Net Sonuç</div>
                            <p className="text-xs whitespace-pre-line text-emerald-100/90">{q.finalResult}</p>
                          </div>
                          <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3">
                            <div className="flex items-center gap-1 text-xs font-bold text-rose-300 mb-1">
                              <AlertTriangle className="h-3.5 w-3.5" />
                              Sınav Hata Tuzağı
                            </div>
                            <p className="text-xs text-rose-100/90">{q.pitfall}</p>
                          </div>
                        </div>

                        {q.controlNote && (
                          <div className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
                            <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-400" />
                            <div>{q.controlNote}</div>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              }

              // Predicted question
              const p = item.pred;
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-800 bg-slate-950/75 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span
                          style={{
                            backgroundColor: tTheme.soft,
                            borderColor: tTheme.border,
                            color: tTheme.accent,
                          }}
                          className="inline-flex items-center gap-1 rounded border px-2 py-0.5 font-semibold"
                        >
                          Konu {item.topicNumber}: {item.topicShortTitle}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded bg-indigo-500/20 px-2 py-0.5 font-semibold text-indigo-300">
                          <Sparkles className="h-3 w-3" />
                          Tahmini • {p.difficulty}
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-slate-100">{p.title}</h4>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onGoToTopic(item.topicId);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-sky-300 hover:bg-slate-800 cursor-pointer"
                      >
                        Konuya Git
                        <ArrowRight className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleStar(item.id)}
                        className="inline-flex items-center gap-1 rounded-md border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                        Kaldır
                      </button>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-200 whitespace-pre-line">{p.questionText}</p>

                  <button
                    type="button"
                    onClick={() => setOpenSolutions((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/20 transition cursor-pointer"
                  >
                    {isOpen ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {isOpen ? 'Çözümü Gizle' : 'Çözümü Göster'}
                  </button>

                  {isOpen && (
                    <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3 space-y-2">
                      <p className="text-xs sm:text-sm text-emerald-100">{p.solutionSummary}</p>
                      {p.traceTable && <StarTable table={p.traceTable} />}
                      {p.code && p.codeKey && (
                        <CodeBlock
                          codeKey={p.codeKey}
                          title={p.codeTitle || 'Örnek Çözüm'}
                          defaultCode={p.code}
                        />
                      )}
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
