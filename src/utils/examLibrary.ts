import { ExamQuestion, TopicData } from '../types';
import { getTopicTheme } from './topicThemes';

export interface ExamLibraryItem {
  topicId: string;
  topicNumber: string;
  topicShortTitle: string;
  topicTitle: string;
  question: ExamQuestion;
}

export interface ChartSlice {
  id: string;
  label: string;
  shortLabel: string;
  count: number;
  total: number;
  percent: number;
  degrees: number;
  color: string;
  topicId?: string;
}

export function collectAllExamItems(topics: TopicData[]): ExamLibraryItem[] {
  const list: ExamLibraryItem[] = [];
  for (const t of topics) {
    for (const q of t.examQuestions) {
      list.push({
        topicId: t.id,
        topicNumber: t.number,
        topicShortTitle: t.shortTitle,
        topicTitle: t.title,
        question: q,
      });
    }
  }
  return list;
}

export function getExamYears(items: ExamLibraryItem[]): string[] {
  const set = new Set<string>();
  for (const it of items) {
    if (it.question.year) set.add(it.question.year);
  }
  return Array.from(set).sort((a, b) => Number(b) - Number(a));
}

export function computeTopicDistributionSlices(topics: TopicData[]): ChartSlice[] {
  const total = topics.reduce((sum, t) => sum + t.examQuestions.length, 0);
  if (total === 0) return [];
  return topics.map((t) => {
    const count = t.examQuestions.length;
    const ratio = count / total;
    const theme = getTopicTheme(t.id);
    return {
      id: t.id,
      topicId: t.id,
      label: `Konu ${t.number}: ${t.shortTitle}`,
      shortLabel: `${t.number} ${t.shortTitle}`,
      count,
      total,
      percent: ratio * 100,
      degrees: ratio * 360,
      color: theme.accent,
    };
  });
}

export function computeCompletionDistributionSlices(
  topics: TopicData[],
  solvedIds: string[]
): {
  slices: ChartSlice[];
  totalExams: number;
  totalSolved: number;
  overallPercent: number;
  overallDegrees: number;
  perTopic: {
    topicId: string;
    number: string;
    shortTitle: string;
    solved: number;
    total: number;
    percentOfTopic: number;
    degreesOfTotal: number;
    color: string;
  }[];
} {
  const solvedSet = new Set(solvedIds);
  const totalExams = topics.reduce((sum, t) => sum + t.examQuestions.length, 0);
  let totalSolved = 0;

  const perTopic = topics.map((t) => {
    const total = t.examQuestions.length;
    const solved = t.examQuestions.filter((q) => solvedSet.has(q.id)).length;
    totalSolved += solved;
    const theme = getTopicTheme(t.id);
    return {
      topicId: t.id,
      number: t.number,
      shortTitle: t.shortTitle,
      solved,
      total,
      percentOfTopic: total > 0 ? (solved / total) * 100 : 0,
      degreesOfTotal: totalExams > 0 ? (solved / totalExams) * 360 : 0,
      color: theme.accent,
    };
  });

  const slices: ChartSlice[] = [];
  if (totalExams > 0) {
    for (const pt of perTopic) {
      if (pt.solved > 0) {
        const ratio = pt.solved / totalExams;
        slices.push({
          id: `solved-${pt.topicId}`,
          topicId: pt.topicId,
          label: `Konu ${pt.number}: ${pt.shortTitle} (Çözülen)`,
          shortLabel: `${pt.number} ${pt.shortTitle}`,
          count: pt.solved,
          total: pt.total,
          percent: ratio * 100,
          degrees: ratio * 360,
          color: pt.color,
        });
      }
    }
    const remaining = totalExams - totalSolved;
    if (remaining > 0) {
      const ratio = remaining / totalExams;
      slices.push({
        id: 'remaining',
        label: 'Kalan (Çözülmemiş Sorular)',
        shortLabel: 'Kalan',
        count: remaining,
        total: totalExams,
        percent: ratio * 100,
        degrees: ratio * 360,
        color: '#1e293b',
      });
    }
  }

  const overallRatio = totalExams > 0 ? totalSolved / totalExams : 0;
  return {
    slices,
    totalExams,
    totalSolved,
    overallPercent: overallRatio * 100,
    overallDegrees: overallRatio * 360,
    perTopic,
  };
}
