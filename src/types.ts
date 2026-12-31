export type SimType =
  | 'array-search'
  | 'linked-list'
  | 'stack-expr'
  | 'queue'
  | 'hash'
  | 'tree'
  | 'heap-sort'
  | 'sorting'
  | 'graph';

export interface SimConfig {
  engine: SimType;
  defaultMode?: string;
  defaultInput?: string;
  title?: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface ExtraCodeExample {
  codeKey: string;
  codeTitle: string;
  code: string;
  consoleOutput?: string;
}

export interface WorkedExample {
  title: string;
  scenario: string;
  table?: TableData;
  conclusion: string;
}

export interface ConceptBlock {
  id: string;
  focusLabel?: string;
  title: string;
  summary: string;
  analogy?: string;
  glossary?: { term: string; def: string }[];
  howItWorks?: string[];
  keyPoints?: string[];
  table?: TableData;
  workedExample?: WorkedExample;
  sim?: SimConfig;
  sims?: SimConfig[];
  codeKey: string;
  codeTitle: string;
  code: string;
  consoleOutput?: string;
  extraCodes?: ExtraCodeExample[];
  examFocus?: {
    patterns: string[];
    pitfalls: string[];
  };
}

export interface ExamQuestion {
  id: string;
  year: string;
  examName: string;
  title: string;
  points?: string;
  questionType: string;
  imageKeys: string[];
  questionText: string;
  whatIsAsked: string;
  strategy?: string;
  traceTable?: TableData;
  steps?: string[];
  sim?: SimConfig;
  sims?: SimConfig[];
  codeKey?: string;
  codeTitle?: string;
  code?: string;
  consoleOutput?: string;
  finalResult: string;
  pitfall: string;
  controlNote?: string;
}

export type CodeCategory = 'concept' | 'extra' | 'exam' | 'predicted';

export interface CollectedCodeItem {
  codeKey: string;
  codeTitle: string;
  code: string;
  consoleOutput?: string;
  category: CodeCategory;
  topicId: string;
  topicNumber: string;
  topicShortTitle: string;
  contextLabel: string;
  year?: string;
}

export interface PredictedQuestion {
  id: string;
  title: string;
  difficulty: 'Orta' | 'Zor' | 'Sınav Klasik';
  questionText: string;
  solutionSummary: string;
  traceTable?: TableData;
  codeKey?: string;
  codeTitle?: string;
  code?: string;
}

export interface TopicData {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  examWeight: string;
  ready: boolean;
  overview: string;
  concepts: ConceptBlock[];
  webReferences: { label: string; url: string; note: string }[];
  examQuestions: ExamQuestion[];
  predictedQuestions: PredictedQuestion[];
}

export interface SimStep<T = unknown> {
  title: string;
  explanation: string;
  state: T;
}
