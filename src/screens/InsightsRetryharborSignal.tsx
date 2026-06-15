// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Insights - RetryHarbor Signal
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Activity, BadgeHelp, Bell, Check, CircleAlert, CircleHelp, CircleUserRound, Download, GitBranch, LayoutDashboard, ListFilter, LogOut, Menu, RadioTower, SlidersHorizontal, TriangleAlert, X } from "lucide-react";


export type InsightsRetryharborSignalActionId = "menu-1" | "sensors-2" | "notifications-3" | "filter-4" | "export-summary-5" | "operations-1" | "pipeline-2" | "insights-3" | "settings-4" | "help-5" | "logout-6";

export interface InsightsRetryharborSignalProps {
  actions?: Partial<Record<InsightsRetryharborSignalActionId, () => void>>;

}

export function InsightsRetryharborSignal({ actions }: InsightsRetryharborSignalProps) {
  return (
    <>
      {/* SideNavBar (WEB) */}
      <nav className="hidden md:flex flex-col h-full py-container-padding-md bg-surface-container dark:bg-surface-container docked h-screen left-0 w-[240px] border-r border-outline-variant dark:border-outline-variant flat no-shadows transition-colors duration-150 ease-in-out z-40">
      <div className="px-container-padding-md mb-8 flex items-center gap-3">
      <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-on-primary">
      <BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h1 className="font-label-caps text-label-caps font-bold text-primary">RetryHarbor</h1>
      <p className="font-label-caps text-label-caps text-on-surface-variant">Signal Control</p>
      </div>
      </div>
      <ul className="flex flex-col gap-1 px-2 flex-grow">
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface font-label-caps text-label-caps" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <LayoutDashboard className="text-[18px]" aria-hidden={true} focusable="false" />
                          Operations
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface font-label-caps text-label-caps" href="#" data-action-id="pipeline-2" onClick={(event) => { event.preventDefault(); actions?.["pipeline-2"]?.(); }}>
      <GitBranch className="text-[18px]" aria-hidden={true} focusable="false" />
                          Pipeline
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-primary dark:text-primary bg-surface-variant dark:bg-surface-variant border-r-2 border-primary font-label-caps text-label-caps" href="#" data-action-id="insights-3" onClick={(event) => { event.preventDefault(); actions?.["insights-3"]?.(); }}>
      <Activity className="text-[18px]" aria-hidden={true} focusable="false" />
                          Insights
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface font-label-caps text-label-caps" href="#" data-action-id="settings-4" onClick={(event) => { event.preventDefault(); actions?.["settings-4"]?.(); }}>
      <SlidersHorizontal className="text-[18px]" aria-hidden={true} focusable="false" />
                          Settings
                      </a>
      </li>
      </ul>
      <ul className="flex flex-col gap-1 px-2 mt-auto">
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface font-label-caps text-label-caps" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp className="text-[18px]" aria-hidden={true} focusable="false" />
                          Help
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface font-label-caps text-label-caps" href="#" data-action-id="logout-6" onClick={(event) => { event.preventDefault(); actions?.["logout-6"]?.(); }}>
      <LogOut className="text-[18px]" aria-hidden={true} focusable="false" />
                          Logout
                      </a>
      </li>
      </ul>
      </nav>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
      {/* TopAppBar */}
      <header className="flex justify-between items-center h-14 px-gutter w-full bg-surface-dim dark:bg-surface-dim docked full-width top-0 z-50 border-b border-outline-variant dark:border-outline-variant flat no-shadows focus-within:ring-1 focus-within:ring-primary flex-shrink-0">
      <div className="flex items-center gap-4">
      <div className="md:hidden flex items-center">
      <button className="text-on-surface-variant p-1" type="button" aria-label="Menu" data-action-id="menu-1" onClick={actions?.["menu-1"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      </div>
      <h2 className="font-headline-md text-headline-md font-bold tracking-tight text-primary dark:text-primary">RetryHarbor Signal</h2>
      <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-[#020617] rounded border border-outline-variant ml-4">
      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse glow-success"></span>
      <span className="font-code-sm text-code-sm text-on-surface-variant">SYS_OPT_NOMINAL</span>
      </div>
      </div>
      <div className="flex items-center gap-4">
      <button className="text-on-surface-variant hover:text-primary transition-colors" type="button" aria-label="Sensors" data-action-id="sensors-2" onClick={actions?.["sensors-2"]}>
      <RadioTower aria-hidden={true} focusable="false" />
      </button>
      <button className="text-on-surface-variant hover:text-primary transition-colors relative" type="button" aria-label="Notifications" data-action-id="notifications-3" onClick={actions?.["notifications-3"]}>
      <Bell aria-hidden={true} focusable="false" />
      <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full glow-error"></span>
      </button>
      <div className="w-8 h-8 rounded bg-surface-bright border border-outline-variant flex items-center justify-center overflow-hidden">
      <CircleUserRound className="text-on-surface-variant" aria-hidden={true} focusable="false" />
      </div>
      </div>
      </header>
      {/* Insights Canvas */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-gutter md:p-container-padding-md">
      {/* Page Header Actions */}
      <div className="flex justify-between items-end mb-6">
      <div>
      <h3 className="font-title-sm text-title-sm text-on-surface">System Telemetry &amp; Trends</h3>
      <p className="font-code-sm text-code-sm text-on-surface-variant mt-1">T-Minus 24h Aggregation Window</p>
      </div>
      <div className="flex gap-2">
      <button className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#020617] border border-outline-variant text-on-surface font-label-caps text-label-caps hover:bg-surface-bright transition-colors" type="button" data-action-id="filter-4" onClick={actions?.["filter-4"]}>
      <ListFilter className="text-[16px]" aria-hidden={true} focusable="false" />
                              FILTER
                          </button>
      <button className="flex items-center gap-2 px-3 py-1.5 rounded bg-primary text-[#0F172A] font-label-caps text-label-caps font-bold hover:bg-primary-container transition-colors" type="button" data-action-id="export-summary-5" onClick={actions?.["export-summary-5"]}>
      <Download className="text-[16px]" aria-hidden={true} focusable="false" />
                              EXPORT SUMMARY
                          </button>
      </div>
      </div>
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
      {/* Success Rate Sparkline (Span 8) */}
      <div className="card-surface rounded-DEFAULT p-container-padding-sm md:col-span-8 flex flex-col justify-between min-h-[200px]">
      <div className="flex justify-between items-start mb-4">
      <h4 className="font-label-caps text-label-caps text-on-surface-variant">RECOVERY SUCCESS RATE (24H)</h4>
      <div className="px-2 py-0.5 rounded-full bg-surface-bright border border-emerald-900/50 flex items-center gap-1">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
      <span className="font-code-sm text-code-sm text-emerald-400">94.2%</span>
      </div>
      </div>
      {/* Simulated Sparkline via CSS flex */}
      <div className="flex-1 flex items-end gap-1 w-full mt-4 border-b border-outline-variant/30 pb-1">
      {/* Bars */}
      <div className="w-full bg-surface-bright h-[20%] rounded-t-sm hover:bg-primary/50 transition-colors"></div>
      <div className="w-full bg-surface-bright h-[40%] rounded-t-sm hover:bg-primary/50 transition-colors"></div>
      <div className="w-full bg-surface-bright h-[30%] rounded-t-sm hover:bg-primary/50 transition-colors"></div>
      <div className="w-full bg-surface-bright h-[60%] rounded-t-sm hover:bg-primary/50 transition-colors"></div>
      <div className="w-full bg-surface-bright h-[50%] rounded-t-sm hover:bg-primary/50 transition-colors"></div>
      <div className="w-full bg-surface-bright h-[80%] rounded-t-sm hover:bg-primary/50 transition-colors"></div>
      <div className="w-full bg-surface-bright h-[70%] rounded-t-sm hover:bg-primary/50 transition-colors"></div>
      <div className="w-full bg-surface-bright h-[90%] rounded-t-sm hover:bg-primary/50 transition-colors"></div>
      <div className="w-full bg-primary/80 h-[95%] rounded-t-sm glow-warning"></div>
      <div className="w-full bg-surface-bright h-[85%] rounded-t-sm hover:bg-primary/50 transition-colors"></div>
      <div className="w-full bg-surface-bright h-[88%] rounded-t-sm hover:bg-primary/50 transition-colors"></div>
      <div className="w-full bg-surface-bright h-[92%] rounded-t-sm hover:bg-primary/50 transition-colors"></div>
      </div>
      <div className="flex justify-between mt-2 font-code-sm text-[10px] text-on-surface-variant/50">
      <span>T-24:00</span>
      <span>T-12:00</span>
      <span>NOW</span>
      </div>
      </div>
      {/* State Distribution Donut (Span 4) */}
      <div className="card-surface rounded-DEFAULT p-container-padding-sm md:col-span-4 flex flex-col min-h-[200px]">
      <h4 className="font-label-caps text-label-caps text-on-surface-variant mb-4">RECORD STATE DIST.</h4>
      <div className="flex-1 flex items-center justify-center relative">
      {/* CSS Donut Chart Approximation */}
      <div className="w-32 h-32 rounded-full border-[12px] border-surface-bright relative" style={{borderTopColor: "theme('colors.primary')", borderRightColor: "theme('colors.emerald.500')", borderBottomColor: "theme('colors.emerald.500')", borderLeftColor: "theme('colors.rose.500')", transform: "rotate(-45deg)"}}>
      </div>
      <div className="absolute inset-0 flex items-center justify-center flex-col">
      <span className="font-code-md text-code-md text-on-surface">1,402</span>
      <span className="font-code-sm text-[9px] text-on-surface-variant">TOTAL</span>
      </div>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-4">
      <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
      <span className="font-code-sm text-code-sm text-on-surface-variant">RECOV</span>
      <span className="font-code-sm text-code-sm text-on-surface ml-auto">840</span>
      </div>
      <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-primary"></div>
      <span className="font-code-sm text-code-sm text-on-surface-variant">QUEUE</span>
      <span className="font-code-sm text-code-sm text-on-surface ml-auto">420</span>
      </div>
      <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-rose-500"></div>
      <span className="font-code-sm text-code-sm text-on-surface-variant">FAIL</span>
      <span className="font-code-sm text-code-sm text-on-surface ml-auto">142</span>
      </div>
      </div>
      </div>
      {/* Common Failure Modes (Span 6) */}
      <div className="card-surface rounded-DEFAULT p-container-padding-sm md:col-span-6 flex flex-col">
      <h4 className="font-label-caps text-label-caps text-on-surface-variant mb-4">COMMON FAILURE MODES</h4>
      <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
      <div className="w-16 font-code-sm text-code-sm text-on-surface truncate">TIMEOUT</div>
      <div className="flex-1 h-2 bg-surface-bright rounded overflow-hidden">
      <div className="h-full bg-rose-500/80 w-[75%] rounded"></div>
      </div>
      <div className="w-10 text-right font-code-sm text-code-sm text-rose-400">75%</div>
      </div>
      <div className="flex items-center gap-3">
      <div className="w-16 font-code-sm text-code-sm text-on-surface truncate">AUTH_ERR</div>
      <div className="flex-1 h-2 bg-surface-bright rounded overflow-hidden">
      <div className="h-full bg-amber-500/80 w-[45%] rounded"></div>
      </div>
      <div className="w-10 text-right font-code-sm text-code-sm text-amber-400">45%</div>
      </div>
      <div className="flex items-center gap-3">
      <div className="w-16 font-code-sm text-code-sm text-on-surface truncate">VAL_FAIL</div>
      <div className="flex-1 h-2 bg-surface-bright rounded overflow-hidden">
      <div className="h-full bg-amber-500/80 w-[20%] rounded"></div>
      </div>
      <div className="w-10 text-right font-code-sm text-code-sm text-amber-400">20%</div>
      </div>
      <div className="flex items-center gap-3">
      <div className="w-16 font-code-sm text-code-sm text-on-surface truncate">NET_DROP</div>
      <div className="flex-1 h-2 bg-surface-bright rounded overflow-hidden">
      <div className="h-full bg-primary/60 w-[15%] rounded"></div>
      </div>
      <div className="w-10 text-right font-code-sm text-code-sm text-primary">15%</div>
      </div>
      </div>
      </div>
      {/* Actionable Hints (Span 6) */}
      <div className="card-surface rounded-DEFAULT p-container-padding-sm md:col-span-6 flex flex-col border-primary/30">
      <h4 className="font-label-caps text-label-caps text-primary mb-4 flex items-center gap-2">
      <BadgeHelp className="text-[14px]" aria-hidden={true} focusable="false" />
                              NEXT STEPS / HINTS
                          </h4>
      <ul className="flex flex-col gap-2">
      <li className="bg-[#020617] border border-outline-variant rounded p-2 flex items-start gap-3 hover-surface cursor-pointer">
      <CircleAlert className="text-rose-400 text-[18px] mt-0.5" aria-hidden={true} focusable="false" />
      <div>
      <p className="font-body-sm text-body-sm text-on-surface">Review 4 recurring failures in <span className="font-code-sm text-primary">Validation</span> stage.</p>
      <p className="font-code-sm text-[10px] text-on-surface-variant mt-1">Impact: High · Source: API_GATEWAY_02</p>
      </div>
      </li>
      <li className="bg-[#020617] border border-outline-variant rounded p-2 flex items-start gap-3 hover-surface cursor-pointer">
      <TriangleAlert className="text-amber-400 text-[18px] mt-0.5" aria-hidden={true} focusable="false" />
      <div>
      <p className="font-body-sm text-body-sm text-on-surface">Supervisor 'SYNC_MAIN' showing elevated latency.</p>
      <p className="font-code-sm text-[10px] text-on-surface-variant mt-1">Impact: Medium · Trend: +12% ms</p>
      </div>
      </li>
      </ul>
      </div>
      {/* Activity Feed (Span 12) */}
      <div className="card-surface rounded-DEFAULT p-0 md:col-span-12 flex flex-col h-[240px]">
      <div className="p-container-padding-sm border-b border-outline-variant flex justify-between items-center bg-surface-dim">
      <h4 className="font-label-caps text-label-caps text-on-surface-variant">RECENT ACTIVITYEVENTS LOG</h4>
      <span className="font-code-sm text-[10px] text-primary flex items-center gap-1">
      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                                  LIVE
                              </span>
      </div>
      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1 bg-[#020617]">
      {/* Log Item */}
      <div className="flex items-start gap-3 p-1.5 rounded hover-surface border border-transparent hover:border-outline-variant/50">
      <div className="w-16 font-code-sm text-[10px] text-on-surface-variant pt-0.5">14:02:11</div>
      <div className="flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 mt-0.5">
      <Check className="text-[10px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="flex-1">
      <span className="font-code-sm text-code-sm text-on-surface">Job <span className="text-primary">#223</span> recovered successfully.</span>
      </div>
      </div>
      {/* Log Item */}
      <div className="flex items-start gap-3 p-1.5 rounded bg-rose-500/5 border border-rose-500/20">
      <div className="w-16 font-code-sm text-[10px] text-rose-400/70 pt-0.5">14:01:45</div>
      <div className="flex items-center justify-center w-4 h-4 rounded-full bg-rose-500/20 text-rose-400 mt-0.5">
      <X className="text-[10px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="flex-1">
      <span className="font-code-sm text-code-sm text-rose-200">High failure rate detected in <span className="font-bold">Production</span> environment.</span>
      </div>
      </div>
      {/* Log Item */}
      <div className="flex items-start gap-3 p-1.5 rounded hover-surface border border-transparent hover:border-outline-variant/50">
      <div className="w-16 font-code-sm text-[10px] text-on-surface-variant pt-0.5">13:58:20</div>
      <div className="flex items-center justify-center w-4 h-4 rounded-full bg-amber-500/20 text-amber-400 mt-0.5">
      <BadgeHelp className="text-[10px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="flex-1">
      <span className="font-code-sm text-code-sm text-on-surface">Supervisor 'SYNC_MAIN' initiated retry sequence.</span>
      </div>
      </div>
      {/* Log Item */}
      <div className="flex items-start gap-3 p-1.5 rounded hover-surface border border-transparent hover:border-outline-variant/50">
      <div className="w-16 font-code-sm text-[10px] text-on-surface-variant pt-0.5">13:55:02</div>
      <div className="flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 mt-0.5">
      <Check className="text-[10px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="flex-1">
      <span className="font-code-sm text-code-sm text-on-surface">Job <span className="text-primary">#222</span> recovered successfully.</span>
      </div>
      </div>
      {/* Log Item */}
      <div className="flex items-start gap-3 p-1.5 rounded hover-surface border border-transparent hover:border-outline-variant/50">
      <div className="w-16 font-code-sm text-[10px] text-on-surface-variant pt-0.5">13:50:11</div>
      <div className="flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 mt-0.5">
      <Check className="text-[10px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="flex-1">
      <span className="font-code-sm text-code-sm text-on-surface">Job <span className="text-primary">#221</span> recovered successfully.</span>
      </div>
      </div>
      </div>
      </div>
      </div> {/* End Bento Grid */}
      </div> {/* End Canvas */}
      </main>
    </>
  );
}
