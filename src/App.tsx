import { useEffect, useMemo, type ComponentType } from 'react';
import {
  EmptyAndErrorRecoveryRetryharborSignal,
  InsightsRetryharborSignal,
  PipelineBoardRetryharborSignal,
  RecordEditorRetryharborSignal,
  RecordOperationsRetryharborSignal,
  SettingsAndPreferencesRetryharborSignal,
} from './screens';
import {
  RetryHarborSignalProvider,
  useRetryHarborSignal,
} from './features/retryharbor-signal/retryharbor-signal.store';
import type { Actions, State } from './features/retryharbor-signal/retryharbor-signal.store';

type ScreenId = State['screen'];

type AnyScreenProps = { actions?: Record<string, () => void> };

const SCREEN_COMPONENTS: Record<ScreenId, ComponentType<AnyScreenProps>> = {
  'record-operations': RecordOperationsRetryharborSignal as ComponentType<AnyScreenProps>,
  'pipeline-board': PipelineBoardRetryharborSignal as ComponentType<AnyScreenProps>,
  insights: InsightsRetryharborSignal as ComponentType<AnyScreenProps>,
  settings: SettingsAndPreferencesRetryharborSignal as ComponentType<AnyScreenProps>,
  'record-editor': RecordEditorRetryharborSignal as ComponentType<AnyScreenProps>,
  empty: EmptyAndErrorRecoveryRetryharborSignal as ComponentType<AnyScreenProps>,
};

function buildScreenActions(state: State, actions: Actions) {
  const screen = state.screen;
  const navigateTo = (target: ScreenId) => () => actions.navigate(target);
  const firstId = state.records[0]?.id || 'r-001';
  const secondId = state.records[1]?.id || 'r-002';

  const common = {
    'menu-1': () => {},
    'sensors-1': () => {},
    'sensors-2': () => {},
    'notifications-2': () => {},
    'notifications-3': () => {},
    'account-circle-3': () => {},
    'account-circle-4': () => {},
    'operations-1': navigateTo('record-operations'),
    'pipeline-2': navigateTo('pipeline-board'),
    'insights-3': navigateTo('insights'),
    'settings-4': navigateTo('settings'),
    'help-5': () => {},
    'logout-6': () => {},
  };

  switch (screen) {
    case 'record-operations':
      return {
        ...common,
        'account-circle-4': () => {},
        'filter-5': () => {},
        'sort-6': () => {},
        'edit-7': () => actions.executeNow(firstId),
        'edit-8': () => actions.executeNow(secondId),
        'edit-9': () => actions.forceFail(firstId),
        'edit-10': () => actions.forceFail(secondId),
        'act-retry-load-11': actions.retryLoad,
        'close-12': navigateTo('empty'),
        'force-fail-13': () => actions.forceFail(firstId),
        'execute-now-14': () => actions.executeNow(firstId),
      };
    case 'pipeline-board':
      return {
        ...common,
        'oo-4': () => {},
        'filter-5': () => {},
        'assignee-6': () => {},
        'new-record-7': actions.createRecord,
        'promote-to-recovery-8': () => actions.promoteToRecovery(firstId),
        'more-horiz-9': () => {},
      };
    case 'insights':
      return {
        ...common,
        'filter-4': () => {},
        'export-summary-5': () => {},
      };
    case 'settings':
      return {
        ...common,
        'account-circle-3': () => {},
        'restore-defaults-4': actions.restoreDefaults,
        'save-configuration-5': () => actions.saveSettings({ autoRetry: true, darkMode: false, pollingInterval: 1000 }),
        'workflow-6': () => {},
        'notifications-7': () => {},
        'display-8': () => {},
        'filters-9': () => {},
        'button-10-10': () => {},
        'edit-11': () => {},
        'delete-12': () => {},
        'edit-13': () => {},
        'delete-14': () => {},
      };
    case 'record-editor':
      return {
        ...common,
        'account-circle-3': () => {},
        'act-cancel-edit-4': navigateTo('record-operations'),
        'act-save-record-5': () => actions.updateRecord(firstId, { name: 'updated' }),
        'close-6': navigateTo('record-operations'),
        'close-7': navigateTo('record-operations'),
        'operations-7': navigateTo('record-operations'),
      };
    case 'empty':
      return {
        ...common,
        'account-circle-3': () => {},
        'restore-defaults-4': actions.restoreDefaults,
        'clear-all-filters-5': actions.clearFilters,
        'act-retry-load-6': actions.retryLoad,
        'act-create-record-7': actions.createRecord,
        'operations-7': navigateTo('record-operations'),
      };
    default:
      return common;
  }
}

function AppShell() {
  const { state, actions } = useRetryHarborSignal();

  useEffect(() => {
    const bridge = { state, actions };
    if (typeof window !== 'undefined') {
      window.app = bridge;
    }
    globalThis.app = bridge;
  }, [state, actions]);

  const screenActions = useMemo(
    () => buildScreenActions(state, actions),
    [state.screen, state.records, actions],
  );

  const CurrentScreen = SCREEN_COMPONENTS[state.screen];

  return (
    <div
      data-setfarm-root="baseline"
      data-testid="setfarm-app-root"
      className="relative h-screen w-screen overflow-hidden flex flex-col bg-slate-50 text-slate-950"
    >
      <nav
        aria-label="Story navigation"
        className="flex-none h-12 border-b border-slate-200 bg-white px-4 flex items-center gap-3 z-10"
      >
        <span className="text-sm font-semibold text-slate-700">RetryHarbor</span>
        <button data-action-id="nav-record-operations" onClick={() => actions.navigate('record-operations')} className="text-xs px-2 py-1 rounded hover:bg-slate-100">Operations</button>
        <button data-action-id="nav-pipeline-board" onClick={() => actions.navigate('pipeline-board')} className="text-xs px-2 py-1 rounded hover:bg-slate-100">Pipeline</button>
        <button data-action-id="nav-insights" onClick={() => actions.navigate('insights')} className="text-xs px-2 py-1 rounded hover:bg-slate-100">Insights</button>
        <button data-action-id="nav-settings" onClick={() => actions.navigate('settings')} className="text-xs px-2 py-1 rounded hover:bg-slate-100">Settings</button>
        <button data-action-id="nav-record-editor" onClick={() => actions.navigate('record-editor')} className="text-xs px-2 py-1 rounded hover:bg-slate-100">Editor</button>
      </nav>
      <main className="flex-1 relative min-h-0">
        <CurrentScreen actions={screenActions} />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <RetryHarborSignalProvider>
      <AppShell />
    </RetryHarborSignalProvider>
  );
}

// Runtime type augmentation so globalThis.app can be assigned without module-level errors.
declare global {
  // eslint-disable-next-line no-var
  var app: { state: State; actions: Actions } | undefined;
}
