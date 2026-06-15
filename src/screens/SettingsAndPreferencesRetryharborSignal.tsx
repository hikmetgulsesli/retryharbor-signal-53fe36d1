// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Settings and Preferences - RetryHarbor Signal
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Activity, BadgeHelp, Bell, CheckCircle2, CircleHelp, CircleUserRound, Filter, GitBranch, LayoutDashboard, LogOut, Monitor, Pencil, RadioTower, Save, SlidersHorizontal, Terminal, Trash2 } from "lucide-react";


export type SettingsAndPreferencesRetryharborSignalActionId = "sensors-1" | "notifications-2" | "account-circle-3" | "restore-defaults-4" | "save-configuration-5" | "workflow-6" | "notifications-7" | "display-8" | "filters-9" | "button-10-10" | "edit-11" | "delete-12" | "edit-13" | "delete-14" | "operations-1" | "pipeline-2" | "insights-3" | "settings-4" | "help-5" | "logout-6";

export interface SettingsAndPreferencesRetryharborSignalProps {
  actions?: Partial<Record<SettingsAndPreferencesRetryharborSignalActionId, () => void>>;

}

export function SettingsAndPreferencesRetryharborSignal({ actions }: SettingsAndPreferencesRetryharborSignalProps) {
  return (
    <>
      {/* SideNavBar (from JSON) */}
      <aside className="hidden md:flex flex-col h-full py-container-padding-md bg-surface-container dark:bg-surface-container border-r border-outline-variant dark:border-outline-variant w-[240px] flex-shrink-0 z-40 relative">
      <div className="px-container-padding-md mb-8">
      <div className="font-label-caps text-label-caps font-bold text-primary flex items-center gap-2">
      <Terminal className="text-[18px]" aria-hidden={true} focusable="false" />
                      RetryHarbor
                  </div>
      <div className="font-code-sm text-code-sm text-on-surface-variant mt-1 opacity-70">Signal Control</div>
      </div>
      <nav className="flex-1 flex flex-col gap-1 px-3">
      <a className="flex items-center gap-3 px-3 py-2 rounded transition-colors duration-150 ease-in-out text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface group" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <LayoutDashboard className="text-[20px] group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Operations</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded transition-colors duration-150 ease-in-out text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface group" href="#" data-action-id="pipeline-2" onClick={(event) => { event.preventDefault(); actions?.["pipeline-2"]?.(); }}>
      <GitBranch className="text-[20px] group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Pipeline</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded transition-colors duration-150 ease-in-out text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface group" href="#" data-action-id="insights-3" onClick={(event) => { event.preventDefault(); actions?.["insights-3"]?.(); }}>
      <Activity className="text-[20px] group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Insights</span>
      </a>
      {/* Active Tab */}
      <a className="flex items-center gap-3 px-3 py-2 rounded transition-colors duration-150 ease-in-out text-primary dark:text-primary bg-surface-variant dark:bg-surface-variant border-r-2 border-primary -mr-3 pr-6" href="#" data-action-id="settings-4" onClick={(event) => { event.preventDefault(); actions?.["settings-4"]?.(); }}>
      <SlidersHorizontal  style={{fontVariationSettings: "'FILL' 1"}} className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Settings</span>
      </a>
      </nav>
      <div className="mt-auto px-3 flex flex-col gap-1 border-t border-outline-variant pt-4 mx-3">
      <a className="flex items-center gap-3 px-3 py-2 rounded transition-colors duration-150 ease-in-out text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface group" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp className="text-[20px] group-hover:text-primary transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Help</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded transition-colors duration-150 ease-in-out text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface group" href="#" data-action-id="logout-6" onClick={(event) => { event.preventDefault(); actions?.["logout-6"]?.(); }}>
      <LogOut className="text-[20px] group-hover:text-error transition-colors" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Logout</span>
      </a>
      </div>
      </aside>
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
      {/* TopAppBar (from JSON) */}
      <header className="flex justify-between items-center h-14 px-gutter w-full bg-surface-dim dark:bg-surface-dim border-b border-outline-variant dark:border-outline-variant flex-shrink-0 relative z-30">
      <div className="flex items-center gap-4">
      <div className="font-headline-md text-headline-md font-bold tracking-tight text-primary dark:text-primary flex items-center gap-2">
                          RetryHarbor Signal
                          <div className="w-2 h-2 rounded-full bg-primary animate-pulse ml-2" title="System Online"></div>
      </div>
      </div>
      <div className="flex items-center gap-2">
      <button className="p-2 text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright transition-colors duration-200 rounded focus-within:ring-1 focus-within:ring-primary" type="button" aria-label="Sensors" data-action-id="sensors-1" onClick={actions?.["sensors-1"]}>
      <RadioTower aria-hidden={true} focusable="false" />
      </button>
      <button className="p-2 text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright transition-colors duration-200 rounded focus-within:ring-1 focus-within:ring-primary relative" type="button" aria-label="Notifications" data-action-id="notifications-2" onClick={actions?.["notifications-2"]}>
      <Bell aria-hidden={true} focusable="false" />
      <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full border border-surface-dim"></span>
      </button>
      <button className="p-2 text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright transition-colors duration-200 rounded focus-within:ring-1 focus-within:ring-primary ml-2" type="button" aria-label="Account Circle" data-action-id="account-circle-3" onClick={actions?.["account-circle-3"]}>
      <CircleUserRound aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* Scrollable Settings Canvas */}
      <main className="flex-1 overflow-y-auto p-container-padding-md md:p-6 lg:p-8 flex flex-col">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-outline-variant">
      <div>
      <h1 className="font-display-lg text-display-lg text-on-surface mb-2">Preferences</h1>
      <p className="font-body-md text-body-md text-on-surface-variant">Configure system behavior, display density, and global filters.</p>
      </div>
      <div className="flex items-center gap-3">
      <button className="px-4 py-2 border border-outline-variant rounded bg-transparent text-on-surface-variant font-title-sm text-title-sm hover:bg-surface-bright hover:text-on-surface transition-colors focus:ring-1 focus:ring-primary outline-none" id="btn-reset" type="button" data-action-id="restore-defaults-4" onClick={actions?.["restore-defaults-4"]}>
                              Restore Defaults
                          </button>
      <button className="px-4 py-2 bg-primary text-on-primary rounded font-title-sm text-title-sm hover:bg-primary-container transition-colors focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background outline-none flex items-center gap-2 shadow-[0_0_12px_rgba(251,191,36,0.15)]" id="btn-save" type="button" data-action-id="save-configuration-5" onClick={actions?.["save-configuration-5"]}>
      <Save className="text-[18px]" aria-hidden={true} focusable="false" />
                              Save Configuration
                          </button>
      </div>
      </div>
      {/* Bento Layout for Settings */}
      <div className="flex flex-col lg:flex-row gap-8 flex-1">
      {/* Vertical Tabs (Local Navigation) */}
      <nav className="w-full lg:w-[200px] flex-shrink-0 flex lg:flex-col gap-1 lg:overflow-visible pb-2 lg:pb-0 overflow-x-visible md:overflow-x-auto flex-col md:flex-row items-stretch md:items-start">
      <button className="flex items-center justify-between px-4 py-2.5 text-left bg-surface-variant border-l-2 border-primary text-primary font-title-sm text-title-sm rounded-r flex-shrink-0 min-w-[120px]" type="button" data-action-id="workflow-6" onClick={actions?.["workflow-6"]}>
                              Workflow
                              <BadgeHelp className="text-[16px] opacity-70" aria-hidden={true} focusable="false" />
      </button>
      <button className="flex items-center justify-between px-4 py-2.5 text-left text-on-surface-variant hover:bg-surface-dim hover:text-on-surface transition-colors font-title-sm text-title-sm rounded border-l-2 border-transparent flex-shrink-0 min-w-[120px]" type="button" data-action-id="notifications-7" onClick={actions?.["notifications-7"]}>
                              Notifications
                          </button>
      <button className="flex items-center justify-between px-4 py-2.5 text-left text-on-surface-variant hover:bg-surface-dim hover:text-on-surface transition-colors font-title-sm text-title-sm rounded border-l-2 border-transparent flex-shrink-0 min-w-[120px]" type="button" data-action-id="display-8" onClick={actions?.["display-8"]}>
                              Display
                          </button>
      <button className="flex items-center justify-between px-4 py-2.5 text-left text-on-surface-variant hover:bg-surface-dim hover:text-on-surface transition-colors font-title-sm text-title-sm rounded border-l-2 border-transparent flex-shrink-0 min-w-[120px]" type="button" data-action-id="filters-9" onClick={actions?.["filters-9"]}>
                              Filters
                          </button>
      </nav>
      {/* Configuration Panels */}
      <div className="flex-1 max-w-4xl flex flex-col gap-8">
      {/* Panel: Workflow */}
      <section className="bg-surface-dim border border-outline-variant rounded-lg p-6 lg:p-8 flex flex-col gap-8 shadow-sm">
      <div className="flex items-center gap-3 border-b border-outline-variant pb-4">
      <GitBranch className="text-primary text-[24px]" aria-hidden={true} focusable="false" />
      <h2 className="font-headline-md text-headline-md text-on-surface">Workflow Engine</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
      {/* Input Group */}
      <div className="flex flex-col gap-2">
      <label className="font-label-caps text-label-caps text-on-surface-variant">Default Retry Attempts</label>
      <input className="bg-background border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary px-3 py-2 font-code-md text-code-md text-on-surface outline-none transition-colors w-full" max="10" min="0" type="number" defaultValue="3" />
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Global maximum before falling back to DLQ.</p>
      </div>
      {/* Input Group */}
      <div className="flex flex-col gap-2">
      <label className="font-label-caps text-label-caps text-on-surface-variant">Supervisor Timeout (ms)</label>
      <input className="bg-background border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary px-3 py-2 font-code-md text-code-md text-on-surface outline-none transition-colors w-full" step="100" type="number" defaultValue="5000" />
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Maximum wait time for inter-service signals.</p>
      </div>
      </div>
      {/* Toggle */}
      <div className="flex items-center justify-between p-4 bg-background border border-outline-variant rounded-lg">
      <div className="flex flex-col gap-1 pr-4">
      <span className="font-title-sm text-title-sm text-on-surface">Strict Ordering Mode</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant">Enforce FIFO processing for grouped events. May reduce throughput.</span>
      </div>
      <button className="w-10 h-6 bg-surface-variant border border-outline-variant rounded-full relative p-1 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface-dim transition-colors flex-shrink-0" id="toggle-strict" type="button" aria-label="Button 10" data-action-id="button-10-10" onClick={actions?.["button-10-10"]}>
      <div className="w-4 h-4 bg-on-surface-variant rounded-full absolute left-[1px] top-[1px] transition-transform duration-200 ease-in-out shadow-sm"></div>
      </button>
      </div>
      </section>
      {/* Panel: Display */}
      <section className="bg-surface-dim border border-outline-variant rounded-lg p-6 lg:p-8 flex flex-col gap-8 shadow-sm">
      <div className="flex items-center gap-3 border-b border-outline-variant pb-4">
      <Monitor className="text-primary text-[24px]" aria-hidden={true} focusable="false" />
      <h2 className="font-headline-md text-headline-md text-on-surface">Display &amp; Interface</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="flex flex-col gap-2">
      <label className="font-label-caps text-label-caps text-on-surface-variant">UI Density</label>
      <select className="bg-background border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary px-3 py-2 font-body-md text-body-md text-on-surface outline-none transition-colors w-full cursor-pointer">
      <option selected={true} value="compact">Compact (High Density)</option>
      <option value="standard">Standard (Readable)</option>
      <option value="relaxed">Relaxed (Touch-friendly)</option>
      </select>
      </div>
      <div className="flex flex-col gap-2">
      <label className="font-label-caps text-label-caps text-on-surface-variant">Syntax Highlighting Theme</label>
      <select className="bg-background border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary px-3 py-2 font-body-md text-body-md text-on-surface outline-none transition-colors w-full cursor-pointer">
      <option value="monokai">Monokai Dark</option>
      <option selected={true} value="dracula">Dracula Canary</option>
      <option value="github">GitHub Dark</option>
      </select>
      </div>
      </div>
      </section>
      {/* Panel: Filters */}
      <section className="bg-surface-dim border border-outline-variant rounded-lg p-6 lg:p-8 flex flex-col gap-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-outline-variant pb-4">
      <div className="flex items-center gap-3">
      <Filter className="text-primary text-[24px]" aria-hidden={true} focusable="false" />
      <h2 className="font-headline-md text-headline-md text-on-surface">Saved Views &amp; Filters</h2>
      </div>
      </div>
      {/* Data Table for Filters */}
      <div className="border border-outline-variant rounded overflow-hidden bg-background">
      {/* Header */}
      <div className="flex items-center px-4 h-table-row-height bg-surface-dim border-b border-outline-variant text-on-surface-variant font-label-caps text-label-caps">
      <div className="flex-1">Filter Name</div>
      <div className="w-32">Scope</div>
      <div className="w-24 text-right">Actions</div>
      </div>
      {/* Rows */}
      <div className="flex flex-col">
      <div className="flex items-center px-4 h-table-row-height border-b border-outline-variant last:border-0 hover:bg-surface-bright transition-colors group">
      <div className="flex-1 font-body-md text-body-md text-on-surface flex items-center gap-2">
      <span className="w-2 h-2 rounded-full bg-error"></span>
                                              Critical Failures &gt; 5m
                                          </div>
      <div className="w-32 font-code-sm text-code-sm text-on-surface-variant">Global</div>
      <div className="w-24 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-on-surface-variant hover:text-primary transition-colors" title="Edit" type="button" data-action-id="edit-11" onClick={actions?.["edit-11"]}><Pencil className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      <button className="text-on-surface-variant hover:text-error transition-colors" title="Delete" type="button" data-action-id="delete-12" onClick={actions?.["delete-12"]}><Trash2 className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      <div className="flex items-center px-4 h-table-row-height border-b border-outline-variant last:border-0 hover:bg-surface-bright transition-colors group">
      <div className="flex-1 font-body-md text-body-md text-on-surface flex items-center gap-2">
      <span className="w-2 h-2 rounded-full bg-primary-container"></span>
                                              Pending Payment Retries
                                          </div>
      <div className="w-32 font-code-sm text-code-sm text-on-surface-variant">Local</div>
      <div className="w-24 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-on-surface-variant hover:text-primary transition-colors" title="Edit" type="button" data-action-id="edit-13" onClick={actions?.["edit-13"]}><Pencil className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      <button className="text-on-surface-variant hover:text-error transition-colors" title="Delete" type="button" data-action-id="delete-14" onClick={actions?.["delete-14"]}><Trash2 className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      </div>
      </div>
      </section>
      </div>
      </div>
      {/* Bottom spacer for scroll */}
      <div className="h-12 w-full flex-shrink-0"></div>
      </main>
      </div>
      {/* Feedback Toast */}
      <div className="fixed bottom-6 right-6 bg-surface-bright border border-primary text-primary px-4 py-3 rounded shadow-[0_4px_24px_rgba(0,0,0,0.4)] flex items-center gap-3 transform translate-y-20 opacity-0 transition-colors duration-300 z-50 pointer-events-none" id="save-toast">
      <CheckCircle2  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      <span className="font-title-sm text-title-sm">Configuration synchronized</span>
      </div>
      
    </>
  );
}
