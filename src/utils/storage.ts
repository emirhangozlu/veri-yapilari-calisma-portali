const STORAGE_PREFIX = 'vy_portal_v2_';

export function safeGetItem(key: string): string | null {
  try {
    return window.localStorage.getItem(STORAGE_PREFIX + key);
  } catch {
    return null;
  }
}

export function safeSetItem(key: string, value: string): boolean {
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, value);
    return true;
  } catch {
    return false;
  }
}

export function safeRemoveItem(key: string): boolean {
  try {
    window.localStorage.removeItem(STORAGE_PREFIX + key);
    return true;
  } catch {
    return false;
  }
}

export function safeGetJson<T>(key: string, fallback: T): T {
  const raw = safeGetItem(key);
  if (!raw) {
    return fallback;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function safeSetJson(key: string, value: unknown): boolean {
  try {
    return safeSetItem(key, JSON.stringify(value));
  } catch {
    return false;
  }
}

export interface PortalBackup {
  version: number;
  exportedAt: string;
  completedTopics: string[];
  starredIds: string[];
  customCodes: Record<string, string>;
}

export function getAllCustomCodes(): Record<string, string> {
  const result: Record<string, string> = {};
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX + 'code_')) {
        const val = window.localStorage.getItem(k);
        if (val !== null) {
          result[k.slice((STORAGE_PREFIX + 'code_').length)] = val;
        }
      }
    }
  } catch {
    return result;
  }
  return result;
}

export function exportPortalBackup(completedTopics: string[], starredIds: string[]): PortalBackup {
  return {
    version: 2,
    exportedAt: new Date().toISOString(),
    completedTopics,
    starredIds,
    customCodes: getAllCustomCodes(),
  };
}

export function importPortalBackup(data: PortalBackup): {
  completedTopics: string[];
  starredIds: string[];
  restoredCodeCount: number;
} {
  let count = 0;
  if (data.customCodes && typeof data.customCodes === 'object') {
    for (const [codeKey, codeVal] of Object.entries(data.customCodes)) {
      if (typeof codeVal === 'string') {
        safeSetItem('code_' + codeKey, codeVal);
        count++;
      }
    }
  }
  const completedTopics = Array.isArray(data.completedTopics) ? data.completedTopics : [];
  const starredIds = Array.isArray(data.starredIds) ? data.starredIds : [];
  safeSetJson('completed_topics', completedTopics);
  safeSetJson('starred_ids', starredIds);
  return { completedTopics, starredIds, restoredCodeCount: count };
}
