import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  Compass,
  FileQuestion,
  GraduationCap,
  Info,
  Layers,
  Lightbulb,
  Star,
  Target,
} from 'lucide-react';
import { CodeCategory, TableData, TopicData } from '../types';
import { CODE_CATEGORY_META, collectTopicCodes } from '../utils/codeLibrary';
import { CodeBlock } from './CodeBlock';
import { ImageLightbox } from './ImageLightbox';
import { SimRouter } from '../engines/SimRouter';
import { TopicMotif } from '../utils/topicThemes';

type TabKey = 'learn' | 'exam' | 'codes';

interface TopicViewProps {
  topic: TopicData;
  starredIds: string[];
  onToggleStar: (id: string) => void;
  yearFilter: string;
  onlyStarred: boolean;
  searchQuery: string;
}

const DataTable: React.FC<{ table: TableData }> = ({ table }) => (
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

export const TopicView: React.FC<TopicViewProps> = ({
  topic,
  starredIds,
  onToggleStar,
  yearFilter,
  onlyStarred,
  searchQuery,
}) => {
  const [tab, setTab] = useState<TabKey>('learn');
  const [focusedConceptId, setFocusedConceptId] = useState<string>('ALL');
  const [codeCatFilter, setCodeCatFilter] = useState<'ALL' | CodeCategory>('ALL');

  const getConceptShortLabel = (title: string, focusLabel?: string): string => {
    if (focusLabel) return focusLabel;
    const stripped = title.replace(/^\d+\.\s*/, '');
    const cut = stripped.split(/[(:—]/)[0].trim();
    return cut.length > 34 ? `${cut.slice(0, 32)}…` : cut;
  };

  const visibleConcepts = useMemo(() => {
    if (focusedConceptId === 'ALL') return topic.concepts;
    const found = topic.concepts.find((c) => c.id === focusedConceptId);
    return found ? [found] : topic.concepts;
  }, [topic.concepts, focusedConceptId]);

  const focusedIdx = useMemo(
    () => (focusedConceptId === 'ALL' ? -1 : topic.concepts.findIndex((c) => c.id === focusedConceptId)),
    [topic.concepts, focusedConceptId]
  );

  const qLower = searchQuery.trim().toLowerCase();
  const topicCodes = useMemo(() => collectTopicCodes(topic), [topic]);
  const filteredTopicCodes = useMemo(() => {
    return topicCodes.filter((item) => {
      if (codeCatFilter !== 'ALL' && item.category !== codeCatFilter) return false;
      if (qLower) {
        const hay = `${item.codeTitle} ${item.contextLabel} ${item.code}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [topicCodes, codeCatFilter, qLower]);

  const filteredExams = topic.examQuestions.filter((q) => {
    if (yearFilter !== 'ALL' && q.year !== yearFilter) return false;
    if (onlyStarred && !starredIds.includes(q.id)) return false;
    if (qLower) {
      const hay = `${q.title} ${q.examName} ${q.questionText} ${q.finalResult}`.toLowerCase();
      if (!hay.includes(qLower)) return false;
    }
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden rounded-xl border border-slate-800 ornate-card corner-brackets p-4 sm:p-5">
        <TopicMotif topicId={topic.id} />
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="rounded-md theme-pill px-2 py-0.5 text-xs font-mono font-bold">
                KONU {topic.number}
              </span>
              <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
                {topic.examWeight}
              </span>
              {!topic.ready && (
                <span className="rounded-md bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-xs text-amber-300">
                  Motor Hazır — İçerik Sonraki Fazda
                </span>
              )}
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-100">{topic.title}</h2>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-300">{topic.overview}</p>
          </div>
        </div>

        <div className="relative z-10 mt-4 flex flex-wrap gap-2 border-t border-slate-800/80 pt-3">
          {(
            [
              ['learn', 'Konu + Canlı Sim + Kod', BookOpen, topic.concepts.length],
              ['exam', 'Çıkmış Sorular', FileQuestion, filteredExams.length],
              ['codes', 'Kodlar', Code2, topicCodes.length],
            ] as [TabKey, string, React.ElementType, number][]
          ).map(([key, label, Icon, count]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                tab === key
                  ? 'theme-tab-active'
                  : 'border border-slate-800 bg-slate-950/70 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
              <span className="rounded-full bg-black/25 px-1.5 py-0.5 text-[10px]">{count}</span>
            </button>
          ))}
        </div>
      </div>

      {tab === 'learn' && (
        <div className="space-y-5">
          {/* Pinpoint Concept Focus Bar */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 sm:p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold theme-accent-text">
                <Target className="h-4 w-4 shrink-0" />
                <span>Nokta Atışı Kavram Odağı</span>
              </div>
              <span className="text-[11px] text-slate-400">
                {focusedConceptId === 'ALL'
                  ? `Tüm kavramlar gösteriliyor (${topic.concepts.length})`
                  : `Odak Modu: ${focusedIdx + 1}/${topic.concepts.length}`}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setFocusedConceptId('ALL')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  focusedConceptId === 'ALL'
                    ? 'theme-tab-active'
                    : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Tümü</span>
                <span className="rounded-full bg-black/25 px-1.5 text-[10px] font-mono">
                  {topic.concepts.length}
                </span>
              </button>

              {topic.concepts.map((c, ci) => {
                const isFocused = focusedConceptId === c.id;
                const label = getConceptShortLabel(c.title, c.focusLabel);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setFocusedConceptId(isFocused ? 'ALL' : c.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      isFocused
                        ? 'theme-tab-active'
                        : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-[10px] opacity-75">{ci + 1}.</span>
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {visibleConcepts.map((c) => (
            <section key={c.id} className="rounded-xl border border-slate-800 ornate-card p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <h3 className="text-base sm:text-lg font-bold theme-accent-text">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200 whitespace-pre-line">{c.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setFocusedConceptId((prev) => (prev === c.id ? 'ALL' : c.id))
                  }
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer shrink-0 ${
                    focusedConceptId === c.id
                      ? 'theme-pill'
                      : 'border-slate-700 bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Target className="h-3 w-3" />
                  {focusedConceptId === c.id ? 'Tümünü Göster' : 'Odaklan'}
                </button>
              </div>

              {c.analogy && (
                <div className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-300 mb-1">
                    <Lightbulb className="h-4 w-4 text-indigo-400" />
                    Sezgi & Gerçek Hayat Benzetmesi
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-indigo-100/90 whitespace-pre-line">
                    {c.analogy}
                  </p>
                </div>
              )}

              {c.glossary && c.glossary.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Temel Kavramlar & Terimler
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {c.glossary.map((item, gi) => (
                      <div key={gi} className="rounded-lg border border-slate-800 bg-slate-950/70 p-3">
                        <div className="text-xs font-bold text-sky-300">{item.term}</div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.def}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {c.howItWorks && c.howItWorks.length > 0 && (
                <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300 mb-2">
                    <Compass className="h-4 w-4 text-emerald-400" />
                    Adım Adım Çalışma Mantığı
                  </div>
                  <ol className="space-y-1.5 text-xs sm:text-sm text-slate-200 list-decimal pl-5 leading-relaxed">
                    {c.howItWorks.map((step, si) => (
                      <li key={si}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}

              {c.keyPoints && c.keyPoints.length > 0 && (
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-5 leading-relaxed">
                  {c.keyPoints.map((kp, i) => (
                    <li key={i}>{kp}</li>
                  ))}
                </ul>
              )}

              {c.table && <DataTable table={c.table} />}

              {c.workedExample && (
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Çözümlü Örnek — {c.workedExample.title}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                    {c.workedExample.scenario}
                  </p>
                  {c.workedExample.table && <DataTable table={c.workedExample.table} />}
                  <div className="rounded-md bg-slate-950/70 border border-emerald-500/20 px-3 py-2 text-xs text-emerald-200 leading-relaxed whitespace-pre-line">
                    <span className="font-bold">Sonuç: </span>
                    {c.workedExample.conclusion}
                  </div>
                </div>
              )}

              {c.sim && (
                <div className="space-y-1.5">
                  {c.sim.title && <div className="text-xs font-bold theme-accent-text">{c.sim.title}</div>}
                  <SimRouter config={c.sim} />
                </div>
              )}

              {c.sims && c.sims.length > 0 && (
                <div className="space-y-4">
                  {c.sims.map((simCfg, si) => (
                    <div key={`${c.id}-sim-${si}`} className="space-y-1.5">
                      {simCfg.title && <div className="text-xs font-bold theme-accent-text">{simCfg.title}</div>}
                      <SimRouter config={simCfg} />
                    </div>
                  ))}
                </div>
              )}

              <CodeBlock
                codeKey={c.codeKey}
                title={c.codeTitle}
                defaultCode={c.code}
                consoleOutput={c.consoleOutput}
              />

              {c.extraCodes &&
                c.extraCodes.map((ec) => (
                  <CodeBlock
                    key={ec.codeKey}
                    codeKey={ec.codeKey}
                    title={ec.codeTitle}
                    defaultCode={ec.code}
                    consoleOutput={ec.consoleOutput}
                  />
                ))}

              {c.examFocus && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  <div className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-sky-300 mb-1.5">
                      <GraduationCap className="h-4 w-4" />
                      Sınavda Nasıl Çıkar?
                    </div>
                    <ul className="space-y-1 text-xs text-sky-100/90 list-disc pl-4 leading-relaxed">
                      {c.examFocus.patterns.map((pt, pi) => (
                        <li key={pi}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-300 mb-1.5">
                      <AlertTriangle className="h-4 w-4" />
                      Dikkat Edilecek Hata Tuzakları
                    </div>
                    <ul className="space-y-1 text-xs text-rose-100/90 list-disc pl-4 leading-relaxed">
                      {c.examFocus.pitfalls.map((pf, pfi) => (
                        <li key={pfi}>{pf}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </section>
          ))}

          {/* Focus Mode Prev / All / Next Navigation */}
          {focusedConceptId !== 'ALL' && focusedIdx >= 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/80 p-3">
              <button
                type="button"
                disabled={focusedIdx === 0}
                onClick={() => setFocusedConceptId(topic.concepts[focusedIdx - 1].id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {focusedIdx > 0
                  ? `Önceki: ${getConceptShortLabel(
                      topic.concepts[focusedIdx - 1].title,
                      topic.concepts[focusedIdx - 1].focusLabel
                    )}`
                  : 'Önceki Kavram'}
              </button>

              <button
                type="button"
                onClick={() => setFocusedConceptId('ALL')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-800 transition cursor-pointer"
              >
                <Layers className="h-3.5 w-3.5" />
                Tüm Konu Akışına Dön
              </button>

              <button
                type="button"
                disabled={focusedIdx >= topic.concepts.length - 1}
                onClick={() => setFocusedConceptId(topic.concepts[focusedIdx + 1].id)}
                className="inline-flex items-center gap-1.5 rounded-lg theme-tab-active px-3 py-1.5 text-xs font-semibold disabled:opacity-35 disabled:cursor-not-allowed transition cursor-pointer"
              >
                {focusedIdx < topic.concepts.length - 1
                  ? `Sonraki: ${getConceptShortLabel(
                      topic.concepts[focusedIdx + 1].title,
                      topic.concepts[focusedIdx + 1].focusLabel
                    )}`
                  : 'Son Kavram'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {topic.webReferences.length > 0 && (
            <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Teknik Kaynakça (web_kaynak/00_OZET.md)
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {topic.webReferences.map((ref, i) => (
                  <li key={i} className="flex flex-wrap gap-1">
                    <span className="font-semibold text-sky-300">{ref.label}</span>
                    <span className="text-slate-500 font-mono">({ref.url})</span>
                    <span className="text-slate-400">— {ref.note}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {tab === 'exam' && (
        <div className="space-y-5">
          {filteredExams.length === 0 ? (
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-center text-sm text-slate-400">
              {topic.examQuestions.length === 0
                ? 'Bu konunun çıkmış soruları sonraki fazda eklenecektir.'
                : 'Seçili yıl/arama/yıldız filtresine uyan çıkmış soru bulunamadı.'}
            </div>
          ) : (
            filteredExams.map((q) => {
              const isStarred = starredIds.includes(q.id);
              return (
                <article key={q.id} className="rounded-xl border border-slate-800 ornate-card corner-brackets p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="rounded bg-sky-500/20 px-2 py-0.5 font-semibold text-sky-300">
                          {q.examName}
                        </span>
                        <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">{q.questionType}</span>
                        {q.points && (
                          <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300">{q.points}</span>
                        )}
                      </div>
                      <h3 className="mt-1 text-base font-bold text-slate-100">{q.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleStar(q.id)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs transition cursor-pointer ${
                        isStarred
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                          : 'border-slate-700 bg-slate-800 text-slate-400 hover:text-amber-300'
                      }`}
                    >
                      <Star className={`h-3.5 w-3.5 ${isStarred ? 'fill-amber-400' : ''}`} />
                      {isStarred ? 'Yıldızlı' : 'Yıldızla'}
                    </button>
                  </div>

                  <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-3 text-xs sm:text-sm whitespace-pre-line text-slate-200">
                    {q.questionText}
                  </div>

                  <ImageLightbox imageKeys={q.imageKeys} />

                  <div className="rounded-lg border border-sky-500/20 bg-sky-500/5 p-3 space-y-1.5">
                    <div className="text-xs font-bold text-sky-300">1. Ne İsteniyor?</div>
                    <p className="text-xs sm:text-sm text-slate-200 whitespace-pre-line">{q.whatIsAsked}</p>
                    {q.strategy && (
                      <div className="pt-1.5 border-t border-sky-500/15">
                        <span className="text-xs font-bold text-indigo-300">Çözüm Stratejisi: </span>
                        <span className="text-xs sm:text-sm text-indigo-100/90 whitespace-pre-line">{q.strategy}</span>
                      </div>
                    )}
                  </div>

                  {q.steps && q.steps.length > 0 && (
                    <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300 mb-2">
                        <Compass className="h-4 w-4 text-emerald-400" />
                        Adım Adım Çözüm Anlatımı
                      </div>
                      <ol className="space-y-1.5 text-xs sm:text-sm text-slate-200 list-decimal pl-5 leading-relaxed">
                        {q.steps.map((st, si) => (
                          <li key={si} className="whitespace-pre-line">{st}</li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {q.traceTable && (
                    <div>
                      <div className="text-xs font-bold text-slate-300 mb-1">Adım Adım Trace Tablosu</div>
                      <DataTable table={q.traceTable} />
                    </div>
                  )}

                  {q.sim && (
                    <div className="space-y-1.5">
                      {q.sim.title && (
                        <div className="text-xs font-bold text-sky-300">{q.sim.title}</div>
                      )}
                      <SimRouter config={q.sim} />
                    </div>
                  )}

                  {q.sims && q.sims.length > 0 && (
                    <div className="space-y-4">
                      {q.sims.map((simCfg, si) => (
                        <div key={`${q.id}-sim-${si}`} className="space-y-1.5">
                          {simCfg.title && (
                            <div className="text-xs font-bold text-sky-300">{simCfg.title}</div>
                          )}
                          <SimRouter config={simCfg} />
                        </div>
                      ))}
                    </div>
                  )}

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
                      <div>
                        <span className="font-bold">Baskı / Varsayım Notu: </span>
                        {q.controlNote}
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      )}

      {tab === 'codes' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-slate-300">
              Bu konudaki tüm Java kodları kategoriye göre listelenir ({topicCodes.length} kod).
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'concept', 'exam', 'extra'] as const).map((cat) => {
                const count =
                  cat === 'ALL'
                    ? topicCodes.length
                    : topicCodes.filter((c) => c.category === cat).length;
                if (cat !== 'ALL' && count === 0) return null;
                const label = cat === 'ALL' ? 'Tümü' : CODE_CATEGORY_META[cat].label;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCodeCatFilter(cat)}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                      codeCatFilter === cat
                        ? 'bg-sky-600 text-white'
                        : 'border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    <span>{label}</span>
                    <span className="rounded-full bg-black/25 px-1.5 text-[10px]">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredTopicCodes.length === 0 ? (
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 text-center text-sm text-slate-400">
              Filtreye uyan kod bulunamadı.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTopicCodes.map((item) => {
                const meta = CODE_CATEGORY_META[item.category];
                return (
                  <div
                    key={item.codeKey}
                    className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className={`rounded border px-2 py-0.5 font-semibold ${meta.badgeClass}`}>
                        {meta.label}
                      </span>
                      {item.year && (
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-slate-300">
                          {item.year}
                        </span>
                      )}
                      <span className="text-slate-400">{item.contextLabel}</span>
                    </div>
                    <CodeBlock
                      codeKey={item.codeKey}
                      title={item.codeTitle}
                      defaultCode={item.code}
                      consoleOutput={item.consoleOutput}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
