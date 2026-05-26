// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Insights - DispatchBoard Lite
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowUp, BadgeCheck, BarChart3, Bell, Download, GripHorizontal, Headphones, LayoutDashboard, Lightbulb, ListFilter, Plus, Settings, Terminal, Timer, TriangleAlert, Users, WifiOff } from "lucide-react";


export type InsightsDispatchboardLiteActionId = "notifications-1" | "settings-2" | "new-dispatch-3" | "filter-insights-4" | "export-summary-5" | "retry-connection-6" | "pie-7" | "bar-8" | "re-route-9" | "dismiss-10" | "ping-unit-11" | "dismiss-12" | "auto-assign-13" | "operations-1" | "queue-2" | "teams-3" | "insights-4" | "support-5" | "logs-6" | "ops-7" | "queue-8" | "insights-9" | "teams-10";

export interface InsightsDispatchboardLiteProps {
  actions?: Partial<Record<InsightsDispatchboardLiteActionId, () => void>>;
}

export function InsightsDispatchboardLite({ actions }: InsightsDispatchboardLiteProps) {
  return (
    <>
      {/* Mobile Top Navigation (md:hidden) */}
      <header className="md:hidden bg-surface text-primary flex justify-between items-center w-full px-gutter h-12 z-40 fixed top-0 w-full border-b border-outline-variant">
      <div className="flex items-center gap-2">
      <span className="text-headline-md font-headline-md font-bold text-primary">DispatchBoard Lite</span>
      </div>
      <div className="flex items-center gap-gutter">
      <button className="text-secondary hover:bg-surface-container-low transition-colors p-1 rounded" type="button" aria-label="Notifications" data-action-id="notifications-1" onClick={actions?.["notifications-1"]}><Bell aria-hidden={true} focusable="false" /></button>
      <button className="text-secondary hover:bg-surface-container-low transition-colors p-1 rounded" type="button" aria-label="Settings" data-action-id="settings-2" onClick={actions?.["settings-2"]}><Settings aria-hidden={true} focusable="false" /></button>
      <div className="w-6 h-6 rounded-full bg-surface-variant overflow-hidden border border-outline-variant flex-shrink-0">
      <img alt="User profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHTB_v7KHJi5Ppx0P_vKvtEnIcnKk7tc5iEoA6TDgz4qpClIKQLg1VobWskIS1hR1ZBc1_ri0TMAkKtBFZ4y5kR13ZUzuRSn_jgiNlKN5vkGBmQpia1bbCgxPfhGc7dkl51IhTt-Mg9uAn7YtXIirN26NGEU7WfdYX6oTN7-FpT2pQl6qnPi31-erEXPPl1vPvlA1EAorSqfcZ_WyCLBrbl2D8YmT_9CDCD0Mog32tk-tfnpQf0dxrtx9GeAto95I5c8_09OjeLDs" />
      </div>
      </div>
      </header>
      {/* SideNavBar (hidden md:flex) */}
      <aside className="hidden md:flex flex-col h-screen py-container-padding z-50 bg-primary text-on-primary fixed left-0 top-0 h-full w-sidebar-width border-r border-outline-variant/10">
      {/* Header */}
      <div className="px-container-padding mb-8">
      <div className="flex items-center gap-3 mb-6">
      <div className="w-8 h-8 bg-surface text-primary rounded flex items-center justify-center flex-shrink-0 font-bold text-headline-md">
                          D
                      </div>
      <div>
      <h1 className="text-headline-lg font-headline-lg text-on-primary">D-Board</h1>
      <p className="text-body-sm font-body-sm text-on-primary/70">Lite Edition</p>
      </div>
      </div>
      <button className="w-full bg-surface text-primary font-label-md text-label-md py-2 rounded flex items-center justify-center gap-2 hover:bg-surface-container transition-colors" type="button" data-action-id="new-dispatch-3" onClick={actions?.["new-dispatch-3"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" />
                      New Dispatch
                  </button>
      </div>
      {/* Main Nav */}
      <nav className="flex-1 px-2 space-y-1">
      <a className="flex items-center gap-3 px-3 py-2 rounded hover:bg-on-primary/10 text-on-primary/70 transition-colors" href="#" data-action-id="operations-1" onClick={actions?.["operations-1"]}>
      <LayoutDashboard className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Operations</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded hover:bg-on-primary/10 text-on-primary/70 transition-colors" href="#" data-action-id="queue-2" onClick={actions?.["queue-2"]}>
      <GripHorizontal className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Queue</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded hover:bg-on-primary/10 text-on-primary/70 transition-colors" href="#" data-action-id="teams-3" onClick={actions?.["teams-3"]}>
      <Users className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Teams</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded bg-secondary-container/10 border-l-4 border-primary-fixed-dim text-on-primary translate-x-1 transition-transform duration-200" href="#" data-action-id="insights-4" onClick={actions?.["insights-4"]}>
      <BarChart3 className="text-[20px] fill" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Insights</span>
      </a>
      </nav>
      {/* Footer Nav */}
      <div className="px-2 pb-4 mt-auto space-y-1 border-t border-outline-variant/10 pt-4 mx-2">
      <a className="flex items-center gap-3 px-3 py-2 rounded hover:bg-on-primary/10 text-on-primary/70 transition-colors" href="#" data-action-id="support-5" onClick={actions?.["support-5"]}>
      <Headphones className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Support</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded hover:bg-on-primary/10 text-on-primary/70 transition-colors" href="#" data-action-id="logs-6" onClick={actions?.["logs-6"]}>
      <Terminal className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Logs</span>
      </a>
      </div>
      </aside>
      {/* Main Content Canvas */}
      <main className="flex-1 md:ml-sidebar-width mt-12 md:mt-0 flex flex-col h-full bg-background overflow-y-auto">
      {/* Action Toolbar */}
      <div className="sticky top-0 z-30 bg-surface border-b border-outline-variant px-container-padding py-2 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 min-h-[56px]">
      <div>
      <h2 className="text-headline-md font-headline-md text-on-surface">Insights Overview</h2>
      <p className="text-body-sm font-body-sm text-on-surface-variant">Last updated: Today, 09:41 AM</p>
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto">
      <button className="flex items-center gap-2 px-3 py-[6px] bg-surface border border-outline-variant rounded text-on-surface font-label-md text-label-md hover:bg-surface-container-low transition-colors" type="button" data-action-id="filter-insights-4" onClick={actions?.["filter-insights-4"]}>
      <ListFilter className="text-[16px]" aria-hidden={true} focusable="false" />
                          Filter Insights
                      </button>
      <button className="flex items-center gap-2 px-3 py-[6px] bg-primary text-on-primary rounded font-label-md text-label-md hover:opacity-90 transition-opacity" type="button" data-action-id="export-summary-5" onClick={actions?.["export-summary-5"]}>
      <Download className="text-[16px]" aria-hidden={true} focusable="false" />
                          Export Summary
                      </button>
      </div>
      </div>
      {/* Dashboard Grid */}
      <div className="p-container-padding grid grid-cols-1 md:grid-cols-12 gap-container-padding max-w-7xl mx-auto w-full">
      {/* Summary Metrics Row (Bento Grid Style) */}
      <div className="md:col-span-12 grid grid-cols-1 sm:grid-cols-3 gap-container-padding">
      {/* Metric Card 1: Completion Rate */}
      <div className="bg-surface border border-outline-variant rounded-lg p-4 flex flex-col justify-between h-[120px]">
      <div className="flex justify-between items-start">
      <span className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Daily Completion</span>
      <BadgeCheck className="text-secondary text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <div className="flex items-baseline gap-2">
      <span className="text-headline-lg font-headline-lg text-on-surface">94.2%</span>
      <span className="text-label-md font-label-md text-success flex items-center"><ArrowUp className="text-[14px]" aria-hidden={true} focusable="false" /> 2.1%</span>
      </div>
      <div className="w-full bg-surface-variant h-1 mt-2 rounded overflow-hidden">
      <div className="bg-primary h-full" style={{width: "94.2%"}}></div>
      </div>
      </div>
      </div>
      {/* Metric Card 2: Avg Dispatch Time */}
      <div className="bg-surface border border-outline-variant rounded-lg p-4 flex flex-col justify-between h-[120px]">
      <div className="flex justify-between items-start">
      <span className="text-label-md font-label-md text-on-surface-variant uppercase tracking-wider">Avg Dispatch Time</span>
      <Timer className="text-secondary text-[20px]" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <div className="flex items-baseline gap-2">
      <span className="text-headline-lg font-headline-lg text-on-surface font-data-mono">14m 32s</span>
      <span className="text-label-md font-label-md text-error flex items-center"><ArrowUp className="text-[14px]" aria-hidden={true} focusable="false" /> 45s</span>
      </div>
      <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">Target: &lt; 15m</p>
      </div>
      </div>
      {/* Metric Card 3: ERROR STATE DEMO */}
      <div className="bg-error-container/20 border border-error/30 rounded-lg p-4 flex flex-col justify-center items-center h-[120px] text-center relative overflow-hidden">
      <TriangleAlert className="text-error mb-1" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md text-on-error-container">Telemetry Sync Failed</span>
      <p className="text-[11px] text-on-error-container/70 mt-1 mb-2">Unable to load active fleet count.</p>
      <button className="text-[11px] font-semibold text-error underline hover:text-on-error-container" type="button" data-action-id="retry-connection-6" onClick={actions?.["retry-connection-6"]}>Retry Connection</button>
      {/* Decorative error pattern */}
      <div className="absolute -right-4 -bottom-4 opacity-10 pointer-events-none">
      <WifiOff className="text-[80px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      </div>
      {/* Main Insights Area */}
      <div className="md:col-span-8 flex flex-col gap-container-padding">
      {/* State Distribution Chart Area */}
      <div className="bg-surface border border-outline-variant rounded-lg p-4 h-full min-h-[300px] flex flex-col">
      <div className="flex justify-between items-center mb-4 pb-3 border-b border-outline-variant">
      <h3 className="text-label-md font-label-md text-on-surface uppercase tracking-wider">State Distribution (Live)</h3>
      <div className="flex gap-2">
      <button className="text-[11px] px-2 py-1 bg-surface-container rounded border border-outline-variant font-medium" type="button" data-action-id="pie-7" onClick={actions?.["pie-7"]}>Pie</button>
      <button className="text-[11px] px-2 py-1 bg-surface text-secondary rounded border border-outline-variant/50 font-medium" type="button" data-action-id="bar-8" onClick={actions?.["bar-8"]}>Bar</button>
      </div>
      </div>
      {/* Simulated Chart Visualization */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6 py-4">
      {/* CSS Donut Chart representation for data density without heavy libs */}
      <div className="relative w-40 h-40 rounded-full flex items-center justify-center" style={{background: "conic-gradient(#1e293b 0% 45%, #515f74 45% 75%, #bcc7de 75% 90%, #e0e3e5 90% 100%)"}}>
      <div className="absolute w-28 h-28 bg-surface rounded-full flex flex-col items-center justify-center shadow-[inset_0px_0px_4px_rgba(0,0,0,0.1)]">
      <span className="text-headline-lg font-headline-lg text-on-surface font-data-mono">248</span>
      <span className="text-[10px] text-on-surface-variant uppercase tracking-wide">Total Jobs</span>
      </div>
      </div>
      {/* Legend */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-outline-variant/50">
      <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-sm bg-primary-container"></div>
      <div className="flex flex-col">
      <span className="text-[11px] text-on-surface-variant">Active</span>
      <span className="font-data-mono text-label-md text-on-surface">45%</span>
      </div>
      </div>
      <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-sm bg-secondary"></div>
      <div className="flex flex-col">
      <span className="text-[11px] text-on-surface-variant">Pending</span>
      <span className="font-data-mono text-label-md text-on-surface">30%</span>
      </div>
      </div>
      <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-sm bg-primary-fixed-dim"></div>
      <div className="flex flex-col">
      <span className="text-[11px] text-on-surface-variant">Review</span>
      <span className="font-data-mono text-label-md text-on-surface">15%</span>
      </div>
      </div>
      <div className="flex items-center gap-2">
      <div className="w-3 h-3 rounded-sm bg-surface-variant border border-outline-variant"></div>
      <div className="flex flex-col">
      <span className="text-[11px] text-on-surface-variant">Blocked</span>
      <span className="font-data-mono text-label-md text-on-surface">10%</span>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      {/* Sidebar Context Area */}
      <div className="md:col-span-4 flex flex-col gap-container-padding">
      {/* Actionable Hints */}
      <div className="bg-surface border border-outline-variant rounded-lg p-0 overflow-hidden flex flex-col">
      <div className="bg-surface-container-low px-4 py-3 border-b border-outline-variant flex items-center justify-between">
      <div className="flex items-center gap-2 text-on-surface">
      <Lightbulb className="text-[18px]" aria-hidden={true} focusable="false" />
      <h3 className="text-label-md font-label-md uppercase tracking-wider">Actionable Hints</h3>
      </div>
      <span className="bg-error/10 text-error text-[10px] font-bold px-2 py-0.5 rounded">3 NEW</span>
      </div>
      <div className="flex flex-col divide-y divide-outline-variant/50">
      {/* Hint Item 1 */}
      <div className="p-4 hover:bg-surface-bright transition-colors group cursor-pointer">
      <div className="flex gap-3">
      <div className="w-2 h-2 rounded-full bg-error mt-1.5 flex-shrink-0"></div>
      <div>
      <p className="text-body-sm font-body-sm text-on-surface"><strong>3 jobs</strong> in Zone B are approaching 4-hour SLA limits.</p>
      <div className="flex gap-3 mt-2">
      <button className="text-[11px] font-semibold text-primary underline" type="button" data-action-id="re-route-9" onClick={actions?.["re-route-9"]}>Re-route</button>
      <button className="text-[11px] text-on-surface-variant" type="button" data-action-id="dismiss-10" onClick={actions?.["dismiss-10"]}>Dismiss</button>
      </div>
      </div>
      </div>
      </div>
      {/* Hint Item 2 */}
      <div className="p-4 hover:bg-surface-bright transition-colors group cursor-pointer">
      <div className="flex gap-3">
      <div className="w-2 h-2 rounded-full bg-secondary-fixed mt-1.5 flex-shrink-0"></div>
      <div>
      <p className="text-body-sm font-body-sm text-on-surface">Unit <strong>Alpha-7</strong> has been idle for 45 minutes.</p>
      <div className="flex gap-3 mt-2">
      <button className="text-[11px] font-semibold text-primary underline" type="button" data-action-id="ping-unit-11" onClick={actions?.["ping-unit-11"]}>Ping Unit</button>
      <button className="text-[11px] text-on-surface-variant" type="button" data-action-id="dismiss-12" onClick={actions?.["dismiss-12"]}>Dismiss</button>
      </div>
      </div>
      </div>
      </div>
      {/* Hint Item 3 */}
      <div className="p-4 hover:bg-surface-bright transition-colors group cursor-pointer">
      <div className="flex gap-3">
      <div className="w-2 h-2 rounded-full bg-outline-variant mt-1.5 flex-shrink-0"></div>
      <div>
      <p className="text-body-sm font-body-sm text-on-surface">Shift change in 30 mins. 12 tasks remain unassigned.</p>
      <div className="flex gap-3 mt-2">
      <button className="text-[11px] font-semibold text-primary underline" type="button" data-action-id="auto-assign-13" onClick={actions?.["auto-assign-13"]}>Auto-Assign</button>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </main>
      {/* Mobile Bottom Navigation (md:hidden) */}
      <nav className="md:hidden fixed bottom-0 w-full bg-surface border-t border-outline-variant flex justify-around items-center h-[56px] pb-safe z-40">
      <a className="flex flex-col items-center justify-center w-full h-full text-secondary hover:bg-surface-container-low transition-colors" href="#" data-action-id="ops-7" onClick={actions?.["ops-7"]}>
      <LayoutDashboard className="text-[24px]" aria-hidden={true} focusable="false" />
      <span className="text-[10px] mt-1 font-medium">Ops</span>
      </a>
      <a className="flex flex-col items-center justify-center w-full h-full text-secondary hover:bg-surface-container-low transition-colors" href="#" data-action-id="queue-8" onClick={actions?.["queue-8"]}>
      <GripHorizontal className="text-[24px]" aria-hidden={true} focusable="false" />
      <span className="text-[10px] mt-1 font-medium">Queue</span>
      </a>
      <a className="flex flex-col items-center justify-center w-full h-full text-primary border-t-2 border-primary" href="#" data-action-id="insights-9" onClick={actions?.["insights-9"]}>
      <BarChart3 className="text-[24px] fill" aria-hidden={true} focusable="false" />
      <span className="text-[10px] mt-1 font-bold">Insights</span>
      </a>
      <a className="flex flex-col items-center justify-center w-full h-full text-secondary hover:bg-surface-container-low transition-colors" href="#" data-action-id="teams-10" onClick={actions?.["teams-10"]}>
      <Users className="text-[24px]" aria-hidden={true} focusable="false" />
      <span className="text-[10px] mt-1 font-medium">Teams</span>
      </a>
      </nav>
    </>
  );
}
