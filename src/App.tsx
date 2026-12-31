import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  FileQuestion,
  Menu,
  Search,
  Shuffle,
  Star,
  X,
} from 'lucide-react';
import { TOPICS } from './data/topics';
import { TopicView } from './components/TopicView';
import { CodeLibraryView } from './components/CodeLibraryView';
import { ExamLibraryView } from './components/ExamLibraryView';
import { RandomExamModal } from './components/RandomExamModal';
import { StarredQuestionsModal } from './components/StarredQuestionsModal';
import { collectAllCodes } from './utils/codeLibrary';
import { EXAM_IMAGE_COUNT } from './generated/examImages';
import { safeGetJson, safeSetJson } from './utils/storage';
import { getTopicCssVars, getTopicTheme } from './utils/topicThemes';
import {
  collectAllExamEntries,
  drawNextFromDeck,
  loadOrInitDeck,
  RandomDeckState,
  resetAndShuffleDeck,
} from './utils/randomQuiz';

const YEARS = ['ALL', '2026', '2025', '2024', '2023', '2022', '2021', '2019', '2018'];

function getInitialTopicId(): string {
  try {
    const hash = window.location.hash.replace(/^#\/?/, '');
    if (hash === 'codes') {
      return 'codes';
    }
    if (hash === 'exams') {
      return 'exams';
    }
    if (hash && TOPICS.some((t) => t.id === hash)) {
      return hash;
    }
  } catch {
    // ignore
  }
  return '01-asymptotic-arrays';
}

export const App: React.FC = () => {
  const [activeTopicId, setActiveTopicId] = useState<string>(getInitialTopicId);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [yearFilter, setYearFilter] = useState<string>('ALL');
  const [starredModalOpen, setStarredModalOpen] = useState<boolean>(false);
  const [starredIds, setStarredIds] = useState<string[]>(() =>
    safeGetJson<string[]>('starred_ids', [])
  );
  const [solvedExamIds, setSolvedExamIds] = useState<string[]>(() =>
    safeGetJson<string[]>('solved_exam_ids', [])
  );

  const allExamEntries = useMemo(() => collectAllExamEntries(TOPICS), []);
  const allExamIds = useMemo(() => allExamEntries.map((e) => e.question.id), [allExamEntries]);
  const examEntryMap = useMemo(
    () => Object.fromEntries(allExamEntries.map((e) => [e.question.id, e])),
    [allExamEntries]
  );

  const [randomDeck, setRandomDeck] = useState<RandomDeckState>(() => loadOrInitDeck(allExamIds));
  const [randomModalOpen, setRandomModalOpen] = useState<boolean>(false);

  const handleOpenRandomExam = () => {
    if (!randomDeck.currentId && randomDeck.seenIds.length < allExamIds.length) {
      setRandomDeck((prev) => drawNextFromDeck(prev, allExamIds));
    }
    setRandomModalOpen(true);
  };

  const handleNextRandomExam = () => {
    setRandomDeck((prev) => drawNextFromDeck(prev, allExamIds));
  };

  const handleResetRandomDeck = () => {
    setRandomDeck(resetAndShuffleDeck(allExamIds));
  };

  const currentRandomEntry = randomDeck.currentId ? examEntryMap[randomDeck.currentId] || null : null;

  useEffect(() => {
    try {
      window.location.hash = activeTopicId;
    } catch {
      // ignore in restricted file:// contexts
    }
  }, [activeTopicId]);

  const activeTopic = useMemo(
    () => TOPICS.find((t) => t.id === activeTopicId) || TOPICS[0],
    [activeTopicId]
  );
  const isCodeLibrary = activeTopicId === 'codes';
  const isExamLibrary = activeTopicId === 'exams';
  const totalCodeCount = useMemo(() => collectAllCodes(TOPICS).length, []);
  const totalExamCount = allExamIds.length;

  const toggleStar = (id: string) => {
    setStarredIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      safeSetJson('starred_ids', next);
      return next;
    });
  };

  const toggleSolvedExam = (id: string) => {
    setSolvedExamIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      safeSetJson('solved_exam_ids', next);
      return next;
    });
  };

  const filteredSidebarTopics = TOPICS.filter((t) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      t.title.toLowerCase().includes(q) ||
      t.shortTitle.toLowerCase().includes(q) ||
      t.overview.toLowerCase().includes(q)
    );
  });

  const SidebarContent = (
    <div className="flex h-full flex-col portal-sidebar border-r border-slate-800/90">
      <div className="p-4 border-b border-slate-800/80">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-sm font-bold theme-accent-text">BMÜ-221 Veri Yapıları</h1>
            <p className="text-[11px] text-slate-400">Çevrimdışı Çalışma Portalı ({EXAM_IMAGE_COUNT} Fotoğraf)</p>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden rounded p-1 text-slate-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-2 space-y-1">
        <button
          type="button"
          onClick={() => {
            setActiveTopicId('codes');
            setMobileMenuOpen(false);
          }}
          className={`w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition cursor-pointer mb-1.5 ${
            isCodeLibrary
              ? 'bg-emerald-600/20 border border-emerald-500/40 text-emerald-200 font-semibold'
              : 'border border-slate-800 bg-slate-900/70 text-emerald-300 hover:bg-slate-900'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Code2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">Kodlar Kütüphanesi</span>
          </div>
          <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-mono text-emerald-300 shrink-0">
            {totalCodeCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTopicId('exams');
            setMobileMenuOpen(false);
          }}
          className={`w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition cursor-pointer mb-2 ${
            isExamLibrary
              ? 'bg-sky-600/20 border border-sky-500/40 text-sky-200 font-semibold'
              : 'border border-slate-800 bg-slate-900/70 text-sky-300 hover:bg-slate-900'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <FileQuestion className="h-3.5 w-3.5 text-sky-400 shrink-0" />
            <span className="truncate">Çıkmışlar Kütüphanesi</span>
          </div>
          <span className="rounded-full bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-mono text-sky-300 shrink-0">
            {solvedExamIds.length}/{totalExamCount}
          </span>
        </button>

        {filteredSidebarTopics.map((t) => {
          const isActive = !isCodeLibrary && !isExamLibrary && t.id === activeTopic.id;
          const tTheme = getTopicTheme(t.id);
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveTopicId(t.id);
                setMobileMenuOpen(false);
              }}
              style={
                isActive
                  ? {
                      backgroundColor: tTheme.soft,
                      borderColor: tTheme.border,
                      color: '#f8fafc',
                    }
                  : undefined
              }
              className={`w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition cursor-pointer ${
                isActive
                  ? 'border font-semibold shadow-sm'
                  : 'border border-transparent text-slate-300 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: tTheme.accent }}
                />
                <span className="font-mono text-[11px] text-slate-400">{t.number}</span>
                <span className="truncate">{t.shortTitle}</span>
              </div>
            </button>
          );
        })}
      </nav>
    </div>
  );

  const activeCssVars = useMemo(
    () => getTopicCssVars(isCodeLibrary ? 'codes' : isExamLibrary ? 'exams' : activeTopic.id),
    [isCodeLibrary, isExamLibrary, activeTopic.id]
  );

  return (
    <div style={activeCssVars} className="flex min-h-screen portal-canvas text-slate-100">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-200 ${
          sidebarOpen ? 'w-72' : 'w-0 overflow-hidden'
        }`}
      >
        <div className="sticky top-0 h-screen w-72">{SidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="w-72 max-w-[85vw] h-full shadow-2xl">{SidebarContent}</div>
          <div className="flex-1 bg-black/60" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/90 backdrop-blur px-3 sm:px-5 py-2.5">
          <div className="flex flex-wrap items-center gap-2 justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden rounded-md border border-slate-800 bg-slate-900 p-1.5 text-slate-300"
                aria-label="Menüyü Aç"
              >
                <Menu className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSidebarOpen((o) => !o)}
                className="hidden lg:inline-flex items-center justify-center rounded-md border border-slate-800 bg-slate-900 p-1.5 text-slate-300 hover:text-white cursor-pointer"
                title={sidebarOpen ? 'Menüyü Daralt' : 'Menüyü Genişlet'}
              >
                {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>

              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Konu veya soru ara..."
                  className="w-44 sm:w-64 rounded-lg border border-slate-800 bg-slate-900 pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Center: Random Exam Quiz Button */}
            <button
              type="button"
              onClick={handleOpenRandomExam}
              className="inline-flex items-center gap-2 rounded-lg theme-pill px-3 py-1.5 text-xs font-semibold hover:brightness-110 transition cursor-pointer shadow-sm"
              title="Tüm yıllar ve konulardan tekrarsız rastgele çıkmış soru çek"
            >
              <Shuffle className="h-3.5 w-3.5 shrink-0" />
              <span>Rastgele Çıkmış</span>
              <span className="rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-mono">
                {randomDeck.seenIds.length}/{allExamIds.length}
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                aria-label="Yıl Filtresi"
                className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y === 'ALL' ? 'Tüm Yıllar' : `${y} Sınavları`}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setStarredModalOpen(true)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                  starredIds.length > 0
                    ? 'border-amber-400/50 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
                    : 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800'
                }`}
                title="Tüm konulardan yıldızladığın soruları aç"
              >
                <Star className={`h-3.5 w-3.5 ${starredIds.length > 0 ? 'fill-amber-400' : ''}`} />
                Yıldızlılar ({starredIds.length})
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-3 sm:p-6 max-w-5xl w-full mx-auto">
          {isCodeLibrary ? (
            <CodeLibraryView
              topics={TOPICS}
              globalSearch={searchQuery}
              onSelectTopic={(id) => setActiveTopicId(id)}
            />
          ) : isExamLibrary ? (
            <ExamLibraryView
              topics={TOPICS}
              globalSearch={searchQuery}
              globalYearFilter={yearFilter}
              starredIds={starredIds}
              onToggleStar={toggleStar}
              solvedExamIds={solvedExamIds}
              onToggleSolved={toggleSolvedExam}
              onSelectTopic={(id) => setActiveTopicId(id)}
            />
          ) : (
            <TopicView
              key={activeTopic.id}
              topic={activeTopic}
              starredIds={starredIds}
              onToggleStar={toggleStar}
              yearFilter={yearFilter}
              onlyStarred={false}
              searchQuery={searchQuery}
            />
          )}
        </main>
      </div>

      <RandomExamModal
        isOpen={randomModalOpen}
        entry={currentRandomEntry}
        seenCount={randomDeck.seenIds.length}
        totalCount={allExamIds.length}
        isStarred={currentRandomEntry ? starredIds.includes(currentRandomEntry.question.id) : false}
        onToggleStar={toggleStar}
        onNext={handleNextRandomExam}
        onResetDeck={handleResetRandomDeck}
        onGoToTopic={(id) => setActiveTopicId(id)}
        onClose={() => setRandomModalOpen(false)}
      />

      <StarredQuestionsModal
        isOpen={starredModalOpen}
        topics={TOPICS}
        starredIds={starredIds}
        onToggleStar={toggleStar}
        onGoToTopic={(id) => setActiveTopicId(id)}
        onClose={() => setStarredModalOpen(false)}
      />
    </div>
  );
};
