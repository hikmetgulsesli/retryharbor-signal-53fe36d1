import type { RetryRecord, RetrySettings, RetryStatus } from '../../__fixtures__/retryharbor-signal.fixture';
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

const SCREEN_IDS: ScreenId[] = [
  'record-operations',
  'pipeline-board',
  'insights',
  'settings',
  'record-editor',
  'empty',
];

const RETRY_STATUS: RetryStatus[] = ['queued', 'running', 'failed', 'recovered'];

function isRetryRecord(value: unknown): value is RetryRecord {
  if (typeof value !== 'object' || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === 'string' &&
    typeof record.name === 'string' &&
    typeof record.status === 'string' &&
    RETRY_STATUS.includes(record.status as RetryStatus) &&
    typeof record.retryAt === 'number' &&
    Number.isFinite(record.retryAt) &&
    typeof record.retries === 'number' &&
    Number.isFinite(record.retries) &&
    Number.isInteger(record.retries) &&
    record.retries >= 0
  );
}

function isRetrySettings(value: unknown): value is RetrySettings {
  if (typeof value !== 'object' || value === null) return false;
  const settings = value as Record<string, unknown>;
  return (
    typeof settings.autoRetry === 'boolean' &&
    typeof settings.darkMode === 'boolean' &&
    typeof settings.pollingInterval === 'number' &&
    Number.isFinite(settings.pollingInterval) &&
    settings.pollingInterval > 0
  );
}

function isPersistedState(value: unknown): value is PersistedState {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Partial<PersistedState>;
  return (
    typeof candidate.screen === 'string' &&
    SCREEN_IDS.includes(candidate.screen as ScreenId) &&
    Array.isArray(candidate.records) &&
    candidate.records.every(isRetryRecord) &&
    typeof candidate.settings === 'object' &&
    candidate.settings !== null &&
    isRetrySettings(candidate.settings)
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
