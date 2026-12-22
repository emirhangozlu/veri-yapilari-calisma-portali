import React, { useMemo, useState } from 'react';
import { ArrowRight, Code2, Filter, Search } from 'lucide-react';
import { CodeCategory, TopicData } from '../types';
import { CODE_CATEGORY_META, collectAllCodes } from '../utils/codeLibrary';
import { CodeBlock } from './CodeBlock';
import { TopicMotif } from '../utils/topicThemes';

interface CodeLibraryViewProps {
  topics: TopicData[];
  globalSearch: string;
  onSelectTopic: (topicId: string) => void;
}

const CATEGORY_ORDER: ('ALL' | CodeCategory)[] = ['ALL', 'concept', 'exam', 'extra', 'predicted'];

export const CodeLibraryView: React.FC<CodeLibraryViewProps> = ({
  topics,
  globalSearch,
  onSelectTopic,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | CodeCategory>('ALL');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('ALL');
  const [localSearch, setLocalSearch] = useState<string>('');

  const allCodes = useMemo(() => collectAllCodes(topics), [topics]);

  const counts = useMemo(() => {
    const map: Record<'ALL' | CodeCategory, number> = {
      ALL: allCodes.length,
      concept: 0,
      exam: 0,
      extra: 0,
      predicted: 0,
    };
    for (const item of allCodes) {
      map[item.category] += 1;
    }
    return map;
  }, [allCodes]);

  const effectiveQuery = (localSearch || globalSearch).trim().toLowerCase();

  const filtered = useMemo(() => {
    return allCodes.filter((item) => {
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;
      if (selectedTopicId !== 'ALL' && item.topicId !== selectedTopicId) return false;
      if (effectiveQuery) {
        const hay = `${item.codeTitle} ${item.contextLabel} ${item.topicShortTitle} ${item.year || ''} ${item.code}`.toLowerCase();
        if (!hay.includes(effectiveQuery)) return false;
      }
      return true;
    });
  }, [allCodes, selectedCategory, selectedTopicId, effectiveQuery]);

  const groupedByTopic = useMemo(() => {
    const map = new Map<string, { topic: TopicData; items: typeof filtered }>();
    for (const t of topics) {
      map.set(t.id, { topic: t, items: [] });
    }
    for (const item of filtered) {
      map.get(item.topicId)?.items.push(item);
    }
    return Array.from(map.values()).filter((g) => g.items.length > 0);
  }, [topics, filtered]);

  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden rounded-xl border border-slate-800 ornate-card corner-brackets p-4 sm:p-5 space-y-4">
        <TopicMotif topicId="codes" />
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-xs font-mono font-bold text-emerald-300">
                <Code2 className="h-3.5 w-3.5" />
                KODLAR KÜTÜPHANESİ
              </span>
              <span className="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
                Toplam {allCodes.length} Java Kodu • java.util.* = 0
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-100">
              Tüm Konuların Kategorili Java Kod Arşivi
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              11 konunun tamamındaki Lab kodları, çıkmış sınav çözümleri ve yardımcı algoritmalar kategori ve konu bazında tek çatı altında.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-slate-800 pt-3">
          {CATEGORY_ORDER.map((cat) => {
            const active = selectedCategory === cat;
            const label = cat === 'ALL' ? 'Tümü' : CODE_CATEGORY_META[cat].label;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'border border-slate-800 bg-slate-950/70 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>{label}</span>
                <span className="rounded-full bg-black/25 px-1.5 py-0.5 text-[10px]">{counts[cat]}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Metot, sınıf veya kod içeriğinde ara (örn: primMST, tersCevir)..."
              className="w-full rounded-lg border border-slate-800 bg-slate-950 pl-8 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="relative flex items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-slate-500 shrink-0" />
            <select
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              aria-label="Konu Filtresi"
              className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-2 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
            >
              <option value="ALL">Tüm Konular (01 – 11)</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.number}. {t.shortTitle}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {groupedByTopic.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-8 text-center text-sm text-slate-400">
          Seçili kategori veya arama kriterine uyan kod bulunamadı.
        </div>
      ) : (
        <div className="space-y-6">
          {groupedByTopic.map(({ topic, items }) => (
            <section
              key={topic.id}
              className="rounded-xl border border-slate-800 ornate-card p-4 sm:p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="rounded bg-sky-500/20 border border-sky-500/30 px-2 py-0.5 text-xs font-mono font-bold text-sky-300">
                    KONU {topic.number}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-100 truncate">
                    {topic.shortTitle}
                  </h3>
                  <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                    {items.length} kod
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectTopic(topic.id)}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-sky-300 hover:bg-slate-700 transition cursor-pointer"
                >
                  Konuya Git
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="space-y-4">
                {items.map((item) => {
                  const meta = CODE_CATEGORY_META[item.category];
                  return (
                    <div key={item.codeKey} className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className={`rounded border px-2 py-0.5 font-semibold ${meta.badgeClass}`}>
                          {meta.label}
                        </span>
                        {item.year && (
                          <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-slate-300">
                            {item.year}
                          </span>
                        )}
                        <span className="text-slate-400 truncate">{item.contextLabel}</span>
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
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
