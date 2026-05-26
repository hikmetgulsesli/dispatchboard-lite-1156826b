// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Queue and Status Management - DispatchBoard Lite
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowUpDown, BadgeAlert, Ban, BarChart3, Bell, CheckCircle2, CircleHelp, Clock, GripHorizontal, Headphones, Info, LayoutDashboard, ListFilter, Menu, Navigation, Plus, Search, Settings, Terminal, Timer, TriangleAlert, Truck, UserPlus, Users } from "lucide-react";


export type QueueAndStatusManagementDispatchboardLiteActionId = "new-dispatch-1" | "menu-2" | "notifications-3" | "settings-4" | "help-5" | "filter-6" | "sort-7" | "assign-8" | "assign-9" | "update-10" | "resolve-11" | "operations-1" | "queue-2" | "teams-3" | "insights-4" | "support-5" | "logs-6";

export interface QueueAndStatusManagementDispatchboardLiteProps {
  actions?: Partial<Record<QueueAndStatusManagementDispatchboardLiteActionId, () => void>>;
}

export function QueueAndStatusManagementDispatchboardLite({ actions }: QueueAndStatusManagementDispatchboardLiteProps) {
  return (
    <>
      {/* SideNavBar (Shared Component) */}
      <nav className="hidden md:flex flex-col h-screen py-container-padding z-50 fixed left-0 top-0 w-sidebar-width border-r border-outline-variant/10 bg-primary dark:bg-primary-container">
      {/* Header */}
      <div className="px-gutter mb-6 flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-headline-md text-headline-md">D</div>
      <div>
      <h1 className="text-headline-lg font-headline-lg text-on-primary dark:text-on-primary-container">D-Board</h1>
      <p className="text-label-md font-label-md text-on-primary/70 dark:text-on-primary-container/70">Lite Edition</p>
      </div>
      </div>
      {/* CTA */}
      <div className="px-gutter mb-6">
      <button className="w-full py-2 bg-primary-fixed text-on-primary-fixed rounded font-label-md text-label-md flex items-center justify-center gap-2 hover:bg-primary-fixed-dim transition-colors" type="button" data-action-id="new-dispatch-1" onClick={actions?.["new-dispatch-1"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" />
                      New Dispatch
                  </button>
      </div>
      {/* Navigation Tabs */}
      <div className="flex-1 flex flex-col gap-1 px-2">
      {/* Operations (Inactive) */}
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 transition-colors" href="#" data-action-id="operations-1" onClick={actions?.["operations-1"]}>
      <LayoutDashboard aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Operations</span>
      </a>
      {/* Queue (Active) */}
      <a className="flex items-center gap-3 px-3 py-2 bg-secondary-container/10 border-l-4 border-primary-fixed-dim text-on-primary dark:text-on-primary-container translate-x-1 transition-transform duration-200" href="#" data-action-id="queue-2" onClick={actions?.["queue-2"]}>
      <GripHorizontal data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Queue</span>
      </a>
      {/* Teams (Inactive) */}
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 transition-colors" href="#" data-action-id="teams-3" onClick={actions?.["teams-3"]}>
      <Users aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Teams</span>
      </a>
      {/* Insights (Inactive) */}
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 transition-colors" href="#" data-action-id="insights-4" onClick={actions?.["insights-4"]}>
      <BarChart3 aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Insights</span>
      </a>
      </div>
      {/* Footer Tabs */}
      <div className="flex flex-col gap-1 px-2 mt-auto border-t border-outline-variant/10 pt-4">
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 transition-colors" href="#" data-action-id="support-5" onClick={actions?.["support-5"]}>
      <Headphones aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Support</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 transition-colors" href="#" data-action-id="logs-6" onClick={actions?.["logs-6"]}>
      <Terminal aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Logs</span>
      </a>
      </div>
      </nav>
      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0 md:ml-sidebar-width bg-background">
      {/* TopAppBar (Shared Component) */}
      <header className="flex justify-between items-center w-full px-gutter h-12 z-40 bg-surface dark:bg-surface-container border-b border-outline-variant dark:border-outline shrink-0">
      {/* Left: Brand/Mobile Nav Trigger & Search */}
      <div className="flex items-center gap-4">
      <button className="md:hidden text-primary dark:text-inverse-primary p-1 rounded hover:bg-surface-container-low" type="button" aria-label="Menu" data-action-id="menu-2" onClick={actions?.["menu-2"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      <span className="md:hidden text-headline-md font-headline-md font-bold text-primary dark:text-inverse-primary">DispatchBoard Lite</span>
      {/* Search Bar (on_left as per JSON) */}
      <div className="hidden md:flex relative items-center">
      <Search className="absolute left-2 text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <input className="h-8 pl-8 pr-3 text-body-sm font-body-sm bg-surface-container-lowest border border-outline-variant rounded focus:border-primary focus:ring-0 w-64 placeholder:text-on-surface-variant" placeholder="Search dispatches..." type="text" />
      </div>
      </div>
      {/* Right: Trailing Actions & Profile */}
      <div className="flex items-center gap-2">
      <button className="p-1.5 text-secondary dark:text-on-surface-variant rounded hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors" title="notifications" type="button" data-action-id="notifications-3" onClick={actions?.["notifications-3"]}>
      <Bell aria-hidden={true} focusable="false" />
      </button>
      <button className="p-1.5 text-secondary dark:text-on-surface-variant rounded hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors" title="settings" type="button" data-action-id="settings-4" onClick={actions?.["settings-4"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      <button className="p-1.5 text-secondary dark:text-on-surface-variant rounded hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors" title="help" type="button" data-action-id="help-5" onClick={actions?.["help-5"]}>
      <CircleHelp aria-hidden={true} focusable="false" />
      </button>
      <div className="h-6 w-[1px] bg-outline-variant mx-1"></div>
      <div className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center text-label-md font-label-md cursor-pointer ml-1" title="User profile">
                          U
                      </div>
      </div>
      </header>
      {/* Main Content Area */}
      <main className="flex-1 overflow-auto p-container-padding flex flex-col gap-4">
      {/* Action Toolbar (Persistent horizontal bar) */}
      <div className="flex items-center justify-between pb-2 border-b border-outline-variant">
      <div className="flex items-center gap-4">
      <h2 className="text-headline-md font-headline-md text-on-surface font-bold">Queue &amp; Status</h2>
      <div className="h-4 w-[1px] bg-outline-variant"></div>
      <div className="flex gap-2">
      <span className="px-2 py-0.5 bg-error-container text-on-error-container rounded text-label-md font-label-md flex items-center gap-1 cursor-pointer">
      <TriangleAlert className="text-[14px]" aria-hidden={true} focusable="false" /> 3 Critical
                              </span>
      <span className="px-2 py-0.5 bg-surface-variant text-on-surface-variant rounded text-label-md font-label-md cursor-pointer">
                                  12 Active
                              </span>
      </div>
      </div>
      <div className="flex items-center gap-2">
      <button className="h-8 px-3 bg-surface-container-lowest border border-outline-variant rounded text-body-sm font-body-sm text-on-surface flex items-center gap-2 hover:bg-surface-container-low transition-colors" type="button" data-action-id="filter-6" onClick={actions?.["filter-6"]}>
      <ListFilter className="text-[16px]" aria-hidden={true} focusable="false" /> Filter
                          </button>
      <button className="h-8 px-3 bg-surface-container-lowest border border-outline-variant rounded text-body-sm font-body-sm text-on-surface flex items-center gap-2 hover:bg-surface-container-low transition-colors" type="button" data-action-id="sort-7" onClick={actions?.["sort-7"]}>
      <ArrowUpDown className="text-[16px]" aria-hidden={true} focusable="false" /> Sort
                          </button>
      </div>
      </div>
      {/* Kanban/Lanes Workspace */}
      <div className="flex-1 flex gap-gutter pb-2 overflow-x-visible md:overflow-x-auto flex-col md:flex-row items-stretch md:items-start">
      {/* Lane: Queue */}
      <div className="flex flex-col min-w-[300px] w-full max-w-[360px] bg-surface-container rounded-lg border border-outline-variant/50">
      <div className="p-2 border-b border-outline-variant/50 flex justify-between items-center bg-surface-container-low rounded-t-lg">
      <h3 className="text-label-md font-label-md text-on-surface uppercase tracking-wider">Queue</h3>
      <span className="w-5 h-5 rounded bg-surface-variant text-on-surface-variant flex items-center justify-center text-data-mono font-data-mono text-[10px]">4</span>
      </div>
      <div className="flex-1 p-2 flex flex-col gap-stack-default overflow-y-auto">
      {/* Task Card 1 (Urgent) */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded flex flex-col p-2 gap-2 hover:bg-surface-bright cursor-grab active:cursor-grabbing transition-colors group">
      <div className="flex justify-between items-start">
      <span className="font-data-mono text-data-mono text-secondary">#DSP-8402</span>
      <span className="bg-error-container text-on-error-container font-label-md text-label-md px-1.5 py-0.5 rounded flex items-center gap-1">
      <BadgeAlert className="text-[12px]" aria-hidden={true} focusable="false" /> URGENT
                                      </span>
      </div>
      <div>
      <h4 className="font-body-sm text-body-sm font-semibold text-on-surface truncate">HVAC Failure - Sector 7G</h4>
      <p className="text-data-mono font-data-mono text-on-surface-variant mt-1 truncate">Loc: Industrial Complex Alpha</p>
      </div>
      <div className="flex items-center gap-1 text-error font-body-sm text-body-sm">
      <Timer className="text-[14px]" aria-hidden={true} focusable="false" /> 45m overdue SLA
                                  </div>
      <div className="flex justify-between items-center pt-2 border-t border-outline-variant/30 mt-auto">
      <div className="flex items-center gap-2">
      <div className="w-6 h-6 rounded border border-dashed border-outline text-outline flex items-center justify-center bg-surface-variant">
      <UserPlus className="text-[14px]" aria-hidden={true} focusable="false" />
      </div>
      <span className="font-label-md text-label-md text-secondary">Unassigned</span>
      </div>
      <button className="opacity-0 group-hover:opacity-100 font-label-md text-label-md text-primary hover:bg-surface-container-low px-2 py-1 rounded transition-colors" type="button" data-action-id="assign-8" onClick={actions?.["assign-8"]}>Assign</button>
      </div>
      </div>
      {/* Task Card 2 (Normal) */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded flex flex-col p-2 gap-2 hover:bg-surface-bright cursor-grab active:cursor-grabbing transition-colors group">
      <div className="flex justify-between items-start">
      <span className="font-data-mono text-data-mono text-secondary">#DSP-8415</span>
      </div>
      <div>
      <h4 className="font-body-sm text-body-sm font-semibold text-on-surface truncate">Routine Maintenance Check</h4>
      <p className="text-data-mono font-data-mono text-on-surface-variant mt-1 truncate">Loc: Substation Beta</p>
      </div>
      <div className="flex items-center gap-1 text-secondary font-body-sm text-body-sm">
      <Clock className="text-[14px]" aria-hidden={true} focusable="false" /> Scheduled: 14:00
                                  </div>
      <div className="flex justify-between items-center pt-2 border-t border-outline-variant/30 mt-auto">
      <div className="flex items-center gap-2">
      <div className="w-6 h-6 rounded border border-dashed border-outline text-outline flex items-center justify-center bg-surface-variant">
      <UserPlus className="text-[14px]" aria-hidden={true} focusable="false" />
      </div>
      <span className="font-label-md text-label-md text-secondary">Unassigned</span>
      </div>
      <button className="opacity-0 group-hover:opacity-100 font-label-md text-label-md text-primary hover:bg-surface-container-low px-2 py-1 rounded transition-colors" type="button" data-action-id="assign-9" onClick={actions?.["assign-9"]}>Assign</button>
      </div>
      </div>
      </div>
      </div>
      {/* Lane: En Route */}
      <div className="flex flex-col min-w-[300px] w-full max-w-[360px] bg-surface-container rounded-lg border border-outline-variant/50">
      <div className="p-2 border-b border-outline-variant/50 flex justify-between items-center bg-surface-container-low rounded-t-lg">
      <h3 className="text-label-md font-label-md text-on-surface uppercase tracking-wider">En Route</h3>
      <span className="w-5 h-5 rounded bg-primary text-on-primary flex items-center justify-center text-data-mono font-data-mono text-[10px]">2</span>
      </div>
      <div className="flex-1 p-2 flex flex-col gap-stack-default overflow-y-auto">
      {/* Task Card 3 */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded flex flex-col p-2 gap-2 hover:bg-surface-bright transition-colors group">
      <div className="flex justify-between items-start">
      <span className="font-data-mono text-data-mono text-secondary">#DSP-8399</span>
      <span className="bg-surface-variant text-on-surface-variant font-label-md text-label-md px-1.5 py-0.5 rounded flex items-center gap-1">
      <Truck className="text-[12px]" aria-hidden={true} focusable="false" /> Transit
                                      </span>
      </div>
      <div>
      <h4 className="font-body-sm text-body-sm font-semibold text-on-surface truncate">Network Outage Diagnostics</h4>
      <p className="text-data-mono font-data-mono text-on-surface-variant mt-1 truncate">Loc: Downtown Node</p>
      </div>
      <div className="flex items-center gap-1 text-secondary font-body-sm text-body-sm">
      <Navigation className="text-[14px]" aria-hidden={true} focusable="false" /> ETA: 12 mins
                                  </div>
      <div className="flex justify-between items-center pt-2 border-t border-outline-variant/30 mt-auto">
      <div className="flex items-center gap-2">
      <div className="w-6 h-6 rounded bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-label-md text-[10px]">T1</div>
      <span className="font-label-md text-label-md text-on-surface">Team Alpha</span>
      </div>
      <button className="font-label-md text-label-md text-primary hover:bg-surface-container-low px-2 py-1 rounded transition-colors border border-outline-variant/50" type="button" data-action-id="update-10" onClick={actions?.["update-10"]}>Update</button>
      </div>
      </div>
      </div>
      </div>
      {/* Lane: On Site */}
      <div className="flex flex-col min-w-[300px] w-full max-w-[360px] bg-surface-container rounded-lg border border-outline-variant/50">
      <div className="p-2 border-b border-outline-variant/50 flex justify-between items-center bg-surface-container-low rounded-t-lg">
      <h3 className="text-label-md font-label-md text-on-surface uppercase tracking-wider">On Site</h3>
      <span className="w-5 h-5 rounded bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center text-data-mono font-data-mono text-[10px]">1</span>
      </div>
      <div className="flex-1 p-2 flex flex-col gap-stack-default overflow-y-auto">
      {/* Task Card 4 (Blocked) */}
      <div className="bg-surface-container-lowest border-2 border-tertiary-fixed-dim rounded flex flex-col p-2 gap-2 hover:bg-surface-bright transition-colors group relative overflow-hidden">
      {/* Subtle blocker tint */}
      <div className="absolute inset-0 bg-tertiary-fixed/10 pointer-events-none"></div>
      <div className="flex justify-between items-start relative z-10">
      <span className="font-data-mono text-data-mono text-secondary">#DSP-8380</span>
      <span className="bg-tertiary-container text-on-tertiary-container font-label-md text-label-md px-1.5 py-0.5 rounded flex items-center gap-1">
      <Ban className="text-[12px]" aria-hidden={true} focusable="false" /> BLOCKED
                                      </span>
      </div>
      <div className="relative z-10">
      <h4 className="font-body-sm text-body-sm font-semibold text-on-surface truncate">Generator Installation</h4>
      <p className="text-data-mono font-data-mono text-on-surface-variant mt-1 truncate">Loc: Server Farm Delta</p>
      </div>
      <div className="flex items-start gap-1 text-on-tertiary-fixed-variant font-body-sm text-body-sm bg-tertiary-fixed/20 p-1.5 rounded relative z-10">
      <Info className="text-[14px] mt-0.5" aria-hidden={true} focusable="false" />
      <span className="text-[11px] leading-tight">Missing required part: TX-90 Module. Awaiting procurement.</span>
      </div>
      <div className="flex justify-between items-center pt-2 border-t border-outline-variant/30 mt-auto relative z-10">
      <div className="flex items-center gap-2">
      <div className="w-6 h-6 rounded bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-label-md text-[10px]">T3</div>
      <span className="font-label-md text-label-md text-on-surface">Team Charlie</span>
      </div>
      <button className="font-label-md text-label-md text-tertiary-container hover:bg-tertiary-fixed/30 px-2 py-1 rounded transition-colors border border-tertiary-fixed-dim" type="button" data-action-id="resolve-11" onClick={actions?.["resolve-11"]}>Resolve</button>
      </div>
      </div>
      </div>
      </div>
      {/* Lane: Completed */}
      <div className="flex flex-col min-w-[300px] w-full max-w-[360px] bg-surface-container rounded-lg border border-outline-variant/50 opacity-70 hover:opacity-100 transition-opacity">
      <div className="p-2 border-b border-outline-variant/50 flex justify-between items-center bg-surface-container-low rounded-t-lg">
      <h3 className="text-label-md font-label-md text-on-surface uppercase tracking-wider">Completed</h3>
      <span className="w-5 h-5 rounded bg-surface-variant text-on-surface-variant flex items-center justify-center text-data-mono font-data-mono text-[10px]">12</span>
      </div>
      <div className="flex-1 p-2 flex flex-col gap-stack-default overflow-y-auto">
      {/* Task Card 5 (Completed) */}
      <div className="bg-surface-container-lowest border border-outline-variant/50 rounded flex flex-col p-2 gap-2 opacity-80">
      <div className="flex justify-between items-start">
      <span className="font-data-mono text-data-mono text-outline line-through">#DSP-8350</span>
      <span className="text-primary font-label-md text-label-md flex items-center gap-1">
      <CheckCircle2 className="text-[16px]" aria-hidden={true} focusable="false" />
      </span>
      </div>
      <div>
      <h4 className="font-body-sm text-body-sm text-on-surface-variant truncate">Fiber Optic Splicing</h4>
      </div>
      <div className="flex justify-between items-center pt-2 mt-auto">
      <div className="flex items-center gap-2">
      <div className="w-5 h-5 rounded bg-surface-variant text-on-surface-variant flex items-center justify-center font-label-md text-[9px]">T2</div>
      </div>
      <span className="font-data-mono text-[10px] text-outline">Closed 10:42 AM</span>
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
