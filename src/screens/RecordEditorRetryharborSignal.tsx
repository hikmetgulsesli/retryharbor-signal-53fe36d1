// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Record Editor - RetryHarbor Signal
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Activity, Bell, ChevronDown, ChevronRight, CircleAlert, CircleHelp, CircleUserRound, FilePenLine, GitBranch, LayoutDashboard, LogOut, RadioTower, Save, Search, SlidersHorizontal } from "lucide-react";


export type RecordEditorRetryharborSignalActionId = "sensors-1" | "notifications-2" | "account-circle-3" | "act-cancel-edit-4" | "act-save-record-5" | "close-6" | "close-7" | "operations-1" | "pipeline-2" | "insights-3" | "settings-4" | "help-5" | "logout-6" | "operations-7";

export interface RecordEditorRetryharborSignalProps {
  actions?: Partial<Record<RecordEditorRetryharborSignalActionId, () => void>>;

}

export function RecordEditorRetryharborSignal({ actions }: RecordEditorRetryharborSignalProps) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="docked h-screen left-0 w-[240px] bg-surface-container dark:bg-surface-container border-r border-outline-variant dark:border-outline-variant flat no-shadows flex flex-col h-full py-container-padding-md hidden md:flex shrink-0">
      <div className="px-gutter mb-8 flex items-center gap-3">
      <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-on-primary font-bold">R</div>
      <div>
      <div className="font-label-caps text-label-caps font-bold text-primary tracking-tight">RetryHarbor</div>
      <div className="font-code-sm text-code-sm text-on-surface-variant">Signal Control</div>
      </div>
      </div>
      <div className="flex-1 flex flex-col gap-1 px-2">
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-primary dark:text-primary bg-surface-variant dark:bg-surface-variant border-r-2 border-primary transition-colors duration-150 ease-in-out" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <LayoutDashboard className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Operations</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out" href="#" data-action-id="pipeline-2" onClick={(event) => { event.preventDefault(); actions?.["pipeline-2"]?.(); }}>
      <GitBranch className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Pipeline</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out" href="#" data-action-id="insights-3" onClick={(event) => { event.preventDefault(); actions?.["insights-3"]?.(); }}>
      <Activity className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Insights</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out" href="#" data-action-id="settings-4" onClick={(event) => { event.preventDefault(); actions?.["settings-4"]?.(); }}>
      <SlidersHorizontal className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Settings</span>
      </a>
      </div>
      <div className="mt-auto flex flex-col gap-1 px-2 border-t border-outline-variant pt-4">
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Help</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out" href="#" data-action-id="logout-6" onClick={(event) => { event.preventDefault(); actions?.["logout-6"]?.(); }}>
      <LogOut className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Logout</span>
      </a>
      </div>
      </nav>
      {/* Main Content Canvas */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
      {/* TopAppBar */}
      <header className="docked full-width top-0 z-50 bg-surface-dim dark:bg-surface-dim border-b border-outline-variant dark:border-outline-variant flat no-shadows flex justify-between items-center h-14 px-gutter w-full shrink-0">
      <div className="flex items-center gap-4">
      <span className="md:hidden font-headline-md text-headline-md font-bold tracking-tight text-primary dark:text-primary">RetryHarbor Signal</span>
      <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-background rounded border border-outline-variant focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-colors">
      <Search className="text-on-surface-variant text-[16px]" aria-hidden={true} focusable="false" />
      <input className="bg-transparent border-none outline-none text-code-sm text-on-surface placeholder:text-on-surface-variant w-64 p-0 focus:ring-0" placeholder="Search operations..." type="text" />
      </div>
      </div>
      <div className="flex items-center gap-2">
      <button className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright transition-colors duration-200" type="button" aria-label="Sensors" data-action-id="sensors-1" onClick={actions?.["sensors-1"]}>
      <RadioTower className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright transition-colors duration-200 relative" type="button" aria-label="Notifications" data-action-id="notifications-2" onClick={actions?.["notifications-2"]}>
      <Bell className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error border border-surface-dim"></span>
      </button>
      <div className="w-px h-4 bg-outline-variant mx-1"></div>
      <button className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright transition-colors duration-200" type="button" aria-label="Account Circle" data-action-id="account-circle-3" onClick={actions?.["account-circle-3"]}>
      <CircleUserRound className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* Editor Canvas */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 bg-background">
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
      {/* Header / Breadcrumbs */}
      <div className="flex items-center justify-between">
      <div>
      <div className="flex items-center gap-2 font-code-sm text-code-sm text-on-surface-variant mb-2">
      <a className="hover:text-primary transition-colors" href="#" data-action-id="operations-7" onClick={(event) => { event.preventDefault(); actions?.["operations-7"]?.(); }}>Operations</a>
      <ChevronRight className="text-[14px]" aria-hidden={true} focusable="false" />
      <span className="text-on-surface">Record Editor</span>
      </div>
      <div className="flex items-center gap-3">
      <h1 className="font-headline-md text-headline-md text-on-surface m-0 flex items-center gap-2">
      <FilePenLine aria-hidden={true} focusable="false" />
                                      Edit Job Record #892-A
                                  </h1>
      <div className="w-2 h-2 rounded-full bg-primary-fixed-dim pulse-indicator" title="Unsaved Changes"></div>
      <span className="font-code-sm text-code-sm text-surface-tint">Unsaved Changes</span>
      </div>
      </div>
      <div className="flex items-center gap-3">
      <button className="px-4 py-2 rounded border border-outline-variant text-on-surface font-title-sm text-title-sm hover:bg-surface-bright transition-colors" type="button" data-action-id="act-cancel-edit-4" onClick={actions?.["act-cancel-edit-4"]}>
                                  ACT_CANCEL_EDIT
                              </button>
      <button className="px-4 py-2 rounded bg-primary text-on-primary font-title-sm text-title-sm hover:bg-primary-fixed hover:opacity-90 transition-colors flex items-center gap-2" type="button" data-action-id="act-save-record-5" onClick={actions?.["act-save-record-5"]}>
      <Save className="text-[18px]" aria-hidden={true} focusable="false" />
                                  ACT_SAVE_RECORD
                              </button>
      </div>
      </div>
      {/* Form Area */}
      <div className="bg-surface-dim rounded-lg border border-outline-variant p-container-padding-md md:p-6 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.5)]">
      <form className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-6">
      {/* Job Name */}
      <div className="md:col-span-12 flex flex-col gap-2">
      <label className="font-label-caps text-label-caps text-on-surface-variant flex items-center gap-1">
                                      Job Name <span className="text-error">*</span>
      </label>
      <input className="w-full bg-background border border-outline-variant rounded p-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" type="text" defaultValue="Sync Worker Alpha" />
      </div>
      {/* Supervisor ID (Error State) */}
      <div className="md:col-span-6 flex flex-col gap-2">
      <label className="font-label-caps text-label-caps text-on-surface-variant flex items-center gap-1">
                                      Supervisor ID <span className="text-error">*</span>
      </label>
      <input className="w-full bg-background border border-error rounded p-2.5 font-code-md text-code-md text-on-surface focus:outline-none focus:ring-1 focus:ring-error transition-colors" type="text" defaultValue="USR-99X-INVALID" />
      <div className="flex items-center gap-1 mt-1">
      <CircleAlert className="text-error text-[14px]" aria-hidden={true} focusable="false" />
      <span className="font-code-sm text-code-sm text-error">Invalid Supervisor ID</span>
      </div>
      </div>
      {/* Retry Policy */}
      <div className="md:col-span-6 flex flex-col gap-2">
      <label className="font-label-caps text-label-caps text-on-surface-variant flex items-center gap-1">
                                      Retry Policy <span className="text-error">*</span>
      </label>
      <div className="relative">
      <select className="w-full bg-background border border-outline-variant rounded p-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none transition-colors pr-10">
      <option value="immediate">Immediate</option>
      <option selected={true} value="exponential">Exponential Backoff</option>
      <option value="manual">Manual Intervention</option>
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" aria-hidden={true} focusable="false" />
      </div>
      </div>
      {/* Target URL */}
      <div className="md:col-span-12 flex flex-col gap-2">
      <label className="font-label-caps text-label-caps text-on-surface-variant">
                                      Target URL
                                  </label>
      <div className="flex rounded border border-outline-variant focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors overflow-hidden">
      <span className="bg-surface-bright px-3 py-2.5 font-code-md text-code-md text-on-surface-variant border-r border-outline-variant flex items-center">https://</span>
      <input className="flex-1 bg-background border-none p-2.5 font-code-md text-code-md text-on-surface focus:ring-0" type="text" defaultValue="api.internal.retryharbor.com/v2/ingest" />
      </div>
      </div>
      {/* Meta Tags */}
      <div className="md:col-span-12 flex flex-col gap-2">
      <label className="font-label-caps text-label-caps text-on-surface-variant">
                                      Meta Tags
                                  </label>
      <div className="bg-background border border-outline-variant rounded p-2 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-colors min-h-[100px]">
      <div className="flex flex-wrap gap-2 mb-2">
      <span className="inline-flex items-center gap-1 bg-surface-bright px-2 py-1 rounded font-code-sm text-code-sm text-on-surface border border-outline-variant">
                                              production
                                              <button className="hover:text-error transition-colors material-symbols-outlined text-[14px]" type="button" data-action-id="close-6" onClick={actions?.["close-6"]}>close</button>
      </span>
      <span className="inline-flex items-center gap-1 bg-surface-bright px-2 py-1 rounded font-code-sm text-code-sm text-on-surface border border-outline-variant">
                                              high-priority
                                              <button className="hover:text-error transition-colors material-symbols-outlined text-[14px]" type="button" data-action-id="close-7" onClick={actions?.["close-7"]}>close</button>
      </span>
      </div>
      <input className="w-full bg-transparent border-none p-1 font-code-md text-code-md text-on-surface focus:ring-0 placeholder:text-on-surface-variant" placeholder="Add tag and press Enter..." type="text" />
      </div>
      <span className="font-code-sm text-code-sm text-on-surface-variant">Press Enter or comma to add a tag.</span>
      </div>
      </form>
      </div>
      {/* System Audit Footer (Decorative Density) */}
      <div className="flex items-center justify-between border-t border-outline-variant pt-4 mt-2">
      <div className="flex gap-6">
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-on-surface-variant">Created By</span>
      <span className="font-code-sm text-code-sm text-on-surface">SYS_AUTO</span>
      </div>
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-on-surface-variant">Last Modified</span>
      <span className="font-code-sm text-code-sm text-on-surface">2023-10-27T14:32:01Z</span>
      </div>
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-on-surface-variant">Revision</span>
      <span className="font-code-sm text-code-sm text-on-surface">v.14</span>
      </div>
      </div>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
