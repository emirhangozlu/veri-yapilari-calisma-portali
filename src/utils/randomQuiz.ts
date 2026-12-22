import { ExamQuestion, TopicData } from '../types';
import { safeGetJson, safeSetJson } from './storage';

export interface RandomExamEntry {
  question: ExamQuestion;
  topicId: string;
  topicNumber: string;
  topicShortTitle: string;
}

export interface RandomDeckState {
  seenIds: string[];
  currentId: string | null;
}

const STORAGE_KEY = 'random_exam_deck_v2';

export function collectAllExamEntries(topics: TopicData[]): RandomExamEntry[] {
  const entries: RandomExamEntry[] = [];
  for (const t of topics) {
    for (const q of t.examQuestions) {
      entries.push({
        question: q,
        topicId: t.id,
        topicNumber: t.number,
        topicShortTitle: t.shortTitle,
      });
    }
  }
  return entries;
}

// Cryptographic random integer in [0, max - 1] so every user/session gets a unique order
function cryptoRandomIndex(max: number): number {
  if (max <= 1) return 0;
  try {
    if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint32Array(1);
      const limit = Math.floor(0x100000000 / max) * max;
      let val = 0;
      do {
        window.crypto.getRandomValues(buf);
        val = buf[0];
      } while (val >= limit);
      return val % max;
    }
  } catch {
    // fallback below
  }
  return Math.floor(Math.random() * max);
}

export function loadOrInitDeck(allIds: string[]): RandomDeckState {
  const validSet = new Set(allIds);
  const stored = safeGetJson<RandomDeckState | null>(STORAGE_KEY, null);

  if (!stored || !Array.isArray(stored.seenIds)) {
    const fresh: RandomDeckState = {
      seenIds: [],
      currentId: null,
    };
    safeSetJson(STORAGE_KEY, fresh);
    return fresh;
  }

  const cleanSeen = Array.from(new Set(stored.seenIds.filter((id) => validSet.has(id))));
  const cleanCurrent = stored.currentId && validSet.has(stored.currentId) ? stored.currentId : null;

  const normalized: RandomDeckState = {
    seenIds: cleanSeen,
    currentId: cleanCurrent,
  };
  safeSetJson(STORAGE_KEY, normalized);
  return normalized;
}

export function drawNextFromDeck(state: RandomDeckState, allIds: string[]): RandomDeckState {
  const seenSet = new Set(state.seenIds);
  const unseen = allIds.filter((id) => !seenSet.has(id));

  if (unseen.length === 0) {
    const finished: RandomDeckState = {
      seenIds: state.seenIds,
      currentId: null,
    };
    safeSetJson(STORAGE_KEY, finished);
    return finished;
  }

  const pickedId = unseen[cryptoRandomIndex(unseen.length)];
  const updated: RandomDeckState = {
    seenIds: [...state.seenIds, pickedId],
    currentId: pickedId,
  };
  safeSetJson(STORAGE_KEY, updated);
  return updated;
}

export function resetAndShuffleDeck(allIds: string[]): RandomDeckState {
  const fresh: RandomDeckState = {
    seenIds: [],
    currentId: null,
  };
  return drawNextFromDeck(fresh, allIds);
}
