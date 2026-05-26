// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Field Operations - DispatchBoard Lite
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BarChart3, Bell, ChevronDown, CircleHelp, GripHorizontal, HardHat, Headphones, LayoutDashboard, Map, Menu, Pencil, Plus, Search, SearchX, Settings, Terminal, TriangleAlert, Users, UsersRound, X } from "lucide-react";


export type FieldOperationsDispatchboardLiteActionId = "new-dispatch-1" | "menu-2" | "notifications-3" | "settings-4" | "help-5" | "create-job-6" | "edit-7" | "edit-8" | "edit-9" | "edit-10" | "clear-filters-11" | "close-12" | "reassign-13" | "update-status-14" | "operations-1" | "queue-2" | "teams-3" | "insights-4" | "support-5" | "logs-6";

export interface FieldOperationsDispatchboardLiteProps {
  actions?: Partial<Record<FieldOperationsDispatchboardLiteActionId, () => void>>;
}

export function FieldOperationsDispatchboardLite({ actions }: FieldOperationsDispatchboardLiteProps) {
  return (
    <>
      {/* SideNavBar Component */}
      <nav className="hidden md:flex flex-col h-screen py-container-padding z-50 bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container fixed left-0 top-0 w-sidebar-width border-r border-outline-variant/10">
      {/* Header */}
      <div className="px-container-padding mb-8 flex items-center gap-3">
      <div className="w-8 h-8 rounded bg-primary-fixed flex items-center justify-center text-on-primary-fixed font-headline-md font-bold">D</div>
      <div>
      <h1 className="text-headline-lg font-headline-lg text-on-primary dark:text-on-primary-container">D-Board</h1>
      <p className="text-label-md font-label-md text-on-primary/70 dark:text-on-primary-container/70">Lite Edition</p>
      </div>
      </div>
      {/* Main Navigation */}
      <div className="flex-1 px-unit space-y-1">
      {/* Active Tab: Operations */}
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT bg-secondary-container/10 border-l-4 border-primary-fixed-dim text-on-primary dark:text-on-primary-container translate-x-1 transition-transform duration-200" href="#" data-action-id="operations-1" onClick={actions?.["operations-1"]}>
      <LayoutDashboard className="fill-icon text-[20px]" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Operations</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 transition-colors" href="#" data-action-id="queue-2" onClick={actions?.["queue-2"]}>
      <GripHorizontal className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Queue</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 transition-colors" href="#" data-action-id="teams-3" onClick={actions?.["teams-3"]}>
      <Users className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Teams</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded-DEFAULT text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 transition-colors" href="#" data-action-id="insights-4" onClick={actions?.["insights-4"]}>
      <BarChart3 className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Insights</span>
      </a>
      </div>
      {/* Footer Actions */}
      <div className="px-container-padding mt-auto space-y-4">
      <button className="w-full bg-primary-fixed text-on-primary-fixed hover:bg-primary-fixed-dim transition-colors py-2 px-4 rounded-DEFAULT text-label-md font-label-md flex items-center justify-center gap-2" type="button" data-action-id="new-dispatch-1" onClick={actions?.["new-dispatch-1"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" />
                      New Dispatch
                  </button>
      <div className="space-y-1">
      <a className="flex items-center gap-3 px-2 py-1.5 rounded-DEFAULT text-on-primary/70 hover:text-on-primary hover:bg-on-primary/10 transition-colors" href="#" data-action-id="support-5" onClick={actions?.["support-5"]}>
      <Headphones className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Support</span>
      </a>
      <a className="flex items-center gap-3 px-2 py-1.5 rounded-DEFAULT text-on-primary/70 hover:text-on-primary hover:bg-on-primary/10 transition-colors" href="#" data-action-id="logs-6" onClick={actions?.["logs-6"]}>
      <Terminal className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Logs</span>
      </a>
      </div>
      </div>
      </nav>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:ml-[240px] h-screen bg-background">
      {/* TopAppBar Component */}
      <header className="flex justify-between items-center w-full px-gutter h-12 z-40 bg-surface dark:bg-surface-container border-b border-outline-variant dark:border-outline shrink-0">
      {/* Mobile Menu & Title */}
      <div className="flex items-center gap-3 md:hidden">
      <button className="p-1 text-secondary hover:bg-surface-container-low rounded" type="button" aria-label="Menu" data-action-id="menu-2" onClick={actions?.["menu-2"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      <span className="text-headline-md font-headline-md font-bold text-primary dark:text-inverse-primary">DispatchBoard Lite</span>
      </div>
      {/* Desktop Title (Hidden on mobile as it's in sidebar) */}
      <div className="hidden md:flex items-center">
      <span className="text-headline-md font-headline-md font-bold text-primary dark:text-inverse-primary">Field Operations</span>
      </div>
      {/* Search Bar (Left aligned per JSON) */}
      <div className="flex-1 max-w-md ml-4 mr-4 hidden sm:block">
      <div className="relative">
      <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-outline text-[18px]" aria-hidden={true} focusable="false" />
      <input className="w-full h-8 pl-8 pr-3 bg-surface-container-low border border-outline-variant rounded-DEFAULT text-body-sm focus:border-primary focus:ring-0 transition-colors" placeholder="Search operations..." type="text" />
      </div>
      </div>
      {/* Trailing Actions */}
      <div className="flex items-center gap-1">
      <button className="p-1.5 text-secondary dark:text-on-surface-variant hover:bg-surface-container-low dark:hover:bg-surface-container-high rounded-DEFAULT transition-colors" type="button" aria-label="Notifications" data-action-id="notifications-3" onClick={actions?.["notifications-3"]}>
      <Bell className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="p-1.5 text-secondary dark:text-on-surface-variant hover:bg-surface-container-low dark:hover:bg-surface-container-high rounded-DEFAULT transition-colors" type="button" aria-label="Settings" data-action-id="settings-4" onClick={actions?.["settings-4"]}>
      <Settings className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="p-1.5 text-secondary dark:text-on-surface-variant hover:bg-surface-container-low dark:hover:bg-surface-container-high rounded-DEFAULT transition-colors" type="button" aria-label="Help" data-action-id="help-5" onClick={actions?.["help-5"]}>
      <CircleHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <div className="w-8 h-8 rounded-full bg-secondary-container border border-outline-variant ml-2 overflow-hidden">
      {/* Placeholder Profile Image */}
      <div className="w-full h-full bg-surface-variant flex items-center justify-center text-on-surface-variant text-label-md">U</div>
      </div>
      </div>
      </header>
      {/* Scrollable Content Canvas */}
      <div className="flex-1 overflow-y-auto p-container-padding flex gap-container-padding">
      {/* Left Column: Metrics & Primary Data */}
      <div className="flex-1 flex flex-col gap-container-padding min-w-0">
      {/* Metrics Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-stack-default shrink-0">
      <div className="bg-surface-container-lowest border border-outline-variant p-3 rounded-DEFAULT flex items-center gap-3">
      <div className="w-10 h-10 rounded bg-primary-container/10 flex items-center justify-center text-primary">
      <HardHat aria-hidden={true} focusable="false" />
      </div>
      <div>
      <p className="text-label-md font-label-md text-secondary">Active Jobs</p>
      <p className="text-headline-md font-headline-md text-on-surface">142</p>
      </div>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant p-3 rounded-DEFAULT flex items-center gap-3">
      <div className="w-10 h-10 rounded bg-error/10 flex items-center justify-center text-error">
      <TriangleAlert aria-hidden={true} focusable="false" />
      </div>
      <div>
      <p className="text-label-md font-label-md text-secondary">Urgent</p>
      <p className="text-headline-md font-headline-md text-on-surface">12</p>
      </div>
      </div>
      <div className="bg-surface-container-lowest border border-outline-variant p-3 rounded-DEFAULT flex items-center gap-3">
      <div className="w-10 h-10 rounded bg-secondary-container/30 flex items-center justify-center text-secondary">
      <UsersRound aria-hidden={true} focusable="false" />
      </div>
      <div>
      <p className="text-label-md font-label-md text-secondary">Teams Online</p>
      <p className="text-headline-md font-headline-md text-on-surface">38</p>
      </div>
      </div>
      </div>
      {/* Action Toolbar & Filters */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-DEFAULT p-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
      <div className="flex items-center gap-2">
      <div className="relative">
      <select className="appearance-none h-8 pl-3 pr-8 bg-surface border border-outline-variant rounded-DEFAULT text-body-sm focus:border-primary focus:ring-0">
      <option>Status: All</option>
      <option>In Progress</option>
      <option>Pending</option>
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="w-px h-6 bg-outline-variant mx-1"></div>
      <div className="relative">
      <select className="appearance-none h-8 pl-3 pr-8 bg-surface border border-outline-variant rounded-DEFAULT text-body-sm focus:border-primary focus:ring-0">
      <option>Priority: All</option>
      <option>High</option>
      <option>Normal</option>
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      <div className="flex items-center gap-2">
      <button className="h-8 px-3 bg-primary text-on-primary rounded-DEFAULT text-label-md font-label-md flex items-center gap-1 hover:bg-primary/90 transition-colors" type="button" data-action-id="create-job-6" onClick={actions?.["create-job-6"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" />
                                  Create Job
                              </button>
      </div>
      </div>
      {/* Primary Data Table Area */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-DEFAULT flex-1 flex flex-col overflow-hidden min-h-[400px]">
      <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
      <thead>
      <tr className="border-b border-outline-variant bg-surface">
      <th className="py-2 px-3 text-label-md font-label-md text-secondary font-medium w-12">ID</th>
      <th className="py-2 px-3 text-label-md font-label-md text-secondary font-medium">Description</th>
      <th className="py-2 px-3 text-label-md font-label-md text-secondary font-medium w-24">Status</th>
      <th className="py-2 px-3 text-label-md font-label-md text-secondary font-medium w-24">Priority</th>
      <th className="py-2 px-3 text-label-md font-label-md text-secondary font-medium w-32">Assignee</th>
      <th className="py-2 px-3 text-label-md font-label-md text-secondary font-medium w-16 text-right">Actions</th>
      </tr>
      </thead>
      <tbody className="text-body-sm divide-y divide-outline-variant/50">
      {/* Row 1: Selected State */}
      <tr className="bg-secondary-container/10 hover:bg-surface-container-low transition-colors cursor-pointer">
      <td className="py-2 px-3 text-data-mono font-data-mono text-secondary">#4819</td>
      <td className="py-2 px-3 font-medium">Substation Alpha Maintenance</td>
      <td className="py-2 px-3">
      <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-[#e8f5e9] text-[#1b5e20] text-[11px] font-bold tracking-wide uppercase">In Progress</span>
      </td>
      <td className="py-2 px-3">
      <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-[#fff3e0] text-[#e65100] text-[11px] font-bold tracking-wide uppercase">High</span>
      </td>
      <td className="py-2 px-3 text-secondary">Team Bravo</td>
      <td className="py-2 px-3 text-right">
      <button className="text-outline hover:text-primary transition-colors" type="button" aria-label="Edit" data-action-id="edit-7" onClick={actions?.["edit-7"]}><Pencil className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </td>
      </tr>
      {/* Row 2 */}
      <tr className="hover:bg-surface-container-low transition-colors cursor-pointer">
      <td className="py-2 px-3 text-data-mono font-data-mono text-secondary">#4820</td>
      <td className="py-2 px-3">Fiber Optic Splice - Sector 7G</td>
      <td className="py-2 px-3">
      <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-surface-container-highest text-secondary text-[11px] font-bold tracking-wide uppercase">Pending</span>
      </td>
      <td className="py-2 px-3">
      <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-surface-container-highest text-secondary text-[11px] font-bold tracking-wide uppercase">Normal</span>
      </td>
      <td className="py-2 px-3 text-secondary">Unassigned</td>
      <td className="py-2 px-3 text-right">
      <button className="text-outline hover:text-primary transition-colors" type="button" aria-label="Edit" data-action-id="edit-8" onClick={actions?.["edit-8"]}><Pencil className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </td>
      </tr>
      {/* Row 3 */}
      <tr className="hover:bg-surface-container-low transition-colors cursor-pointer">
      <td className="py-2 px-3 text-data-mono font-data-mono text-secondary">#4821</td>
      <td className="py-2 px-3">Emergency Pipeline Valve Check</td>
      <td className="py-2 px-3">
      <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-[#ffebee] text-[#b71c1c] text-[11px] font-bold tracking-wide uppercase">Critical</span>
      </td>
      <td className="py-2 px-3">
      <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-[#ffebee] text-[#b71c1c] text-[11px] font-bold tracking-wide uppercase">Urgent</span>
      </td>
      <td className="py-2 px-3 text-secondary">Team Delta</td>
      <td className="py-2 px-3 text-right">
      <button className="text-outline hover:text-primary transition-colors" type="button" aria-label="Edit" data-action-id="edit-9" onClick={actions?.["edit-9"]}><Pencil className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </td>
      </tr>
      {/* Row 4 */}
      <tr className="hover:bg-surface-container-low transition-colors cursor-pointer">
      <td className="py-2 px-3 text-data-mono font-data-mono text-secondary">#4822</td>
      <td className="py-2 px-3">Routine Generator Inspection</td>
      <td className="py-2 px-3">
      <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-[#e3f2fd] text-[#0d47a1] text-[11px] font-bold tracking-wide uppercase">Dispatched</span>
      </td>
      <td className="py-2 px-3">
      <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-surface-container-highest text-secondary text-[11px] font-bold tracking-wide uppercase">Low</span>
      </td>
      <td className="py-2 px-3 text-secondary">Team Echo</td>
      <td className="py-2 px-3 text-right">
      <button className="text-outline hover:text-primary transition-colors" type="button" aria-label="Edit" data-action-id="edit-10" onClick={actions?.["edit-10"]}><Pencil className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      {/* Example Empty State (Hidden by default, shown for demonstration) */}
      {/* <div className="flex-1 flex flex-col items-center justify-center p-8 text-center hidden">
                              <SearchX className="text-outline-variant text-[48px] mb-4" aria-hidden={true} focusable="false" />
                              <p className="text-headline-md font-headline-md text-on-surface mb-1">No results found</p>
                              <p className="text-body-sm font-body-sm text-secondary mb-4">Try adjusting your filters or search terms.</p>
                              <button className="h-8 px-4 bg-surface text-on-surface border border-outline-variant rounded-DEFAULT text-label-md font-label-md hover:bg-surface-container-low transition-colors" type="button" data-action-id="clear-filters-11" onClick={actions?.["clear-filters-11"]}>Clear Filters</button>
                          </div> */}
      </div>
      </div>
      {/* Right Column: Selected Item Preview Panel */}
      <div className="hidden lg:flex flex-col w-[320px] bg-surface-container-lowest border border-outline-variant rounded-DEFAULT shrink-0 overflow-hidden shadow-sm">
      {/* Preview Header */}
      <div className="p-3 border-b border-outline-variant bg-surface flex justify-between items-start">
      <div>
      <p className="text-data-mono font-data-mono text-secondary mb-1">JOB #4819</p>
      <h2 className="text-headline-md font-headline-md text-on-surface leading-tight">Substation Alpha Maintenance</h2>
      </div>
      <button className="text-outline hover:text-primary" type="button" aria-label="Close" data-action-id="close-12" onClick={actions?.["close-12"]}><X className="text-[20px]" aria-hidden={true} focusable="false" /></button>
      </div>
      {/* Preview Content Scrollable */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
      {/* Status Strip */}
      <div className="flex gap-2">
      <span className="inline-flex items-center px-2 py-1 rounded-sm bg-[#e8f5e9] text-[#1b5e20] text-label-md font-label-md uppercase">In Progress</span>
      <span className="inline-flex items-center px-2 py-1 rounded-sm bg-[#fff3e0] text-[#e65100] text-label-md font-label-md uppercase">High Priority</span>
      </div>
      {/* Detail Group 1 */}
      <div className="space-y-2">
      <div className="flex flex-col">
      <span className="text-label-md font-label-md text-secondary">Location</span>
      <span className="text-body-sm text-on-surface font-medium">Substation Alpha, Sector 4</span>
      </div>
      <div className="flex flex-col">
      <span className="text-label-md font-label-md text-secondary">Assigned Team</span>
      <span className="text-body-sm text-on-surface flex items-center gap-1">
      <Users className="text-[16px] text-secondary" aria-hidden={true} focusable="false" /> Team Bravo
                                  </span>
      </div>
      <div className="flex flex-col">
      <span className="text-label-md font-label-md text-secondary">Reported By</span>
      <span className="text-body-sm text-on-surface">System Diagnostic AI</span>
      </div>
      </div>
      <hr className="border-outline-variant" />
      {/* Description */}
      <div>
      <span className="text-label-md font-label-md text-secondary block mb-1">Description</span>
      <p className="text-body-sm text-on-surface-variant leading-relaxed">
                                  Routine scheduled maintenance on primary transformer units. Anomalous heat signatures detected in quadrant B during last sweep. Requires manual inspection and potential thermal pad replacement.
                              </p>
      </div>
      {/* Map Placeholder */}
      <div>
      <span className="text-label-md font-label-md text-secondary block mb-1">Coordinates</span>
      <div className="w-full h-32 bg-surface-container-high rounded-DEFAULT border border-outline-variant flex items-center justify-center overflow-hidden relative">
      <div className="absolute inset-0 opacity-20" style={{backgroundImage: "radial-gradient(circle at 2px 2px, #75777d 1px, transparent 0)", backgroundSize: "16px 16px"}}></div>
      <Map className="text-outline text-[32px] z-10" aria-hidden={true} focusable="false" />
      </div>
      </div>
      </div>
      {/* Preview Footer Actions */}
      <div className="p-3 border-t border-outline-variant bg-surface flex gap-2">
      <button className="flex-1 h-8 bg-surface text-on-surface border border-outline-variant rounded-DEFAULT text-label-md font-label-md hover:bg-surface-container-low transition-colors" type="button" data-action-id="reassign-13" onClick={actions?.["reassign-13"]}>Reassign</button>
      <button className="flex-1 h-8 bg-primary text-on-primary rounded-DEFAULT text-label-md font-label-md hover:bg-primary/90 transition-colors" type="button" data-action-id="update-status-14" onClick={actions?.["update-status-14"]}>Update Status</button>
      </div>
      </div>
      </div>
      </main>
    </>
  );
}
