// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Record Operations - RetryHarbor Signal
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Activity, ArrowUpDown, Bell, Braces, CircleHelp, CircleUserRound, GitBranch, LayoutDashboard, ListFilter, LogOut, Menu, Pencil, RadioTower, RefreshCw, Search, SearchX, SlidersHorizontal, TriangleAlert, X } from "lucide-react";


export type RecordOperationsRetryharborSignalActionId = "menu-1" | "sensors-2" | "notifications-3" | "account-circle-4" | "filter-5" | "sort-6" | "edit-7" | "edit-8" | "edit-9" | "edit-10" | "act-retry-load-11" | "close-12" | "force-fail-13" | "execute-now-14" | "operations-1" | "pipeline-2" | "insights-3" | "settings-4" | "help-5" | "logout-6";

export interface RecordOperationsRetryharborSignalProps {
  actions?: Partial<Record<RecordOperationsRetryharborSignalActionId, () => void>>;

}

export function RecordOperationsRetryharborSignal({ actions }: RecordOperationsRetryharborSignalProps) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="hidden md:flex flex-col h-screen left-0 w-[240px] bg-surface-container dark:bg-surface-container border-r border-outline-variant dark:border-outline-variant flex-shrink-0 transition-colors duration-150 ease-in-out py-container-padding-md">
      {/* Header */}
      <div className="px-gutter mb-8 flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container overflow-hidden shrink-0">
      <img alt="System Logo" className="w-full h-full object-cover" data-alt="A highly detailed vector illustration of a technical system logo. The logo features sharp, angular geometric shapes resembling a digital circuit or control node. It is set against a deep slate background, illuminated by a glowing canary yellow accent color. The design conveys precision, operational readiness, and high-tech minimalism, fitting for a command center interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKsDoOeTnskNeFMgwyQH3bxLxUtLV7Q5qOiR_JuilQb6lIYN6fAzTOaJyciQxe8BmNXpBMhIRfMJeo6eENkWgi8jnOKvoikf-CO9wK9JBU_veQrLrlLIdSezYG1znL7LQEOzH8DAgCKDcU83uP09TZ3wlfItg2a1KrWuKZSr6HRcb1Mm0NB6n6ghC3x3El34vz5rtrX6wXHOrYx5IJiJYllV2JvBs5SC5VHoE0dZXtu3s73Ms_IoBIyJSxMTE6UsrW6rY1BaWO4_03" />
      </div>
      <div>
      <h1 className="font-label-caps text-label-caps font-bold text-primary dark:text-primary">RetryHarbor</h1>
      <p className="font-code-sm text-code-sm text-on-surface-variant">Signal Control</p>
      </div>
      </div>
      {/* Navigation Tabs */}
      <div className="flex-1 flex flex-col gap-1 px-2">
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-primary dark:text-primary bg-surface-variant dark:bg-surface-variant border-r-2 border-primary group hover:bg-surface-bright dark:hover:bg-surface-bright transition-colors duration-200" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <LayoutDashboard  style={{fontVariationSettings: "'FILL' 1"}} className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Operations</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant group hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-200" href="#" data-action-id="pipeline-2" onClick={(event) => { event.preventDefault(); actions?.["pipeline-2"]?.(); }}>
      <GitBranch className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Pipeline</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant group hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-200" href="#" data-action-id="insights-3" onClick={(event) => { event.preventDefault(); actions?.["insights-3"]?.(); }}>
      <Activity className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Insights</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant group hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-200" href="#" data-action-id="settings-4" onClick={(event) => { event.preventDefault(); actions?.["settings-4"]?.(); }}>
      <SlidersHorizontal className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Settings</span>
      </a>
      </div>
      {/* Footer */}
      <div className="px-2 mt-auto flex flex-col gap-1">
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant group hover:bg-surface-bright transition-colors duration-200" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Help</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant group hover:bg-surface-bright transition-colors duration-200" href="#" data-action-id="logout-6" onClick={(event) => { event.preventDefault(); actions?.["logout-6"]?.(); }}>
      <LogOut className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Logout</span>
      </a>
      </div>
      </nav>
      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 bg-background">
      {/* TopAppBar */}
      <header className="docked full-width top-0 z-50 bg-surface-dim dark:bg-surface-dim border-b border-outline-variant dark:border-outline-variant flat no-shadows flex justify-between items-center h-14 px-gutter w-full shrink-0">
      {/* Left: Brand / Title */}
      <div className="flex items-center gap-4">
      <div className="md:hidden">
      <button className="p-1 rounded text-on-surface-variant hover:bg-surface-bright transition-colors" type="button" aria-label="Menu" data-action-id="menu-1" onClick={actions?.["menu-1"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      </div>
      <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-primary-container pulse-indicator"></div>
      <span className="font-headline-md text-headline-md font-bold tracking-tight text-primary dark:text-primary">RetryHarbor Signal</span>
      </div>
      </div>
      {/* Right: Search & Actions */}
      <div className="flex items-center gap-2 md:gap-4">
      <div className="hidden md:flex relative group h-8">
      <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-[16px] text-on-surface-variant" aria-hidden={true} focusable="false" />
      <input className="h-full pl-8 pr-3 bg-surface-container border border-outline-variant rounded-DEFAULT text-body-sm font-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors w-64" placeholder="Search by Record ID..." type="text" />
      </div>
      <div className="flex items-center gap-1">
      <button className="p-1.5 rounded-DEFAULT text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright transition-colors duration-200 focus-within:ring-1 focus-within:ring-primary" type="button" aria-label="Sensors" data-action-id="sensors-2" onClick={actions?.["sensors-2"]}>
      <RadioTower className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="p-1.5 rounded-DEFAULT text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright transition-colors duration-200 focus-within:ring-1 focus-within:ring-primary relative" type="button" aria-label="Notifications" data-action-id="notifications-3" onClick={actions?.["notifications-3"]}>
      <Bell className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-error rounded-full"></span>
      </button>
      <button className="p-1.5 rounded-DEFAULT text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright transition-colors duration-200 focus-within:ring-1 focus-within:ring-primary" type="button" aria-label="Account Circle" data-action-id="account-circle-4" onClick={actions?.["account-circle-4"]}>
      <CircleUserRound className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      </header>
      {/* Canvas Area */}
      <main className="flex-1 overflow-hidden flex flex-col md:flex-row gap-gutter p-gutter relative">
      {/* Left/Main Area: Dashboard & List */}
      <div className="flex-1 flex flex-col min-w-0 gap-gutter h-full">
      {/* Metrics Grid (Bento) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-unit shrink-0">
      {/* Metric Card 1 */}
      <div className="bg-surface-dim border border-outline-variant rounded-DEFAULT p-container-padding-sm flex flex-col gap-1 hover:bg-surface-bright transition-colors">
      <span className="font-label-caps text-label-caps text-on-surface-variant">TOTAL JOBS</span>
      <div className="flex items-baseline gap-2">
      <span className="font-display-lg text-display-lg text-on-surface">1,240</span>
      <span className="font-code-sm text-code-sm text-outline">+12/hr</span>
      </div>
      </div>
      {/* Metric Card 2 */}
      <div className="bg-surface-dim border border-outline-variant rounded-DEFAULT p-container-padding-sm flex flex-col gap-1 relative overflow-hidden group">
      <div className="absolute inset-0 bg-error/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">ACTIVE FAILURES</span>
      <div className="flex items-baseline gap-2">
      <span className="font-display-lg text-display-lg text-error">14</span>
      <TriangleAlert className="text-[14px] text-error" aria-hidden={true} focusable="false" />
      </div>
      </div>
      {/* Metric Card 3 */}
      <div className="bg-surface-dim border border-outline-variant rounded-DEFAULT p-container-padding-sm flex flex-col gap-1 hover:bg-surface-bright transition-colors">
      <span className="font-label-caps text-label-caps text-on-surface-variant">RECOVERED TODAY</span>
      <div className="flex items-baseline gap-2">
      <span className="font-display-lg text-display-lg text-tertiary">82</span>
      <span className="font-code-sm text-code-sm text-tertiary-fixed-dim">94% rate</span>
      </div>
      </div>
      {/* Metric Card 4 */}
      <div className="bg-surface-dim border border-outline-variant rounded-DEFAULT p-container-padding-sm flex flex-col gap-1 hover:bg-surface-bright transition-colors relative">
      <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary-container pulse-indicator"></div>
      <span className="font-label-caps text-label-caps text-on-surface-variant">SYSTEM HEALTH</span>
      <div className="flex items-baseline gap-2">
      <span className="font-display-lg text-display-lg text-primary">98.4%</span>
      </div>
      </div>
      </div>
      {/* Record List Container */}
      <div className="flex-1 flex flex-col bg-surface-dim border border-outline-variant rounded-DEFAULT overflow-hidden">
      {/* List Header */}
      <div className="flex items-center justify-between px-container-padding-sm py-2 border-b border-outline-variant bg-surface-container-low shrink-0">
      <h2 className="font-title-sm text-title-sm text-on-surface">Record Stream</h2>
      <div className="flex gap-2">
      <button className="flex items-center gap-1 px-2 py-1 rounded text-body-sm font-body-sm border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-bright transition-colors" type="button" data-action-id="filter-5" onClick={actions?.["filter-5"]}>
      <ListFilter className="text-[16px]" aria-hidden={true} focusable="false" /> Filter
                                  </button>
      <button className="flex items-center gap-1 px-2 py-1 rounded text-body-sm font-body-sm border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-bright transition-colors" type="button" data-action-id="sort-6" onClick={actions?.["sort-6"]}>
      <ArrowUpDown className="text-[16px]" aria-hidden={true} focusable="false" /> Sort
                                  </button>
      </div>
      </div>
      {/* Table Header */}
      <div className="grid grid-cols-[120px_1fr_140px_100px_40px] gap-2 px-container-padding-sm py-1.5 border-b border-outline-variant bg-surface-dim shrink-0">
      <div className="font-label-caps text-label-caps text-on-surface-variant">RECORD ID</div>
      <div className="font-label-caps text-label-caps text-on-surface-variant">LAST ACTIVITY</div>
      <div className="font-label-caps text-label-caps text-on-surface-variant">STATUS</div>
      <div className="font-label-caps text-label-caps text-on-surface-variant text-right">TIME</div>
      <div></div>
      </div>
      {/* Table Body (Scrollable) */}
      <div className="flex-1 overflow-y-auto">
      {/* Row 1: Ready */}
      <div className="grid grid-cols-[120px_1fr_140px_100px_40px] gap-2 px-container-padding-sm py-1 items-center hover:bg-surface-bright border-b border-outline-variant/30 cursor-pointer group h-table-row-height">
      <div className="font-code-md text-code-md text-on-surface truncate">REC-8F92A</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant truncate">Payload validated successfully</div>
      <div><span className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-tertiary-container/10 text-tertiary border border-tertiary/20 font-label-caps text-[9px]">READY</span></div>
      <div className="font-code-sm text-code-sm text-outline text-right">10:42:01</div>
      <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-on-surface-variant hover:text-primary" type="button" aria-label="Edit" data-action-id="edit-7" onClick={actions?.["edit-7"]}><Pencil className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      {/* Row 2: Recoverable Error */}
      <div className="grid grid-cols-[120px_1fr_140px_100px_40px] gap-2 px-container-padding-sm py-1 items-center bg-surface-bright/50 hover:bg-surface-bright border-b border-outline-variant/30 cursor-pointer group h-table-row-height">
      <div className="font-code-md text-code-md text-on-surface truncate">REC-2B44C</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant truncate">Timeout on upstream service call</div>
      <div><span className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-primary-container/10 text-primary-container border border-primary-container/20 font-label-caps text-[9px]">RECOVERABLE</span></div>
      <div className="font-code-sm text-code-sm text-outline text-right">10:41:15</div>
      <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-on-surface-variant hover:text-primary" type="button" aria-label="Edit" data-action-id="edit-8" onClick={actions?.["edit-8"]}><Pencil className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      {/* Row 3: Fatal */}
      <div className="grid grid-cols-[120px_1fr_140px_100px_40px] gap-2 px-container-padding-sm py-1 items-center hover:bg-surface-bright border-b border-outline-variant/30 cursor-pointer group h-table-row-height relative">
      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-error"></div>
      <div className="font-code-md text-code-md text-on-surface truncate pl-1">REC-99D1E</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant truncate">Schema validation failed</div>
      <div><span className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-error-container/20 text-error border border-error/30 font-label-caps text-[9px] shadow-[0_0_4px_rgba(255,180,171,0.3)]">FATAL</span></div>
      <div className="font-code-sm text-code-sm text-outline text-right">10:38:59</div>
      <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-on-surface-variant hover:text-primary" type="button" aria-label="Edit" data-action-id="edit-9" onClick={actions?.["edit-9"]}><Pencil className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      {/* Row 4: Retrying */}
      <div className="grid grid-cols-[120px_1fr_140px_100px_40px] gap-2 px-container-padding-sm py-1 items-center bg-surface-bright border-l-2 border-primary border-b border-outline-variant/30 cursor-pointer group h-table-row-height">
      <div className="font-code-md text-code-md text-primary pl-1 truncate">REC-1A77F</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant truncate">Supervisor initializing backoff</div>
      <div>
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm bg-secondary-container/20 text-secondary border border-secondary/30 font-label-caps text-[9px]">
      <RefreshCw className="text-[10px] animate-spin" aria-hidden={true} focusable="false" /> RETRYING
                                      </span>
      </div>
      <div className="font-code-sm text-code-sm text-outline text-right">10:35:12</div>
      <div className="flex justify-end opacity-100">
      <button className="text-primary hover:text-primary-fixed" type="button" aria-label="Edit" data-action-id="edit-10" onClick={actions?.["edit-10"]}><Pencil className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      {/* Empty State (Hidden by default, shown for demonstration) */}
      {/* <div className="flex flex-col items-center justify-center h-full p-8 text-center border-t border-dashed border-outline-variant mt-4 mx-4">
                                  <SearchX className="text-[48px] text-surface-variant mb-4" aria-hidden={true} focusable="false" />
                                  <h3 className="font-title-sm text-title-sm text-on-surface mb-1">No Records Found</h3>
                                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-4 max-w-xs">No records match the current filter criteria or the stream is empty.</p>
                                  <button className="bg-primary text-on-primary font-title-sm text-title-sm px-4 py-2 rounded flex items-center gap-2 hover:bg-primary-fixed transition-colors" type="button" data-action-id="act-retry-load-11" onClick={actions?.["act-retry-load-11"]}>
                                      <RefreshCw className="text-[18px]" aria-hidden={true} focusable="false" /> ACT_RETRY_LOAD
                                  </button>
                              </div> */}
      </div>
      </div>
      </div>
      {/* Right Panel: Context / Preview */}
      <aside className="w-full md:w-[320px] shrink-0 flex flex-col gap-unit h-full">
      {/* Preview Panel */}
      <div className="flex-1 bg-surface-dim border border-outline-variant rounded-DEFAULT flex flex-col overflow-hidden">
      <div className="px-container-padding-sm py-2 border-b border-outline-variant flex items-center justify-between bg-surface-container-low shrink-0">
      <div className="flex items-center gap-2">
      <Braces className="text-[16px] text-primary" aria-hidden={true} focusable="false" />
      <h3 className="font-code-sm text-code-sm text-on-surface">REC-1A77F</h3>
      </div>
      <button className="text-on-surface-variant hover:text-on-surface" type="button" aria-label="Close" data-action-id="close-12" onClick={actions?.["close-12"]}><X className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      </div>
      <div className="p-container-padding-sm flex flex-col gap-4 overflow-y-auto flex-1">
      {/* Status Summary */}
      <div className="flex justify-between items-start">
      <div>
      <div className="font-label-caps text-label-caps text-on-surface-variant mb-1">CURRENT STATE</div>
      <span className="inline-flex items-center px-2 py-1 rounded-sm bg-secondary-container/20 text-secondary border border-secondary/30 font-label-caps">RETRYING (Attempt 3/5)</span>
      </div>
      <div className="text-right">
      <div className="font-label-caps text-label-caps text-on-surface-variant mb-1">SUPERVISOR</div>
      <span className="font-code-sm text-code-sm text-on-surface">Node_Alpha_7</span>
      </div>
      </div>
      {/* Action Buttons */}
      <div className="flex gap-2">
      <button className="flex-1 bg-surface-variant text-on-surface border border-outline-variant hover:bg-surface-bright font-body-sm text-body-sm py-1.5 rounded transition-colors" type="button" data-action-id="force-fail-13" onClick={actions?.["force-fail-13"]}>Force Fail</button>
      <button className="flex-1 bg-primary text-on-primary hover:bg-primary-fixed font-body-sm text-body-sm py-1.5 rounded transition-colors font-semibold" type="button" data-action-id="execute-now-14" onClick={actions?.["execute-now-14"]}>Execute Now</button>
      </div>
      {/* Activity Timeline */}
      <div>
      <div className="font-label-caps text-label-caps text-on-surface-variant mb-2">ACTIVITY EVENTS</div>
      <div className="flex flex-col gap-0 border-l border-outline-variant ml-2 pl-3 py-1">
      <div className="relative mb-3 group">
      <div className="absolute -left-[17px] top-1 w-2 h-2 rounded-full bg-secondary ring-4 ring-surface-dim"></div>
      <div className="font-code-sm text-code-sm text-outline mb-0.5">10:35:12</div>
      <div className="font-body-sm text-body-sm text-on-surface">Supervisor initializing backoff. Waiting 300s.</div>
      </div>
      <div className="relative mb-3 group">
      <div className="absolute -left-[17px] top-1 w-2 h-2 rounded-full bg-primary-container ring-4 ring-surface-dim"></div>
      <div className="font-code-sm text-code-sm text-outline mb-0.5">10:35:10</div>
      <div className="font-body-sm text-body-sm text-on-surface">Connection timeout to downstream API.</div>
      <div className="mt-1 p-1 bg-surface-container-low border border-outline-variant/50 rounded font-code-sm text-code-sm text-error/80 break-all text-[10px]">
                                              Err 504: Gateway Timeout
                                          </div>
      </div>
      <div className="relative group">
      <div className="absolute -left-[17px] top-1 w-2 h-2 rounded-full bg-outline ring-4 ring-surface-dim"></div>
      <div className="font-code-sm text-code-sm text-outline mb-0.5">10:35:05</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant">Load attempt started.</div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </aside>
      </main>
      </div>
    </>
  );
}
