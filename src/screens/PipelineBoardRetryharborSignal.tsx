// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Pipeline Board - RetryHarbor Signal
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Activity, BadgeHelp, Ban, Bell, CheckCircle2, CircleHelp, Clock, Ellipsis, GitBranch, LayoutDashboard, ListFilter, LogOut, Menu, RadioTower, Search, SlidersHorizontal, TriangleAlert, Users } from "lucide-react";


export type PipelineBoardRetryharborSignalActionId = "menu-1" | "sensors-2" | "notifications-3" | "oo-4" | "filter-5" | "assignee-6" | "new-record-7" | "promote-to-recovery-8" | "more-horiz-9" | "operations-1" | "pipeline-2" | "insights-3" | "settings-4" | "help-5" | "logout-6";

export interface PipelineBoardRetryharborSignalProps {
  actions?: Partial<Record<PipelineBoardRetryharborSignalActionId, () => void>>;

}

export function PipelineBoardRetryharborSignal({ actions }: PipelineBoardRetryharborSignalProps) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="bg-surface-container dark:bg-surface-container docked h-screen left-0 w-[240px] border-r border-outline-variant dark:border-outline-variant flat no-shadows flex flex-col h-full py-container-padding-md hidden md:flex flex-shrink-0 z-40 transition-colors duration-150 ease-in-out">
      <div className="px-container-padding-md mb-8 flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-lg">RH</div>
      <div>
      <h1 className="font-label-caps text-label-caps font-bold text-primary">RetryHarbor</h1>
      <p className="font-code-sm text-code-sm text-on-surface-variant">Signal Control</p>
      </div>
      </div>
      <ul className="flex flex-col flex-grow gap-1 px-container-padding-sm">
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out font-label-caps text-label-caps" href="#" data-action-id="operations-1" onClick={(event) => { event.preventDefault(); actions?.["operations-1"]?.(); }}>
      <LayoutDashboard className="text-[18px]" aria-hidden={true} focusable="false" />
                          Operations
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-primary dark:text-primary bg-surface-variant dark:bg-surface-variant border-r-2 border-primary hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out font-label-caps text-label-caps" href="#" data-action-id="pipeline-2" onClick={(event) => { event.preventDefault(); actions?.["pipeline-2"]?.(); }}>
      <GitBranch className="text-[18px] icon-fill" aria-hidden={true} focusable="false" />
                          Pipeline
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out font-label-caps text-label-caps" href="#" data-action-id="insights-3" onClick={(event) => { event.preventDefault(); actions?.["insights-3"]?.(); }}>
      <Activity className="text-[18px]" aria-hidden={true} focusable="false" />
                          Insights
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out font-label-caps text-label-caps" href="#" data-action-id="settings-4" onClick={(event) => { event.preventDefault(); actions?.["settings-4"]?.(); }}>
      <SlidersHorizontal className="text-[18px]" aria-hidden={true} focusable="false" />
                          Settings
                      </a>
      </li>
      </ul>
      <ul className="flex flex-col gap-1 mt-auto px-container-padding-sm">
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out font-label-caps text-label-caps" href="#" data-action-id="help-5" onClick={(event) => { event.preventDefault(); actions?.["help-5"]?.(); }}>
      <CircleHelp className="text-[18px]" aria-hidden={true} focusable="false" />
                          Help
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-bright dark:hover:bg-surface-bright text-on-surface transition-colors duration-150 ease-in-out font-label-caps text-label-caps" href="#" data-action-id="logout-6" onClick={(event) => { event.preventDefault(); actions?.["logout-6"]?.(); }}>
      <LogOut className="text-[18px]" aria-hidden={true} focusable="false" />
                          Logout
                      </a>
      </li>
      </ul>
      </nav>
      {/* Main Content Area */}
      <div className="flex-grow flex flex-col h-screen overflow-hidden">
      {/* TopAppBar */}
      <header className="bg-surface-dim dark:bg-surface-dim docked full-width top-0 z-50 border-b border-outline-variant dark:border-outline-variant flat no-shadows flex justify-between items-center h-14 px-gutter w-full flex-shrink-0">
      <div className="flex items-center gap-4">
      {/* Mobile Menu Button (hidden on md) */}
      <button className="md:hidden text-on-surface-variant hover:text-on-surface p-1 rounded hover:bg-surface-bright transition-colors" type="button" aria-label="Menu" data-action-id="menu-1" onClick={actions?.["menu-1"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      <div className="font-headline-md text-headline-md font-bold tracking-tight text-primary dark:text-primary flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" title="System Online"></div>
                          RetryHarbor Signal
                      </div>
      </div>
      <div className="flex-grow max-w-md mx-8 hidden sm:flex items-center bg-surface-container rounded-DEFAULT border border-outline-variant focus-within:border-primary focus-within:ring-1 focus-within:ring-primary overflow-hidden h-8">
      <Search className="text-on-surface-variant pl-2 text-[18px]" aria-hidden={true} focusable="false" />
      <input className="bg-transparent border-none text-body-sm text-on-surface focus:ring-0 w-full px-2 py-1 placeholder-on-surface-variant h-full font-code-sm" placeholder="Search records by ID..." type="text" />
      </div>
      <div className="flex items-center gap-1 text-primary dark:text-primary">
      <button className="p-2 rounded-full hover:bg-surface-bright dark:hover:bg-surface-bright transition-colors duration-200" type="button" aria-label="Sensors" data-action-id="sensors-2" onClick={actions?.["sensors-2"]}>
      <RadioTower aria-hidden={true} focusable="false" />
      </button>
      <button className="p-2 rounded-full hover:bg-surface-bright dark:hover:bg-surface-bright transition-colors duration-200 relative" type="button" aria-label="Notifications" data-action-id="notifications-3" onClick={actions?.["notifications-3"]}>
      <Bell aria-hidden={true} focusable="false" />
      <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full"></span>
      </button>
      <button className="p-1 rounded-full hover:bg-surface-bright dark:hover:bg-surface-bright transition-colors duration-200 ml-2" type="button" data-action-id="oo-4" onClick={actions?.["oo-4"]}>
      <div className="w-7 h-7 rounded-full bg-surface-variant border border-outline-variant flex items-center justify-center text-on-surface-variant font-label-caps text-[10px] font-bold">
                              OO
                          </div>
      </button>
      </div>
      </header>
      {/* Board Toolbar */}
      <div className="bg-surface border-b border-outline-variant px-gutter py-2 flex items-center justify-between flex-shrink-0 z-30">
      <div className="flex items-center gap-4">
      <h2 className="font-title-sm text-title-sm text-on-surface">Active Pipeline</h2>
      <div className="h-4 w-px bg-outline-variant"></div>
      <div className="flex gap-2">
      <button className="px-3 py-1 bg-surface-container border border-outline-variant rounded text-body-sm text-on-surface hover:bg-surface-bright transition-colors flex items-center gap-1" type="button" data-action-id="filter-5" onClick={actions?.["filter-5"]}>
      <ListFilter className="text-[16px]" aria-hidden={true} focusable="false" />
                              Filter
                          </button>
      <button className="px-3 py-1 bg-surface-container border border-outline-variant rounded text-body-sm text-on-surface hover:bg-surface-bright transition-colors flex items-center gap-1" type="button" data-action-id="assignee-6" onClick={actions?.["assignee-6"]}>
      <Users className="text-[16px]" aria-hidden={true} focusable="false" />
                              Assignee
                          </button>
      </div>
      </div>
      <div className="flex items-center gap-2">
      <span className="text-body-sm text-on-surface-variant mr-2">12 Active Records</span>
      <button className="px-3 py-1 bg-primary text-on-primary rounded font-title-sm text-title-sm hover:bg-primary-container transition-colors shadow-[0_0_8px_rgba(251,191,36,0.3)]" type="button" data-action-id="new-record-7" onClick={actions?.["new-record-7"]}>
                          + New Record
                       </button>
      </div>
      </div>
      {/* Kanban Board Canvas */}
      <div className="flex-grow overflow-x-auto overflow-y-hidden bg-background p-gutter">
      <div className="flex h-full gap-4 min-w-max items-start">
      {/* Lane: Ingestion */}
      <div className="w-72 flex flex-col h-full max-h-full bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden w-full md:w-72 md:flex-shrink-0">
      <div className="p-3 border-b border-outline-variant bg-surface-dim flex justify-between items-center sticky top-0 z-10">
      <div className="flex items-center gap-2">
      <h3 className="font-label-caps text-label-caps text-on-surface">Ingestion</h3>
      <span className="bg-surface-variant text-on-surface-variant px-1.5 py-0.5 rounded text-[10px] font-bold">3</span>
      </div>
      </div>
      <div className="p-2 overflow-y-auto flex-grow flex flex-col gap-2 custom-scrollbar">
      {/* Card 1 */}
      <div className="bg-surface-dim border border-outline-variant rounded-lg p-3 hover:bg-surface-bright hover:border-primary transition-colors cursor-pointer group shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
      <div className="flex justify-between items-start mb-2">
      <span className="font-code-sm text-code-sm text-primary">REQ-8921</span>
      <div className="bg-tertiary-container/20 text-tertiary-container px-2 py-0.5 rounded-full font-label-caps text-label-caps flex items-center gap-1">
      <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container"></span>
                                          New
                                      </div>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface mb-3 line-clamp-2">Inbound payload from Gateway API. Awaiting schema validation.</p>
      <div className="flex justify-between items-center mt-auto pt-2 border-t border-outline-variant/50">
      <div className="flex items-center gap-1 text-on-surface-variant font-code-sm text-code-sm">
      <Clock className="text-[14px]" aria-hidden={true} focusable="false" />
                                          2m
                                      </div>
      <div className="w-6 h-6 rounded-full bg-surface-variant border border-outline-variant flex items-center justify-center text-on-surface-variant font-label-caps text-[9px] font-bold" title="Unassigned">
                                          --
                                      </div>
      </div>
      </div>
      {/* Card 2 */}
      <div className="bg-surface-dim border border-outline-variant rounded-lg p-3 hover:bg-surface-bright hover:border-primary transition-colors cursor-pointer group shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
      <div className="flex justify-between items-start mb-2">
      <span className="font-code-sm text-code-sm text-primary">REQ-8922</span>
      <div className="bg-tertiary-container/20 text-tertiary-container px-2 py-0.5 rounded-full font-label-caps text-label-caps flex items-center gap-1">
      <span className="w-1.5 h-1.5 rounded-full bg-tertiary-container"></span>
                                          New
                                      </div>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface mb-3 line-clamp-2">Batch transaction log sync. Large payload size detected.</p>
      <div className="flex justify-between items-center mt-auto pt-2 border-t border-outline-variant/50">
      <div className="flex items-center gap-1 text-on-surface-variant font-code-sm text-code-sm">
      <Clock className="text-[14px]" aria-hidden={true} focusable="false" />
                                          5m
                                      </div>
      <div className="w-6 h-6 rounded-full bg-surface-variant border border-outline-variant flex items-center justify-center text-on-surface-variant font-label-caps text-[9px] font-bold" title="Unassigned">
                                          --
                                      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Lane: Processing */}
      <div className="w-72 flex flex-col h-full max-h-full bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden w-full md:w-72 md:flex-shrink-0">
      <div className="p-3 border-b border-outline-variant bg-surface-dim flex justify-between items-center sticky top-0 z-10 border-t-2 border-t-secondary">
      <div className="flex items-center gap-2">
      <h3 className="font-label-caps text-label-caps text-on-surface">Processing</h3>
      <span className="bg-surface-variant text-on-surface-variant px-1.5 py-0.5 rounded text-[10px] font-bold">2</span>
      </div>
      </div>
      <div className="p-2 overflow-y-auto flex-grow flex flex-col gap-2 custom-scrollbar">
      {/* Card 3 */}
      <div className="bg-surface-dim border border-outline-variant rounded-lg p-3 hover:bg-surface-bright hover:border-primary transition-colors cursor-pointer group shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
      <div className="flex justify-between items-start mb-2">
      <span className="font-code-sm text-code-sm text-primary">PRC-4091</span>
      <div className="bg-secondary/20 text-secondary px-2 py-0.5 rounded-full font-label-caps text-label-caps flex items-center gap-1">
      <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                                          Active
                                      </div>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface mb-3 line-clamp-2">Normalizing user activity metrics against reference data.</p>
      <div className="w-full bg-surface-container h-1 rounded-full mb-3 overflow-hidden">
      <div className="bg-secondary h-full" style={{width: "65%"}}></div>
      </div>
      <div className="flex justify-between items-center mt-auto pt-2 border-t border-outline-variant/50">
      <div className="flex items-center gap-1 text-on-surface-variant font-code-sm text-code-sm">
      <Clock className="text-[14px]" aria-hidden={true} focusable="false" />
                                          14m
                                      </div>
      <div className="w-6 h-6 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label-caps text-[9px] font-bold" title="Sarah Jenks">
                                          SJ
                                      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Lane: Validation */}
      <div className="w-72 flex flex-col h-full max-h-full bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden w-full md:w-72 md:flex-shrink-0">
      <div className="p-3 border-b border-outline-variant bg-surface-dim flex justify-between items-center sticky top-0 z-10 border-t-2 border-t-primary-container">
      <div className="flex items-center gap-2">
      <h3 className="font-label-caps text-label-caps text-on-surface">Validation</h3>
      <span className="bg-surface-variant text-on-surface-variant px-1.5 py-0.5 rounded text-[10px] font-bold">1</span>
      </div>
      </div>
      <div className="p-2 overflow-y-auto flex-grow flex flex-col gap-2 custom-scrollbar">
      {/* Card 4 (Warning) */}
      <div className="bg-surface-dim border border-outline-variant rounded-lg p-3 hover:bg-surface-bright hover:border-primary transition-colors cursor-pointer group shadow-[0_2px_4px_rgba(0,0,0,0.2)] relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-surface-tint"></div>
      <div className="flex justify-between items-start mb-2 pl-2">
      <span className="font-code-sm text-code-sm text-primary">VAL-1102</span>
      <div className="bg-surface-tint/20 text-surface-tint px-2 py-0.5 rounded-full font-label-caps text-label-caps flex items-center gap-1">
      <span className="w-1.5 h-1.5 rounded-full bg-surface-tint"></span>
                                          Hold
                                      </div>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface mb-3 line-clamp-2 pl-2">Checksum mismatch on secondary index. Requires manual override.</p>
      <div className="flex justify-between items-center mt-auto pt-2 border-t border-outline-variant/50 pl-2">
      <div className="flex items-center gap-1 text-surface-tint font-code-sm text-code-sm">
      <TriangleAlert className="text-[14px]" aria-hidden={true} focusable="false" />
                                          45m
                                      </div>
      <div className="flex gap-1">
      <button className="p-1 text-on-surface-variant hover:text-primary transition-colors bg-surface-container rounded" title="Promote to Recovery" type="button" data-action-id="promote-to-recovery-8" onClick={actions?.["promote-to-recovery-8"]}>
      <BadgeHelp className="text-[14px]" aria-hidden={true} focusable="false" />
      </button>
      <div className="w-6 h-6 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center font-label-caps text-[9px] font-bold" title="Mike Ross">
                                              MR
                                          </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Lane: Recovery */}
      <div className="w-72 flex flex-col h-full max-h-full bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden w-full md:w-72 md:flex-shrink-0">
      <div className="p-3 border-b border-outline-variant bg-surface-dim flex justify-between items-center sticky top-0 z-10 border-t-2 border-t-error">
      <div className="flex items-center gap-2">
      <h3 className="font-label-caps text-label-caps text-on-surface">Recovery</h3>
      <span className="bg-surface-variant text-on-surface-variant px-1.5 py-0.5 rounded text-[10px] font-bold">2</span>
      </div>
      </div>
      <div className="p-2 overflow-y-auto flex-grow flex flex-col gap-2 custom-scrollbar">
      {/* Card 5 (Fatal) */}
      <div className="bg-surface-dim border border-error/50 rounded-lg p-3 hover:bg-surface-bright transition-colors cursor-pointer group shadow-[0_0_8px_rgba(255,180,171,0.15)] relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-error"></div>
      <div className="flex justify-between items-start mb-2 pl-2">
      <span className="font-code-sm text-code-sm text-error">ERR-9934</span>
      <div className="bg-error/20 text-error px-2 py-0.5 rounded-full font-label-caps text-label-caps flex items-center gap-1 border border-error/30">
      <Ban className="text-[12px] icon-fill" aria-hidden={true} focusable="false" />
                                          Fatal
                                      </div>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface mb-3 line-clamp-2 pl-2">Connection timeout to legacy DB. Max retry limit reached (5/5).</p>
      <div className="flex justify-between items-center mt-auto pt-2 border-t border-outline-variant/50 pl-2">
      <div className="flex items-center gap-1 text-error font-code-sm text-code-sm">
      <Clock className="text-[14px]" aria-hidden={true} focusable="false" />
                                          2h 14m
                                      </div>
      <div className="w-6 h-6 rounded-full bg-surface-variant border border-outline-variant flex items-center justify-center text-on-surface-variant font-label-caps text-[9px] font-bold" title="Unassigned">
                                          --
                                      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Lane: Final State */}
      <div className="w-72 flex flex-col h-full max-h-full bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden opacity-80 w-full md:w-72 md:flex-shrink-0">
      <div className="p-3 border-b border-outline-variant bg-surface-dim flex justify-between items-center sticky top-0 z-10 border-t-2 border-t-outline">
      <div className="flex items-center gap-2">
      <h3 className="font-label-caps text-label-caps text-on-surface">Final State</h3>
      <span className="bg-surface-variant text-on-surface-variant px-1.5 py-0.5 rounded text-[10px] font-bold">24</span>
      </div>
      <button className="text-on-surface-variant hover:text-on-surface" type="button" aria-label="More Horiz" data-action-id="more-horiz-9" onClick={actions?.["more-horiz-9"]}><Ellipsis className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      </div>
      <div className="p-2 overflow-y-auto flex-grow flex flex-col gap-2 custom-scrollbar">
      {/* Card 6 (Completed) */}
      <div className="bg-surface-dim border border-outline-variant/50 rounded-lg p-3 opacity-70 hover:opacity-100 transition-opacity cursor-pointer">
      <div className="flex justify-between items-start mb-2">
      <span className="font-code-sm text-code-sm text-on-surface-variant line-through decoration-outline-variant">FIN-8820</span>
      <div className="text-outline px-1 py-0.5 font-label-caps text-label-caps flex items-center gap-1">
      <CheckCircle2 className="text-[14px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface-variant mb-3 line-clamp-1 text-xs">Successfully routed to long-term storage.</p>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      <style>{`
              /* Custom Scrollbar for Lanes */
              .custom-scrollbar::-webkit-scrollbar {
                  width: 4px;
              }
              .custom-scrollbar::-webkit-scrollbar-track {
                  background: transparent;
              }
              .custom-scrollbar::-webkit-scrollbar-thumb {
                  background-color: #4f4633; /* outline-variant */
                  border-radius: 4px;
              }
              /* Custom Scrollbar for Board Canvas */
              .flex-grow.overflow-x-auto::-webkit-scrollbar {
                  height: 8px;
              }
              .flex-grow.overflow-x-auto::-webkit-scrollbar-track {
                  background: #060e20; /* surface-container-lowest */
              }
              .flex-grow.overflow-x-auto::-webkit-scrollbar-thumb {
                  background-color: #2d3449; /* surface-variant */
                  border-radius: 4px;
              }
          `}</style>
    </>
  );
}
