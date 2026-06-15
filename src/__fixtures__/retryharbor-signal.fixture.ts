export type RetryStatus = 'queued' | 'running' | 'failed' | 'recovered';

export interface RetryRecord {
  id: string;
  name: string;
  status: RetryStatus;
  retryAt: number;
  retries: number;
}

export interface RetrySettings {
  autoRetry: boolean;
  darkMode: boolean;
  pollingInterval: number;
}

export const getDefaultRecords = (): RetryRecord[] => [
  { id: 'r-001', name: 'payment-webhook', status: 'failed', retryAt: Date.now() + 60_000, retries: 2 },
  { id: 'r-002', name: 'email-dispatch', status: 'queued', retryAt: Date.now() + 30_000, retries: 0 },
  { id: 'r-003', name: 'inventory-sync', status: 'recovered', retryAt: Date.now(), retries: 1 },
];

export const defaultSettings: RetrySettings = {
  autoRetry: true,
  darkMode: false,
  pollingInterval: 1000,
};
