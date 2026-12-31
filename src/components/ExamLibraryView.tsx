import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckSquare,
  Compass,
  Eye,
  EyeOff,
  FileQuestion,
  Filter,
  Info,
  PieChart,
  Search,
  Square,
  Star,
} from 'lucide-react';
import { TableData, TopicData } from '../types';
import {
  ChartSlice,
  collectAllExamItems,
  computeCompletionDistributionSlices,
  computeTopicDistributionSlices,
  getExamYears,
} from '../utils/examLibrary';
import { getTopicTheme, TopicMotif } from '../utils/topicThemes';
import { CodeBlock } from './CodeBlock';
import { ImageLightbox } from './ImageLightbox';
import { SimRouter } from '../engines/SimRouter';

export interface ExamLibraryViewProps {
  topics: TopicData[];
  globalSearch: string;
  globalYearFilter: string;
  starredIds: string[];
  onToggleStar: (id: string) => void;
  solvedExamIds: string[];
  onToggleSolved: (id: string) => void;
  onSelectTopic: (topicId: string) => void;
}

type ChartMode = 'by-topic' | 'completion';
type StatusFilter = 'ALL' | 'SOLVED' | 'UNSOLVED';

const ExamDataTable: React.FC<{ table: TableData }> = ({ table }) => (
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

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeDonutArc(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startDeg: number,
  endDeg: number
): string {
  const sweep = Math.min(endDeg - startDeg, 359.98);
  const actualEnd = startDeg + sweep;
  const p1 = polarToCartesian(cx, cy, rOuter, actualEnd);
  const p2 = polarToCartesian(cx, cy, rOuter, startDeg);
  const p3 = polarToCartesian(cx, cy, rInner, startDeg);
  const p4 = polarToCartesian(cx, cy, rInner, actualEnd);
  const largeArc = sweep > 180 ? 1 : 0;
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 0 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 1 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export const ExamLibraryView: React.FC<ExamLibraryViewProps> = ({
  topics,
  globalSearch,
  globalYearFilter,
  starredIds,
  onToggleStar,
  solvedExamIds,
  onToggleSolved,
  onSelectTopic,
}) => {
  const [chartMode, setChartMode] = useState<ChartMode>('by-topic');
  const [hoveredSliceId, setHoveredSliceId] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [localSearch, setLocalSearch] = useState<string>('');
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  const allItems = useMemo(() => collectAllExamItems(topics), [topics]);
  const years = useMemo(() => getExamYears(allItems), [allItems]);
  const solvedSet = useMemo(() => new Set(solvedExamIds), [solvedExamIds]);

  const yearCounts = useMemo(() => {
    const map: Record<string, number> = { ALL: allItems.length };
    for (const it of allItems) {
      map[it.question.year] = (map[it.question.year] || 0) + 1;
    }
    return map;
  }, [allItems]);

  const topicSlices = useMemo(() => computeTopicDistributionSlices(topics), [topics]);
  const completionData = useMemo(
    () => computeCompletionDistributionSlices(topics, solvedExamIds),
    [topics, solvedExamIds]
  );

  const activeSlices: ChartSlice[] =
    chartMode === 'by-topic' ? topicSlices : completionData.slices;

  const arcSegments = useMemo(() => {
    let cursor = 0;
    return activeSlices.map((sl) => {
      const startDeg = cursor;
      const endDeg = cursor + sl.degrees;
      cursor = endDeg;
      return { slice: sl, startDeg, endDeg };
    });
  }, [activeSlices]);

  const hoveredSlice = useMemo(
    () => activeSlices.find((s) => s.id === hoveredSliceId) || null,
    [activeSlices, hoveredSliceId]
  );

  const effectiveYear = selectedYear !== 'ALL' ? selectedYear : globalYearFilter;
  const effectiveQuery = (localSearch || globalSearch).trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      if (effectiveYear !== 'ALL' && item.question.year !== effectiveYear) return false;
      if (selectedTopicId !== 'ALL' && item.topicId !== selectedTopicId) return false;
      const isSolved = solvedSet.has(item.question.id);
      if (statusFilter === 'SOLVED' && !isSolved) return false;
      if (statusFilter === 'UNSOLVED' && isSolved) return false;
      if (effectiveQuery) {
        const q = item.question;
        const hay = `${item.topicShortTitle} ${q.examName} ${q.title} ${q.questionText} ${q.finalResult} ${q.whatIsAsked}`.toLowerCase();
        if (!hay.includes(effectiveQuery)) return false;
      }
      return true;
    });
  }, [allItems, effectiveYear, selectedTopicId, statusFilter, solvedSet, effectiveQuery]);

  const groupedByTopic = useMemo(() => {
    const map = new Map<string, { topic: TopicData; items: typeof filteredItems }>();
    for (const t of topics) {
      map.set(t.id, { topic: t, items: [] });
    }
    for (const it of filteredItems) {
      map.get(it.topicId)?.items.push(it);
    }
    return Array.from(map.values()).filter((g) => g.items.length > 0);
  }, [topics, filteredItems]);

  const allVisibleOpen =
    filteredItems.length > 0 && filteredItems.every((it) => openSolutions[it.question.id]);

  const toggleAllVisibleSolutions = () => {
    if (allVisibleOpen) {
      setOpenSolutions({});
    } else {
      const next: Record<string, boolean> = { ...openSolutions };
      for (const it of filteredItems) {
        next[it.question.id] = true;
      }
      setOpenSolutions(next);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header + Circular Distribution Diagram */}
      <div className="relative overflow-hidden rounded-xl border border-slate-800 ornate-card corner-brackets p-4 sm:p-5 space-y-5">
        <TopicMotif topicId="exams" />

        <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 rounded-md bg-sky-500/15 border border-sky-500/35 px-2 py-0.5 text-xs font-mono font-bold text-sky-300">
                <FileQuestion className="h-3.5 w-3.5" />
                ÇIKMIŞLAR KÜTÜPHANESİ
              </span>
              <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
                Toplam {allItems.length} Çıkmış Soru • 11 Konu
              </span>
              <span className="rounded-md bg-emerald-500/15 border border-emerald-500/35 px-2 py-0.5 text-xs font-mono font-semibold text-emerald-300">
                Tamamlanan: {completionData.totalSolved}/{completionData.totalExams} (%
                {completionData.overallPercent.toFixed(1)} • {completionData.overallDegrees.toFixed(1)}°)
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-100">
              Konu Sıralı Tüm Çıkmış Sınav Soruları, Simülatörler & Çözümler
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              Konu 01’den Konu 11’e tüm çıkmış sorular, orijinal fotoğraflar, hazır canlı simülatörler ve Java çözümleri tek ekranda. Her soruyu tamamladıkça dairesel grafik anlık güncellenir.
            </p>
          </div>
        </div>

        {/* Circular Diagram Panel */}
        <div className="relative z-10 rounded-xl border border-slate-800/90 bg-slate-950/75 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <PieChart className="h-4 w-4 text-sky-400" />
              <span>Dairesel Çıkmış Dağılım Diyagramı (Yüzde % ve Derece °)</span>
            </div>

            {/* 2 Mode Toggle Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setChartMode('by-topic');
                  setHoveredSliceId(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  chartMode === 'by-topic'
                    ? 'border-sky-400/60 bg-sky-500/20 text-sky-200 shadow-sm'
                    : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {chartMode === 'by-topic' ? (
                  <CheckSquare className="h-3.5 w-3.5 text-sky-300" />
                ) : (
                  <Square className="h-3.5 w-3.5 text-slate-500" />
                )}
                <span>Konulara Göre Çıkmış Dağılımı</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setChartMode('completion');
                  setHoveredSliceId(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  chartMode === 'completion'
                    ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200 shadow-sm'
                    : 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {chartMode === 'completion' ? (
                  <CheckSquare className="h-3.5 w-3.5 text-emerald-300" />
                ) : (
                  <Square className="h-3.5 w-3.5 text-slate-500" />
                )}
                <span>Çıkmış Tamamlama Dağılımı</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-5 items-center">
            {/* SVG Donut Chart */}
            <div className="flex flex-col items-center justify-center">
              <svg viewBox="0 0 220 220" className="w-52 h-52 sm:w-56 sm:h-56 overflow-visible">
                <circle
                  cx="110"
                  cy="110"
                  r="82"
                  fill="none"
                  stroke="#1e293b"
                  strokeWidth="30"
                />
                {arcSegments.map(({ slice, startDeg, endDeg }) => {
                  if (endDeg - startDeg < 0.05) return null;
                  const isHovered = hoveredSliceId === slice.id;
                  const isSelected =
                    slice.topicId && selectedTopicId !== 'ALL' && selectedTopicId === slice.topicId;
                  const rOuter = isHovered || isSelected ? 99 : 95;
                  const rInner = 62;
                  return (
                    <path
                      key={slice.id}
                      d={describeDonutArc(110, 110, rOuter, rInner, startDeg, endDeg)}
                      fill={slice.color}
                      stroke="#020617"
                      strokeWidth="1.5"
                      className="transition-all duration-150 cursor-pointer"
                      opacity={hoveredSliceId && !isHovered ? 0.55 : 0.95}
                      onMouseEnter={() => setHoveredSliceId(slice.id)}
                      onMouseLeave={() => setHoveredSliceId(null)}
                      onClick={() => {
                        if (slice.topicId) {
                          setSelectedTopicId((prev) =>
                            prev === slice.topicId ? 'ALL' : slice.topicId!
                          );
                        }
                      }}
                    />
                  );
                })}

                {/* Center Readout */}
                {hoveredSlice ? (
                  <>
                    <text
                      x="110"
                      y="98"
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="16"
                      fontWeight="bold"
                      fontFamily="ui-monospace, monospace"
                    >
                      %{hoveredSlice.percent.toFixed(1)}
                    </text>
                    <text
                      x="110"
                      y="116"
                      textAnchor="middle"
                      fill="#38bdf8"
                      fontSize="12"
                      fontWeight="bold"
                      fontFamily="ui-monospace, monospace"
                    >
                      {hoveredSlice.degrees.toFixed(1)}°
                    </text>
                    <text
                      x="110"
                      y="132"
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="10"
                    >
                      {hoveredSlice.count} soru
                    </text>
                  </>
                ) : chartMode === 'by-topic' ? (
                  <>
                    <text
                      x="110"
                      y="102"
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="20"
                      fontWeight="bold"
                      fontFamily="ui-monospace, monospace"
                    >
                      {allItems.length}
                    </text>
                    <text x="110" y="119" textAnchor="middle" fill="#94a3b8" fontSize="10.5">
                      Çıkmış Soru
                    </text>
                    <text
                      x="110"
                      y="134"
                      textAnchor="middle"
                      fill="#38bdf8"
                      fontSize="10"
                      fontFamily="ui-monospace, monospace"
                    >
                      %100 • 360°
                    </text>
                  </>
                ) : (
                  <>
                    <text
                      x="110"
                      y="99"
                      textAnchor="middle"
                      fill="#34d399"
                      fontSize="17"
                      fontWeight="bold"
                      fontFamily="ui-monospace, monospace"
                    >
                      %{completionData.overallPercent.toFixed(1)}
                    </text>
                    <text
                      x="110"
                      y="117"
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="12"
                      fontWeight="bold"
                      fontFamily="ui-monospace, monospace"
                    >
                      {completionData.overallDegrees.toFixed(1)}° / 360°
                    </text>
                    <text x="110" y="133" textAnchor="middle" fill="#94a3b8" fontSize="10">
                      {completionData.totalSolved}/{completionData.totalExams} çözüldü
                    </text>
                  </>
                )}
              </svg>
              <span className="text-[11px] text-slate-400 text-center">
                Dilime tıklayarak o konuya filtreleyebilirsin
              </span>
            </div>

            {/* Interactive Legend with % and ° */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
              {chartMode === 'by-topic'
                ? topicSlices.map((sl) => {
                    const isSel = selectedTopicId === sl.topicId;
                    return (
                      <button
                        key={sl.id}
                        type="button"
                        onMouseEnter={() => setHoveredSliceId(sl.id)}
                        onMouseLeave={() => setHoveredSliceId(null)}
                        onClick={() =>
                          setSelectedTopicId((prev) => (prev === sl.topicId ? 'ALL' : sl.topicId!))
                        }
                        className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left transition cursor-pointer ${
                          isSel
                            ? 'border-sky-400/60 bg-sky-500/15 text-slate-100'
                            : 'border-slate-800/80 bg-slate-900/50 text-slate-300 hover:bg-slate-800/70'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="h-2.5 w-2.5 rounded-sm shrink-0"
                            style={{ backgroundColor: sl.color }}
                          />
                          <span className="truncate font-medium">{sl.shortLabel}</span>
                        </div>
                        <div className="flex items-center gap-1.5 font-mono text-[11px] shrink-0">
                          <span className="text-slate-200 font-semibold">{sl.count}</span>
                          <span className="text-sky-300">%{sl.percent.toFixed(1)}</span>
                          <span className="text-slate-400">{sl.degrees.toFixed(1)}°</span>
                        </div>
                      </button>
                    );
                  })
                : completionData.perTopic.map((pt) => {
                    const isSel = selectedTopicId === pt.topicId;
                    return (
                      <button
                        key={pt.topicId}
                        type="button"
                        onMouseEnter={() => setHoveredSliceId(`solved-${pt.topicId}`)}
                        onMouseLeave={() => setHoveredSliceId(null)}
                        onClick={() =>
                          setSelectedTopicId((prev) => (prev === pt.topicId ? 'ALL' : pt.topicId))
                        }
                        className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left transition cursor-pointer ${
                          isSel
                            ? 'border-emerald-400/60 bg-emerald-500/15 text-slate-100'
                            : 'border-slate-800/80 bg-slate-900/50 text-slate-300 hover:bg-slate-800/70'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="h-2.5 w-2.5 rounded-sm shrink-0"
                            style={{
                              backgroundColor: pt.solved > 0 ? pt.color : '#334155',
                            }}
                          />
                          <span className="truncate font-medium">
                            {pt.number} {pt.shortTitle}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 font-mono text-[11px] shrink-0">
                          <span className={pt.solved === pt.total ? 'text-emerald-300 font-bold' : 'text-slate-200'}>
                            {pt.solved}/{pt.total}
                          </span>
                          <span className="text-emerald-300">%{pt.percentOfTopic.toFixed(0)}</span>
                          <span className="text-slate-400">{pt.degreesOfTotal.toFixed(1)}°</span>
                        </div>
                      </button>
                    );
                  })}
            </div>
          </div>
        </div>

        {/* Year Filter Pills */}
        <div className="relative z-10 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-3">
          {(['ALL', ...years] as string[]).map((yr) => {
            const active = effectiveYear === yr;
            return (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedYear(yr)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'border border-slate-800 bg-slate-950/70 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>{yr === 'ALL' ? 'Tüm Yıllar' : yr}</span>
                <span className="rounded-full bg-black/25 px-1.5 py-0.5 text-[10px] font-mono">
                  {yearCounts[yr] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Topic + Status + Search + Expand All */}
        <div className="relative z-10 flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-slate-400" />
            <select
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              aria-label="Konu Filtresi"
              className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
            >
              <option value="ALL">Tüm Konular (11)</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  Konu {t.number} — {t.shortTitle} ({t.examQuestions.length})
                </option>
              ))}
            </select>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            aria-label="Tamamlama Filtresi"
            className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
          >
            <option value="ALL">Tüm Sorular ({allItems.length})</option>
            <option value="SOLVED">Tamamlananlar ({completionData.totalSolved})</option>
            <option value="UNSOLVED">
              Kalanlar ({completionData.totalExams - completionData.totalSolved})
            </option>
          </select>

          <div className="relative flex-1 min-w-[200px]">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Sınav adı, soru metni veya çözümde ara..."
              className="w-full rounded-lg border border-slate-800 bg-slate-950 pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={toggleAllVisibleSolutions}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition cursor-pointer"
          >
            {allVisibleOpen ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {allVisibleOpen ? 'Tüm Çözümleri Gizle' : 'Tüm Çözümleri Aç'}
          </button>

          <span className="text-xs font-mono text-slate-400">
            Gösterilen: {filteredItems.length} / {allItems.length}
          </span>
        </div>
      </div>

      {/* Topic-by-Topic Grouped Exam Questions */}
      {groupedByTopic.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-8 text-center text-sm text-slate-400">
          Seçilen yıl, konu veya arama filtresine uyan çıkmış soru bulunamadı.
        </div>
      ) : (
        groupedByTopic.map(({ topic, items }) => {
          const tTheme = getTopicTheme(topic.id);
          const solvedInGroup = items.filter((it) => solvedSet.has(it.question.id)).length;
          return (
            <section
              key={topic.id}
              className="rounded-xl border border-slate-800 ornate-card p-4 sm:p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    style={{
                      backgroundColor: tTheme.soft,
                      borderColor: tTheme.border,
                      color: tTheme.accent,
                    }}
                    className="rounded-md border px-2 py-0.5 text-xs font-mono font-bold"
                  >
                    KONU {topic.number}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-100">
                    {topic.shortTitle}
                  </h3>
                  <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] font-mono text-slate-300">
                    {items.length} soru
                  </span>
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[11px] font-mono text-emerald-300">
                    {solvedInGroup}/{items.length} tamamlandı
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectTopic(topic.id)}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-sky-300 hover:bg-slate-700 transition cursor-pointer"
                >
                  Konuya Git
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="space-y-4">
                {items.map(({ question: q }) => {
                  const isSolved = solvedSet.has(q.id);
                  const isStarred = starredIds.includes(q.id);
                  const isOpen = Boolean(openSolutions[q.id]);
                  return (
                    <article
                      key={q.id}
                      className={`rounded-xl border p-4 sm:p-5 space-y-3.5 transition ${
                        isSolved
                          ? 'border-emerald-500/35 bg-emerald-950/15'
                          : 'border-slate-800 bg-slate-950/65'
                      }`}
                    >
                      {/* Question Header with Tamamlandı + Konuya Git + Yıldızla */}
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px] mb-1">
                            <span className="rounded bg-sky-500/20 px-2 py-0.5 font-semibold text-sky-300">
                              {q.examName}
                            </span>
                            <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
                              {q.questionType}
                            </span>
                            {q.points && (
                              <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                                {q.points}
                              </span>
                            )}
                          </div>
                          <h4 className="text-sm sm:text-base font-bold text-slate-100">
                            {q.title}
                          </h4>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onToggleSolved(q.id)}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                              isSolved
                                ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                                : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-200'
                            }`}
                            title="Bu çıkmış soruyu tamamlandı olarak işaretle"
                          >
                            {isSolved ? (
                              <CheckSquare className="h-3.5 w-3.5 text-emerald-300" />
                            ) : (
                              <Square className="h-3.5 w-3.5 text-slate-400" />
                            )}
                            {isSolved ? 'Tamamlandı' : 'Tamamla'}
                          </button>

                          <button
                            type="button"
                            onClick={() => onSelectTopic(topic.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-sky-300 hover:bg-slate-700 transition cursor-pointer"
                          >
                            Konuya Git
                            <ArrowRight className="h-3 w-3" />
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleStar(q.id)}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs transition cursor-pointer ${
                              isStarred
                                ? 'border-amber-400/50 bg-amber-500/20 text-amber-300'
                                : 'border-slate-700 bg-slate-800 text-slate-400 hover:text-amber-300'
                            }`}
                          >
                            <Star className={`h-3.5 w-3.5 ${isStarred ? 'fill-amber-400' : ''}`} />
                            {isStarred ? 'Yıldızlı' : 'Yıldızla'}
                          </button>
                        </div>
                      </div>

                      {/* Question Text */}
                      <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3 text-xs sm:text-sm whitespace-pre-line leading-relaxed text-slate-200">
                        {q.questionText}
                      </div>

                      {/* Original Exam Photo */}
                      <ImageLightbox imageKeys={q.imageKeys} />

                      {/* Toggle Full Solution / Sim / Code */}
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenSolutions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                          }
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                            isOpen
                              ? 'border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                              : 'border border-sky-500/40 bg-sky-500/15 text-sky-200 hover:bg-sky-500/25'
                          }`}
                        >
                          {isOpen ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                          {isOpen
                            ? 'Çözümü, Simülatörü ve Kodu Gizle'
                            : 'Çözümü, Simülatörü ve Kodu Göster'}
                        </button>
                      </div>

                      {/* Full Solution Body */}
                      {isOpen && (
                        <div className="space-y-3.5 pt-2 border-t border-slate-800/80">
                          <div className="rounded-lg border border-sky-500/20 bg-sky-500/5 p-3 space-y-1.5">
                            <div className="text-xs font-bold text-sky-300">1. Ne İsteniyor?</div>
                            <p className="text-xs sm:text-sm text-slate-200 whitespace-pre-line">
                              {q.whatIsAsked}
                            </p>
                            {q.strategy && (
                              <div className="pt-1.5 border-t border-sky-500/15">
                                <span className="text-xs font-bold text-indigo-300">
                                  Çözüm Stratejisi:{' '}
                                </span>
                                <span className="text-xs sm:text-sm text-indigo-100/90 whitespace-pre-line">
                                  {q.strategy}
                                </span>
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
                                  <li key={si} className="whitespace-pre-line">
                                    {st}
                                  </li>
                                ))}
                              </ol>
                            </div>
                          )}

                          {q.traceTable && (
                            <div>
                              <div className="text-xs font-bold text-slate-300 mb-1">
                                Adım Adım Trace Tablosu
                              </div>
                              <ExamDataTable table={q.traceTable} />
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
                                <div key={`${q.id}-exsim-${si}`} className="space-y-1.5">
                                  {simCfg.title && (
                                    <div className="text-xs font-bold text-sky-300">
                                      {simCfg.title}
                                    </div>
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
                              <div className="text-xs font-bold text-emerald-300 mb-1">
                                Net Sonuç
                              </div>
                              <p className="text-xs whitespace-pre-line text-emerald-100/90">
                                {q.finalResult}
                              </p>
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
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
};
