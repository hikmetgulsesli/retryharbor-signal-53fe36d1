import type { State } from '../features/retryharbor-signal/retryharbor-signal.store';
import { repo } from '../features/retryharbor-signal/retryharbor-signal.repo';

export interface AppBridge {
  state: State;
  actions: {
    navigate: (screen: State['screen']) => void;
    tick: () => void;
    retryLoad: () => void;
    createRecord: () => void;
    restoreDefaults: () => void;
  };
}

declare global {
  interface Window {
    app?: AppBridge;
  }
}

export function resetStorage(): void {
  repo.clear();
}

export function readStorage() {
  return repo.load();
}
