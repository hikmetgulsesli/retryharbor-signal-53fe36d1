import type { RetryRecord, RetrySettings } from '../../__fixtures__/retryharbor-signal.fixture';
import { getDefaultRecords, defaultSettings } from '../../__fixtures__/retryharbor-signal.fixture';

export type ScreenId =
  | 'record-operations'
  | 'pipeline-board'
  | 'insights'
  | 'settings'
  | 'record-editor'
  | 'empty';

export interface PersistedState {
  screen: ScreenId;
  records: RetryRecord[];
  settings: RetrySettings;
}

const STORAGE_KEY = 'retryharbor-signal:v1';

function isPersistedState(value: unknown): value is PersistedState {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Partial<PersistedState>;
  return (
    typeof candidate.screen === 'string' &&
    Array.isArray(candidate.records) &&
    candidate.records.every((r) => r && typeof r === 'object' && typeof r.id === 'string') &&
    typeof candidate.settings === 'object' &&
    candidate.settings !== null &&
    typeof candidate.settings.autoRetry === 'boolean' &&
    typeof candidate.settings.darkMode === 'boolean' &&
    typeof candidate.settings.pollingInterval === 'number'
  );
}

export const repo = {
  load(): PersistedState | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as unknown;
      if (!isPersistedState(parsed)) return null;
      return parsed;
    } catch {
      return null;
    }
  },

  save(state: PersistedState): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage may be unavailable in private mode or tests; fail silently.
    }
  },

  clear(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore cleanup errors.
    }
  },

  defaults(): PersistedState {
    return {
      screen: 'record-operations',
      records: getDefaultRecords(),
      settings: defaultSettings,
    };
  },
};
