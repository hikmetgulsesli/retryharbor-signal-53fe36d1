// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Empty and Error Recovery - RetryHarbor Signal
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Activity, BadgeHelp, Bell, ChevronRight, CircleHelp, CircleUserRound, CloudOff, FilterX, GitBranch, LayoutDashboard, ListX, LogOut, Network, PlusSquare, RadioTower, RefreshCw, Rocket, Search, SlidersHorizontal, WifiOff } from "lucide-react";


export type EmptyAndErrorRecoveryRetryharborSignalActionId = "sensors-1" | "notifications-2" | "account-circle-3" | "restore-defaults-4" | "clear-all-filters-5" | "act-retry-load-6" | "act-create-record-7" | "operations-1" | "pipeline-2" | "insights-3" | "settings-4" | "help-5" | "logout-6" | "operations-7";

export interface EmptyAndErrorRecoveryRetryharborSignalProps {
  actions?: Partial<Record<EmptyAndErrorRecoveryRetryharborSignalActionId, () => void>>;

}

export function EmptyAndErrorRecoveryRetryharborSignal({ actions }: EmptyAndErrorRecoveryRetryharborSignalProps) {
  return (
    <>
      {/* TopAppBar */}
      <header className="bg-surface-dim border-b border-outline-variant flex justify-between items-center h-14 px-gutter w-full docked full-width top-0 z-50 flat no-shadows">
      <div className="flex items-center gap-4">
      {/* Brand Logo */}
      <div className="font-headline-md text-headline-md font-bold tracking-tight text-primary flex items-center gap-2">
      <Network  style={{fontVariationSettings: "'FILL' 1"}} className="text-primary" aria-hidden={true} focusable="false" />
                      RetryHarbor Signal
                      {/* Connectivity Indicator */}
      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse ml-2" title="Signal Active"></div>
      </div>
      {/* Search Bar (on_left) */}
      <div className="relative ml-8">
      <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <input className="bg-surface-container-highest border border-outline-variant rounded pl-8 pr-3 py-1 text-code-sm font-code-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-1 focus:ring-primary w-64 transition-colors duration-200" placeholder="Search operations..." type="text" />
      </div>
      </div>
      {/* Trailing Icon Actions */}
      <div className="flex items-center gap-2">
      <button className="p-1.5 text-on-surface-variant hover:bg-surface-bright rounded transition-colors duration-200 focus-within:ring-1 focus-within:ring-primary" type="button" aria-label="Sensors" data-action-id="sensors-1" onClick={actions?.["sensors-1"]}>
      <RadioTower className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="p-1.5 text-on-surface-variant hover:bg-surface-bright rounded transition-colors duration-200 focus-within:ring-1 focus-within:ring-primary" type="button" aria-label="Notifications" data-action-id="notifications-2" onClick={actions?.["notifications-2"]}>
      <Bell className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="p-1.5 text-on-surface-variant hover:bg-surface-bright rounded transition-colors duration-200 focus-within:ring-1 focus-within:ring-primary" type="button" aria-label="Account Circle" data-action-id="account-circle-3" onClick={actions?.["account-circle-3"]}>
      <CircleUserRound className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      <div className="flex flex-1 overflow-hidden">
      {/* SideNavBar */}
      <nav className="bg-surface-container border-r border-outline-variant flex flex-col h-full py-container-padding-md docked left-0 w-[240px] flat no-shadows hidden md:flex flex-shrink-0 transition-colors duration-150 ease-in-out">
      <div className="px-4 mb-6">
      <div className="font-label-caps text-label-caps font-bold text-primary tracking-wider uppercase">RetryHarbor</div>
      <div className="text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">Signal Control</div>
      </div>
      <div className="flex-1 flex flex-col gap-1 px-2">
      {/* Active Tab: Operations */}
      <a className="flex items-center gap-3 px-3 py-2 rounded text-primary bg-surface-variant border-l-2 border-primary transition-colors duration-150 ease-in-out" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <LayoutDashboard className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Operations</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out" href="#" data-action-id="pipeline-2" onClick={(event) => { event.preventDefault(); actions?.["pipeline-2"]?.(); }}>
      <GitBranch className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Pipeline</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out" href="#" data-action-id="insights-3" onClick={(event) => { event.preventDefault(); actions?.["insights-3"]?.(); }}>
      <Activity className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Insights</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out" href="#" data-action-id="settings-4" onClick={(event) => { event.preventDefault(); actions?.["settings-4"]?.(); }}>
      <SlidersHorizontal className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Settings</span>
      </a>
      </div>
      <div className="flex flex-col gap-1 px-2 mt-auto pt-4 border-t border-outline-variant">
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Help</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-surface-variant hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out" href="#" data-action-id="logout-6" onClick={(event) => { event.preventDefault(); actions?.["logout-6"]?.(); }}>
      <LogOut className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Logout</span>
      </a>
      </div>
      </nav>
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-gutter bg-background flex flex-col gap-gutter relative">
      {/* Page Header & Breadcrumbs */}
      <div className="flex justify-between items-center bg-surface-dim p-container-padding-sm border border-outline-variant rounded shadow-sm">
      <div className="flex items-center gap-2 font-label-caps text-label-caps text-on-surface-variant">
      <a className="hover:text-primary transition-colors" href="#" data-action-id="operations-7" onClick={(event) => { event.preventDefault(); actions?.["operations-7"]?.(); }}>Operations</a>
      <ChevronRight className="text-[14px]" aria-hidden={true} focusable="false" />
      <span className="text-on-surface font-bold">Recovery</span>
      </div>
      <button className="flex items-center gap-1.5 px-3 py-1 border border-outline-variant rounded text-on-surface-variant hover:bg-surface-bright hover:text-on-surface transition-colors font-label-caps text-label-caps" type="button" data-action-id="restore-defaults-4" onClick={actions?.["restore-defaults-4"]}>
      <BadgeHelp className="text-[14px]" aria-hidden={true} focusable="false" />
                          Restore Defaults
                      </button>
      </div>
      {/* Bento Grid Layout for Recovery States */}
      <div className="grid grid-cols-12 gap-gutter h-full">
      {/* Scenario A: Empty Filter State (Span 4 cols) */}
      <div className="col-span-12 lg:col-span-4 bg-surface-dim border border-outline-variant rounded flex flex-col h-full relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-1 bg-surface-container-highest"></div>
      <div className="p-container-padding-sm border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">State: Filter Empty</span>
      <FilterX className="text-on-surface-variant text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center gap-4">
      <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-2 border border-outline-variant">
      <BadgeHelp className="text-[32px] text-on-surface-variant opacity-70" aria-hidden={true} focusable="false" />
      </div>
      <h3 className="font-title-sm text-title-sm text-on-surface">No Records Found</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[200px]">The current filter combination returned zero operational records.</p>
      <div className="bg-surface-container w-full rounded p-3 text-left mt-2 border border-outline-variant">
      <div className="font-label-caps text-label-caps text-on-surface-variant mb-2 border-b border-outline-variant pb-1">Active Parameters</div>
      <div className="font-code-sm text-code-sm text-on-surface space-y-1">
      <div className="flex justify-between">
      <span className="text-tertiary-fixed-dim">status:</span>
      <span>["FAILED"]</span>
      </div>
      <div className="flex justify-between">
      <span className="text-tertiary-fixed-dim">region:</span>
      <span>"us-east-2"</span>
      </div>
      <div className="flex justify-between">
      <span className="text-tertiary-fixed-dim">time_range:</span>
      <span>"1h"</span>
      </div>
      </div>
      </div>
      <button className="mt-4 w-full bg-surface-bright hover:bg-surface-container-high border border-outline-variant text-on-surface font-label-caps text-label-caps py-2 rounded transition-colors flex items-center justify-center gap-2" type="button" data-action-id="clear-all-filters-5" onClick={actions?.["clear-all-filters-5"]}>
      <ListX className="text-[14px]" aria-hidden={true} focusable="false" />
                                  Clear All Filters
                              </button>
      </div>
      </div>
      {/* Scenario B: Data Load Error (Span 5 cols) */}
      <div className="col-span-12 lg:col-span-5 bg-surface-dim border border-outline-variant rounded flex flex-col h-full relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-error-container"></div>
      <div className="p-container-padding-sm border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest">
      <span className="font-label-caps text-label-caps text-error uppercase tracking-wider flex items-center gap-1.5">
      <div className="w-1.5 h-1.5 rounded-full bg-error animate-pulse"></div>
                                  State: Connection Fault
                              </span>
      <WifiOff className="text-error text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center gap-4">
      <div className="w-16 h-16 rounded-full bg-error-container/20 flex items-center justify-center mb-2 border border-error/30">
      <CloudOff className="text-[32px] text-error" aria-hidden={true} focusable="false" />
      </div>
      <h3 className="font-title-sm text-title-sm text-error">ERR_CONNECTION_REFUSED</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Signal Stream Timeout. Unable to establish a handshake with the primary telemetry cluster.</p>
      <div className="bg-surface-container-lowest w-full rounded p-3 text-left mt-2 border border-error/20 relative overflow-hidden">
      <div className="font-label-caps text-label-caps text-on-surface-variant mb-2 border-b border-outline-variant pb-1 flex justify-between">
      <span>Last Error Snippet</span>
      <span className="text-[9px] text-error/70">QA LOG</span>
      </div>
      <div className="font-code-sm text-code-sm text-on-error-container opacity-80 whitespace-pre-wrap">
      [10:42:01.332] WARN: Retry attempt 3/5 failed
      [10:42:05.101] ERROR: TCP Keepalive timeout
      [10:42:05.102] FATAL: Stream abruptly terminated
                                  </div>
      </div>
      <button className="mt-4 w-full bg-primary-container text-on-primary-container hover:bg-primary-fixed border border-primary/50 font-label-caps text-label-caps py-2 rounded transition-colors flex items-center justify-center gap-2 shadow-[0_0_8px_rgba(251,191,36,0.3)]" type="button" data-action-id="act-retry-load-6" onClick={actions?.["act-retry-load-6"]}>
      <RefreshCw className="text-[14px]" aria-hidden={true} focusable="false" />
                                  ACT_RETRY_LOAD
                              </button>
      </div>
      </div>
      {/* Scenario C: Zero State (Span 3 cols) */}
      <div className="col-span-12 lg:col-span-3 bg-surface-dim border border-outline-variant rounded flex flex-col h-full relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-1 bg-tertiary-container"></div>
      <div className="p-container-padding-sm border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest">
      <span className="font-label-caps text-label-caps text-tertiary-fixed-dim uppercase tracking-wider">State: Zero</span>
      <BadgeHelp className="text-tertiary-fixed-dim text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center gap-4">
      <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mb-2 border border-outline-variant border-dashed">
      <Rocket className="text-[32px] text-tertiary-fixed-dim" aria-hidden={true} focusable="false" />
      </div>
      <h3 className="font-title-sm text-title-sm text-on-surface">No Operations Defined</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant">The registry is currently empty. Initialize a new operation payload to begin telemetry.</p>
      <div className="mt-auto w-full pt-4">
      <button className="w-full border border-tertiary-fixed-dim text-tertiary-fixed-dim hover:bg-tertiary-fixed-dim/10 font-label-caps text-label-caps py-2 rounded transition-colors flex items-center justify-center gap-2" type="button" data-action-id="act-create-record-7" onClick={actions?.["act-create-record-7"]}>
      <PlusSquare className="text-[14px]" aria-hidden={true} focusable="false" />
                                      ACT_CREATE_RECORD
                                  </button>
      </div>
      </div>
      </div>
      </div>
      </main>
      </div>
    </>
  );
}
