import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import type { RetryRecord, RetrySettings } from '../../__fixtures__/retryharbor-signal.fixture';
import { getDefaultRecords, defaultSettings } from '../../__fixtures__/retryharbor-signal.fixture';
import type { PersistedState, ScreenId } from './retryharbor-signal.repo';
import { repo } from './retryharbor-signal.repo';

export interface State extends PersistedState {
  tick: number;
}

type Action =
  | { type: 'navigate'; screen: ScreenId }
  | { type: 'tick' }
  | { type: 'addRecord'; record: RetryRecord }
  | { type: 'updateRecord'; id: string; patch: Partial<RetryRecord> }
  | { type: 'deleteRecord'; id: string }
  | { type: 'retryLoad' }
  | { type: 'createRecord' }
  | { type: 'promoteToRecovery'; id: string }
  | { type: 'forceFail'; id: string }
  | { type: 'executeNow'; id: string }
  | { type: 'saveSettings'; settings: RetrySettings }
  | { type: 'restoreDefaults' }
  | { type: 'clearFilters' }
  | { type: 'hydrate'; state: PersistedState };

function generateId(): string {
  return `r-${Math.random().toString(36).slice(2, 9)}`;
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'navigate':
      return { ...state, screen: action.screen };
    case 'tick': {
      const now = Date.now();
      const records = state.records.map((record) => {
        if (state.settings.autoRetry && record.status === 'queued' && record.retryAt <= now) {
          return {
            ...record,
            status: 'running' as const,
            retryAt: now + state.settings.pollingInterval,
          };
        }
        if (state.settings.autoRetry && record.status === 'running' && record.retryAt <= now) {
          const success = Math.random() > 0.3;
          return {
            ...record,
            status: success ? ('recovered' as const) : ('failed' as const),
            retries: record.retries + 1,
            retryAt: now + (success ? 0 : 60_000),
          };
        }
        return record;
      });
      return { ...state, tick: state.tick + 1, records };
    }
    case 'addRecord':
      return { ...state, records: [action.record, ...state.records] };
    case 'updateRecord': {
      const records = state.records.map((record) =>
        record.id === action.id ? { ...record, ...action.patch } : record,
      );
      return { ...state, records };
    }
    case 'deleteRecord': {
      const records = state.records.filter((record) => record.id !== action.id);
      return { ...state, records };
    }
    case 'retryLoad':
      return {
        ...state,
        records: state.records.map((record) =>
          record.status === 'failed'
            ? { ...record, status: 'queued', retryAt: Date.now() + state.settings.pollingInterval }
            : record,
        ),
      };
    case 'createRecord': {
      const record: RetryRecord = {
        id: generateId(),
        name: 'new-record',
        status: 'queued',
        retryAt: Date.now() + state.settings.pollingInterval,
        retries: 0,
      };
      return { ...state, records: [record, ...state.records] };
    }
    case 'promoteToRecovery': {
      const records = state.records.map((record) =>
        record.id === action.id ? { ...record, status: 'recovered' as const, retryAt: Date.now() } : record,
      );
      return { ...state, records };
    }
    case 'forceFail': {
      const records = state.records.map((record) =>
        record.id === action.id ? { ...record, status: 'failed' as const, retryAt: Date.now() } : record,
      );
      return { ...state, records };
    }
    case 'executeNow': {
      const records = state.records.map((record) =>
        record.id === action.id
          ? { ...record, status: 'running' as const, retryAt: Date.now() + state.settings.pollingInterval }
          : record,
      );
      return { ...state, records };
    }
    case 'saveSettings':
      return { ...state, settings: action.settings };
    case 'restoreDefaults':
      return { ...state, records: getDefaultRecords(), settings: defaultSettings };
    case 'clearFilters':
      return { ...state, records: state.records };
    case 'hydrate':
      return { ...state, ...action.state };
    default:
      return state;
  }
}

function createInitialState(): State {
  const saved = repo.load();
  return {
    screen: saved?.screen ?? 'record-operations',
    records: saved?.records ?? getDefaultRecords(),
    settings: saved?.settings ?? defaultSettings,
    tick: 0,
  };
}

export interface Actions {
  navigate: (screen: ScreenId) => void;
  tick: () => void;
  addRecord: (record: RetryRecord) => void;
  updateRecord: (id: string, patch: Partial<RetryRecord>) => void;
  deleteRecord: (id: string) => void;
  retryLoad: () => void;
  createRecord: () => void;
  promoteToRecovery: (id: string) => void;
  forceFail: (id: string) => void;
  executeNow: (id: string) => void;
  saveSettings: (settings: RetrySettings) => void;
  restoreDefaults: () => void;
  clearFilters: () => void;
}

interface StoreAPI {
  state: State;
  actions: Actions;
}

const RetryHarborSignalContext = createContext<StoreAPI | null>(null);

export function RetryHarborSignalProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState);

  const actions = useMemo<Actions>(
    () => ({
      navigate: (screen) => dispatch({ type: 'navigate', screen }),
      tick: () => dispatch({ type: 'tick' }),
      addRecord: (record) => dispatch({ type: 'addRecord', record }),
      updateRecord: (id, patch) => dispatch({ type: 'updateRecord', id, patch }),
      deleteRecord: (id) => dispatch({ type: 'deleteRecord', id }),
      retryLoad: () => dispatch({ type: 'retryLoad' }),
      createRecord: () => dispatch({ type: 'createRecord' }),
      promoteToRecovery: (id) => dispatch({ type: 'promoteToRecovery', id }),
      forceFail: (id) => dispatch({ type: 'forceFail', id }),
      executeNow: (id) => dispatch({ type: 'executeNow', id }),
      saveSettings: (settings) => dispatch({ type: 'saveSettings', settings }),
      restoreDefaults: () => dispatch({ type: 'restoreDefaults' }),
      clearFilters: () => dispatch({ type: 'clearFilters' }),
    }),
    [],
  );

  useEffect(() => {
    const intervalId = setInterval(() => dispatch({ type: 'tick' }), 1000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    repo.save({ screen: state.screen, records: state.records, settings: state.settings });
  }, [state.screen, state.records, state.settings]);

  const api = useMemo<StoreAPI>(() => ({ state, actions }), [state, actions]);

  return <RetryHarborSignalContext.Provider value={api}>{children}</RetryHarborSignalContext.Provider>;
}

export function useRetryHarborSignal(): StoreAPI {
  const context = useContext(RetryHarborSignalContext);
  if (!context) {
    throw new Error('useRetryHarborSignal must be used within RetryHarborSignalProvider');
  }
  return context;
}
