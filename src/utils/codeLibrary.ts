import { CodeCategory, CollectedCodeItem, TopicData } from '../types';

export const CODE_CATEGORY_META: Record<
  CodeCategory,
  { label: string; badgeClass: string }
> = {
  concept: {
    label: 'Konu & Lab Kodu',
    badgeClass: 'bg-sky-500/15 border-sky-500/35 text-sky-300',
  },
  exam: {
    label: 'Çıkmış Sınav Kodu',
    badgeClass: 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300',
  },
  extra: {
    label: 'Ek / Yardımcı Kod',
    badgeClass: 'bg-indigo-500/15 border-indigo-500/35 text-indigo-300',
  },
  predicted: {
    label: 'Tahmini Soru Kodu',
    badgeClass: 'bg-amber-500/15 border-amber-500/35 text-amber-300',
  },
};

export function collectTopicCodes(topic: TopicData): CollectedCodeItem[] {
  const items: CollectedCodeItem[] = [];
  const seen = new Set<string>();

  const pushUnique = (item: CollectedCodeItem) => {
    if (seen.has(item.codeKey)) return;
    seen.add(item.codeKey);
    items.push(item);
  };

  for (const c of topic.concepts) {
    if (c.code && c.codeKey) {
      pushUnique({
        codeKey: c.codeKey,
        codeTitle: c.codeTitle,
        code: c.code,
        consoleOutput: c.consoleOutput,
        category: 'concept',
        topicId: topic.id,
        topicNumber: topic.number,
        topicShortTitle: topic.shortTitle,
        contextLabel: c.title,
      });
    }
    if (c.extraCodes) {
      for (const ec of c.extraCodes) {
        if (ec.code && ec.codeKey) {
          pushUnique({
            codeKey: ec.codeKey,
            codeTitle: ec.codeTitle,
            code: ec.code,
            consoleOutput: ec.consoleOutput,
            category: 'extra',
            topicId: topic.id,
            topicNumber: topic.number,
            topicShortTitle: topic.shortTitle,
            contextLabel: c.title,
          });
        }
      }
    }
  }

  for (const q of topic.examQuestions) {
    if (q.code && q.codeKey) {
      pushUnique({
        codeKey: q.codeKey,
        codeTitle: q.codeTitle || q.title,
        code: q.code,
        consoleOutput: q.consoleOutput,
        category: 'exam',
        topicId: topic.id,
        topicNumber: topic.number,
        topicShortTitle: topic.shortTitle,
        contextLabel: `${q.examName} — ${q.title}`,
        year: q.year,
      });
    }
  }

  for (const p of topic.predictedQuestions) {
    if (p.code && p.codeKey) {
      pushUnique({
        codeKey: p.codeKey,
        codeTitle: p.codeTitle || p.title,
        code: p.code,
        category: 'predicted',
        topicId: topic.id,
        topicNumber: topic.number,
        topicShortTitle: topic.shortTitle,
        contextLabel: p.title,
      });
    }
  }

  return items;
}

export function collectAllCodes(topics: TopicData[]): CollectedCodeItem[] {
  const all: CollectedCodeItem[] = [];
  for (const t of topics) {
    all.push(...collectTopicCodes(t));
  }
  return all;
}
