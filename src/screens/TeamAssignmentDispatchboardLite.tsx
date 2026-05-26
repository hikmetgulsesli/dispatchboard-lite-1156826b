// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Team Assignment - DispatchBoard Lite
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowLeftRight, BarChart3, Bell, BellRing, CheckCircle2, CircleHelp, ClipboardCheck, Clock, GripHorizontal, Headphones, LayoutDashboard, ListFilter, Menu, Package, Plus, Search, Settings, Terminal, TriangleAlert, User, Users } from "lucide-react";


export type TeamAssignmentDispatchboardLiteActionId = "new-dispatch-1" | "menu-2" | "notifications-3" | "settings-4" | "help-5" | "filter-6" | "assign-7" | "move-all-to-alpha-8" | "assign-9" | "ping-team-10" | "view-all-11" | "operations-1" | "queue-2" | "teams-3" | "insights-4" | "support-5" | "logs-6";

export interface TeamAssignmentDispatchboardLiteProps {
  actions?: Partial<Record<TeamAssignmentDispatchboardLiteActionId, () => void>>;
}

export function TeamAssignmentDispatchboardLite({ actions }: TeamAssignmentDispatchboardLiteProps) {
  return (
    <>
      {/* SideNavBar Component */}
      <nav className="bg-primary text-on-primary flex flex-col h-screen py-container-padding z-50 fixed left-0 top-0 w-sidebar-width border-r border-outline-variant/10 hidden md:flex">
      <div className="px-container-padding mb-8 flex items-center gap-stack-default">
      <Package aria-label="Dispatch Logo" className="text-headline-lg font-headline-lg text-on-primary" aria-hidden={true} focusable="false" />
      <div>
      <h1 className="text-headline-lg font-headline-lg font-bold text-on-primary tracking-tight">D-Board</h1>
      <p className="text-label-md font-label-md text-on-primary/70">Lite Edition</p>
      </div>
      </div>
      <div className="px-stack-default mb-6">
      <button className="w-full bg-secondary-fixed text-on-secondary-fixed text-label-md font-label-md py-stack-default px-gutter rounded-DEFAULT flex items-center justify-center gap-stack-compact hover:bg-secondary-fixed-dim transition-colors" type="button" data-action-id="new-dispatch-1" onClick={actions?.["new-dispatch-1"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" />
                      New Dispatch
                  </button>
      </div>
      <ul className="flex-1 flex flex-col gap-unit px-stack-default">
      <li>
      <a className="flex items-center gap-stack-default px-gutter py-stack-default rounded-DEFAULT text-label-md font-label-md text-on-primary/70 hover:bg-on-primary/10 transition-colors" href="#" data-action-id="operations-1" onClick={actions?.["operations-1"]}>
      <LayoutDashboard className="text-[18px]" aria-hidden={true} focusable="false" />
                          Operations
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-stack-default px-gutter py-stack-default rounded-DEFAULT text-label-md font-label-md text-on-primary/70 hover:bg-on-primary/10 transition-colors" href="#" data-action-id="queue-2" onClick={actions?.["queue-2"]}>
      <GripHorizontal className="text-[18px]" aria-hidden={true} focusable="false" />
                          Queue
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-stack-default px-gutter py-stack-default rounded-DEFAULT text-label-md font-label-md bg-secondary-container/10 border-l-4 border-primary-fixed-dim text-on-primary translate-x-1 transition-transform duration-200" href="#" data-action-id="teams-3" onClick={actions?.["teams-3"]}>
      <Users className="text-[18px] fill-icon" aria-hidden={true} focusable="false" />
                          Teams
                      </a>
      </li>
      <li>
      <a className="flex items-center gap-stack-default px-gutter py-stack-default rounded-DEFAULT text-label-md font-label-md text-on-primary/70 hover:bg-on-primary/10 transition-colors" href="#" data-action-id="insights-4" onClick={actions?.["insights-4"]}>
      <BarChart3 className="text-[18px]" aria-hidden={true} focusable="false" />
                          Insights
                      </a>
      </li>
      </ul>
      <div className="mt-auto border-t border-outline-variant/10 pt-stack-default px-stack-default flex flex-col gap-unit">
      <a className="flex items-center gap-stack-default px-gutter py-stack-default rounded-DEFAULT text-label-md font-label-md text-on-primary/70 hover:bg-on-primary/10 transition-colors" href="#" data-action-id="support-5" onClick={actions?.["support-5"]}>
      <Headphones className="text-[18px]" aria-hidden={true} focusable="false" />
                      Support
                  </a>
      <a className="flex items-center gap-stack-default px-gutter py-stack-default rounded-DEFAULT text-label-md font-label-md text-on-primary/70 hover:bg-on-primary/10 transition-colors" href="#" data-action-id="logs-6" onClick={actions?.["logs-6"]}>
      <Terminal className="text-[18px]" aria-hidden={true} focusable="false" />
                      Logs
                  </a>
      </div>
      </nav>
      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0 md:ml-sidebar-width h-screen bg-background">
      {/* TopAppBar Component */}
      <header className="bg-surface text-primary flex justify-between items-center w-full px-gutter h-12 z-40 border-b border-outline-variant full-width top-0 shrink-0">
      <div className="flex items-center gap-gutter flex-1">
      <div className="md:hidden flex items-center">
      <button className="text-on-surface-variant p-unit hover:bg-surface-container-low rounded-DEFAULT" type="button" aria-label="Menu" data-action-id="menu-2" onClick={actions?.["menu-2"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      </div>
      <h2 className="text-headline-md font-headline-md font-bold text-primary hidden md:block">DispatchBoard Lite</h2>
      <div className="relative w-64 ml-4 hidden md:block">
      <Search className="absolute left-stack-default top-1/2 -translate-y-1/2 text-on-surface-variant text-[16px]" aria-hidden={true} focusable="false" />
      <input className="w-full h-8 pl-8 pr-stack-default bg-surface-container-lowest border border-outline-variant rounded-DEFAULT text-body-sm font-body-sm focus:border-primary focus:ring-0 text-on-surface placeholder:text-on-surface-variant/60" placeholder="Search..." type="text" />
      </div>
      </div>
      <div className="flex items-center gap-unit">
      <button aria-label="notifications" className="text-secondary p-stack-compact rounded-DEFAULT hover:bg-surface-container-low transition-colors" type="button" data-action-id="notifications-3" onClick={actions?.["notifications-3"]}>
      <Bell className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="settings" className="text-secondary p-stack-compact rounded-DEFAULT hover:bg-surface-container-low transition-colors" type="button" data-action-id="settings-4" onClick={actions?.["settings-4"]}>
      <Settings className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button aria-label="help" className="text-secondary p-stack-compact rounded-DEFAULT hover:bg-surface-container-low transition-colors" type="button" data-action-id="help-5" onClick={actions?.["help-5"]}>
      <CircleHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <div className="ml-stack-default w-8 h-8 rounded-full bg-surface-variant border border-outline-variant flex items-center justify-center overflow-hidden shrink-0">
      <User className="text-on-surface-variant text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      </header>
      {/* Canvas Area */}
      <main className="flex-1 overflow-auto p-container-padding flex flex-col gap-gutter">
      {/* Action Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-stack-default mb-stack-default shrink-0">
      <div>
      <h1 className="text-headline-lg font-headline-lg font-bold text-on-surface">Team Assignment</h1>
      </div>
      <div className="flex items-center gap-stack-default w-full sm:w-auto">
      <div className="relative flex-1 sm:w-64">
      <Search className="absolute left-stack-default top-1/2 -translate-y-1/2 text-on-surface-variant text-[16px]" aria-hidden={true} focusable="false" />
      <input className="w-full h-[32px] pl-8 pr-stack-default bg-surface-container-lowest border border-outline-variant rounded-DEFAULT text-body-sm font-body-sm focus:border-primary focus:ring-0 text-on-surface placeholder:text-on-surface-variant/60" placeholder="Search teams or jobs..." type="text" />
      </div>
      <button className="h-[32px] px-gutter bg-surface-container-lowest border border-outline-variant rounded-DEFAULT text-label-md font-label-md text-on-surface flex items-center gap-unit hover:bg-surface-container-low transition-colors" type="button" data-action-id="filter-6" onClick={actions?.["filter-6"]}>
      <ListFilter className="text-[16px]" aria-hidden={true} focusable="false" />
                              Filter
                          </button>
      </div>
      </div>
      {/* Content Split Layout */}
      <div className="flex flex-col xl:flex-row gap-container-padding flex-1 min-h-0">
      {/* Left: Teams Grid */}
      <div className="flex-1 overflow-auto bg-background pr-unit pb-unit">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-stack-default content-start">
      {/* Team Card 1 */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-stack-default flex flex-col gap-stack-default hover:border-outline transition-colors">
      <div className="flex justify-between items-start">
      <div>
      <h3 className="text-label-md font-label-md text-on-surface flex items-center gap-unit">
      <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
                                              Team Alpha
                                          </h3>
      <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">4 Active Jobs</p>
      </div>
      </div>
      <div className="flex flex-col gap-unit mt-auto pt-stack-compact border-t border-outline-variant/50">
      <label className="text-[10px] font-label-md text-on-surface-variant uppercase tracking-wider">Quick Assign</label>
      <div className="flex gap-unit">
      <select className="flex-1 h-[28px] text-body-sm font-body-sm bg-surface border border-outline-variant rounded-DEFAULT px-unit focus:ring-0 focus:border-primary py-0">
      <option>Job #405 (Pending)</option>
      <option>Job #406 (Unassigned)</option>
      </select>
      <button className="h-[28px] px-stack-default bg-primary text-on-primary rounded-DEFAULT text-label-md font-label-md hover:bg-primary/90" type="button" data-action-id="assign-7" onClick={actions?.["assign-7"]}>Assign</button>
      </div>
      </div>
      </div>
      {/* Team Card 2 (Issue State) */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-stack-default flex flex-col gap-stack-default hover:border-outline transition-colors relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-error"></div>
      <div className="flex justify-between items-start">
      <div>
      <h3 className="text-label-md font-label-md text-on-surface flex items-center gap-unit">
      <span className="w-2 h-2 rounded-full bg-error inline-block"></span>
                                              Team Beta
                                          </h3>
      <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">2 Active Jobs</p>
      </div>
      <span className="bg-error-container text-on-error-container text-[10px] font-label-md px-2 py-0.5 rounded-DEFAULT border border-error/20 flex items-center gap-1">
      <TriangleAlert className="text-[12px]" aria-hidden={true} focusable="false" />
                                          Missing Member
                                      </span>
      </div>
      <div className="flex flex-col gap-unit mt-auto pt-stack-compact border-t border-outline-variant/50">
      <label className="text-[10px] font-label-md text-on-surface-variant uppercase tracking-wider">Reassign Workload</label>
      <div className="flex gap-unit">
      <button className="flex-1 h-[28px] bg-surface border border-outline-variant text-on-surface rounded-DEFAULT text-label-md font-label-md hover:bg-surface-container-low flex items-center justify-center gap-unit" type="button" data-action-id="move-all-to-alpha-8" onClick={actions?.["move-all-to-alpha-8"]}>
      <ArrowLeftRight className="text-[14px]" aria-hidden={true} focusable="false" />
                                              Move All to Alpha
                                          </button>
      </div>
      </div>
      </div>
      {/* Team Card 3 */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-stack-default flex flex-col gap-stack-default hover:border-outline transition-colors">
      <div className="flex justify-between items-start">
      <div>
      <h3 className="text-label-md font-label-md text-on-surface flex items-center gap-unit">
      <span className="w-2 h-2 rounded-full bg-secondary-fixed-dim inline-block"></span>
                                              Team Gamma
                                          </h3>
      <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">0 Active Jobs</p>
      </div>
      <span className="bg-surface-container text-on-surface-variant text-[10px] font-label-md px-2 py-0.5 rounded-DEFAULT border border-outline-variant/50">
                                          Idle (2h)
                                      </span>
      </div>
      <div className="flex flex-col gap-unit mt-auto pt-stack-compact border-t border-outline-variant/50">
      <label className="text-[10px] font-label-md text-on-surface-variant uppercase tracking-wider">Quick Assign</label>
      <div className="flex gap-unit">
      <select className="flex-1 h-[28px] text-body-sm font-body-sm bg-surface border border-outline-variant rounded-DEFAULT px-unit focus:ring-0 focus:border-primary py-0">
      <option>Select Job...</option>
      <option>Job #405 (Pending)</option>
      <option>Job #406 (Unassigned)</option>
      </select>
      <button className="h-[28px] px-stack-default bg-surface border border-outline-variant text-on-surface rounded-DEFAULT text-label-md font-label-md hover:bg-surface-container-low opacity-50 cursor-not-allowed" type="button" data-action-id="assign-9" onClick={actions?.["assign-9"]}>Assign</button>
      </div>
      </div>
      </div>
      {/* Team Card 4 (Stale) */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-stack-default flex flex-col gap-stack-default hover:border-outline transition-colors">
      <div className="flex justify-between items-start">
      <div>
      <h3 className="text-label-md font-label-md text-on-surface flex items-center gap-unit">
      <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim inline-block"></span>
                                              Team Delta
                                          </h3>
      <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">1 Active Job</p>
      </div>
      <span className="bg-tertiary-container text-on-tertiary-container text-[10px] font-label-md px-2 py-0.5 rounded-DEFAULT border border-tertiary/20 flex items-center gap-1">
      <Clock className="text-[12px]" aria-hidden={true} focusable="false" />
                                          Stale (Job #399)
                                      </span>
      </div>
      <div className="flex flex-col gap-unit mt-auto pt-stack-compact border-t border-outline-variant/50">
      <label className="text-[10px] font-label-md text-on-surface-variant uppercase tracking-wider">Quick Action</label>
      <div className="flex gap-unit">
      <button className="flex-1 h-[28px] bg-surface border border-outline-variant text-on-surface rounded-DEFAULT text-label-md font-label-md hover:bg-surface-container-low flex items-center justify-center gap-unit" type="button" data-action-id="ping-team-10" onClick={actions?.["ping-team-10"]}>
      <BellRing className="text-[14px]" aria-hidden={true} focusable="false" />
                                              Ping Team
                                          </button>
      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Right: Recent Activity Sidebar */}
      <div className="w-full xl:w-[320px] bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col shrink-0 overflow-hidden h-fit max-h-full">
      <div className="p-stack-default border-b border-outline-variant bg-surface flex justify-between items-center">
      <h3 className="text-label-md font-label-md text-on-surface">Recent Activity</h3>
      <button className="text-[10px] font-label-md text-primary hover:underline" type="button" data-action-id="view-all-11" onClick={actions?.["view-all-11"]}>View All</button>
      </div>
      <div className="flex-1 overflow-auto p-0 m-0 list-none">
      {/* Activity Item */}
      <div className="px-stack-default py-3 border-b border-outline-variant/50 flex gap-stack-default items-start hover:bg-surface transition-colors cursor-default">
      <CheckCircle2 className="text-secondary text-[18px] mt-0.5" aria-hidden={true} focusable="false" />
      <div>
      <p className="text-body-sm font-body-sm text-on-surface">
      <span className="font-bold">Team Beta</span> completed Job <span className="font-data-mono bg-surface-container px-1 rounded-sm">#402</span>
      </p>
      <p className="text-[11px] font-body-sm text-on-surface-variant mt-0.5">10 mins ago</p>
      </div>
      </div>
      {/* Activity Item */}
      <div className="px-stack-default py-3 border-b border-outline-variant/50 flex gap-stack-default items-start hover:bg-surface transition-colors cursor-default">
      <ClipboardCheck className="text-primary text-[18px] mt-0.5" aria-hidden={true} focusable="false" />
      <div>
      <p className="text-body-sm font-body-sm text-on-surface">
      <span className="font-bold">Dispatcher</span> assigned <span className="font-data-mono bg-surface-container px-1 rounded-sm">#405</span> to <span className="font-bold">Team Alpha</span>
      </p>
      <p className="text-[11px] font-body-sm text-on-surface-variant mt-0.5">25 mins ago</p>
      </div>
      </div>
      {/* Activity Item */}
      <div className="px-stack-default py-3 border-b border-outline-variant/50 flex gap-stack-default items-start hover:bg-surface transition-colors cursor-default">
      <TriangleAlert className="text-error text-[18px] mt-0.5" aria-hidden={true} focusable="false" />
      <div>
      <p className="text-body-sm font-body-sm text-on-surface">
      <span className="font-bold">Team Beta</span> reported missing member (Driver).
                                      </p>
      <p className="text-[11px] font-body-sm text-on-surface-variant mt-0.5">42 mins ago</p>
      </div>
      </div>
      {/* Activity Item */}
      <div className="px-stack-default py-3 flex gap-stack-default items-start hover:bg-surface transition-colors cursor-default">
      <Clock className="text-tertiary-container text-[18px] mt-0.5" aria-hidden={true} focusable="false" />
      <div>
      <p className="text-body-sm font-body-sm text-on-surface">
      <span className="font-bold">Team Delta</span> is stale on <span className="font-data-mono bg-surface-container px-1 rounded-sm">#399</span>.
                                      </p>
      <p className="text-[11px] font-body-sm text-on-surface-variant mt-0.5">1 hr ago</p>
      </div>
      </div>
      </div>
      </div>
      </div>
      </main>
      </div>
    </>
  );
}
