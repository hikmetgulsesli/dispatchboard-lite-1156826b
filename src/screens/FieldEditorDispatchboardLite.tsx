// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Field Editor - DispatchBoard Lite
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowLeft, BarChart3, Bell, ChevronDown, CircleAlert, CircleHelp, GripHorizontal, Headphones, LayoutDashboard, MapPin, Menu, Plus, Settings, Terminal, Users } from "lucide-react";


export type FieldEditorDispatchboardLiteActionId = "new-dispatch-1" | "cancel-2" | "save-changes-3" | "operations-1" | "queue-2" | "teams-3" | "insights-4" | "support-5" | "logs-6" | "arrow-back-7";

export interface FieldEditorDispatchboardLiteProps {
  actions?: Partial<Record<FieldEditorDispatchboardLiteActionId, () => void>>;
}

export function FieldEditorDispatchboardLite({ actions }: FieldEditorDispatchboardLiteProps) {
  return (
    <>
      {/* TopAppBar (Mobile Only) */}
      <header className="md:hidden bg-surface dark:bg-surface-container text-primary dark:text-inverse-primary flex justify-between items-center w-full px-gutter h-12 z-40 border-b border-outline-variant dark:border-outline shrink-0">
      <div className="flex items-center gap-2">
      <Menu className="text-primary" aria-hidden={true} focusable="false" />
      <span className="text-headline-md font-headline-md font-bold text-primary dark:text-inverse-primary tracking-tight">DispatchBoard Lite</span>
      </div>
      <div className="flex items-center gap-gutter">
      <Bell className="text-secondary dark:text-on-surface-variant hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors p-1 rounded cursor-pointer" aria-hidden={true} focusable="false" />
      <Settings className="text-secondary dark:text-on-surface-variant hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors p-1 rounded cursor-pointer" aria-hidden={true} focusable="false" />
      <CircleHelp className="text-secondary dark:text-on-surface-variant hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors p-1 rounded cursor-pointer" aria-hidden={true} focusable="false" />
      </div>
      </header>
      {/* SideNavBar (Desktop Only) */}
      <nav className="hidden md:flex flex-col h-screen py-container-padding z-50 bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container fixed left-0 top-0 w-sidebar-width border-r border-outline-variant/10 shrink-0">
      <div className="px-container-padding mb-8">
      <h1 className="text-headline-lg font-headline-lg text-on-primary dark:text-on-primary-container">D-Board</h1>
      <p className="text-label-md font-label-md text-on-primary/70 mt-1">Lite Edition</p>
      </div>
      <button className="mx-container-padding mb-6 bg-surface text-primary rounded px-4 py-2 text-label-md font-label-md hover:bg-surface-container-low transition-colors flex items-center justify-center gap-2" type="button" data-action-id="new-dispatch-1" onClick={actions?.["new-dispatch-1"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" />
                  New Dispatch
              </button>
      <div className="flex-1 flex flex-col gap-1 px-2">
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 transition-colors" href="#" data-action-id="operations-1" onClick={actions?.["operations-1"]}>
      <LayoutDashboard aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Operations</span>
      </a>
      {/* Active State on Queue as it's closest to Field editing context in a dispatch scenario */}
      <a className="flex items-center gap-3 px-3 py-2 rounded bg-secondary-container/10 border-l-4 border-primary-fixed-dim text-on-primary dark:text-on-primary-container translate-x-1 transition-transform duration-200" href="#" data-action-id="queue-2" onClick={actions?.["queue-2"]}>
      <GripHorizontal  data-weight="fill" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Queue</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 transition-colors" href="#" data-action-id="teams-3" onClick={actions?.["teams-3"]}>
      <Users aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Teams</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 transition-colors" href="#" data-action-id="insights-4" onClick={actions?.["insights-4"]}>
      <BarChart3 aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Insights</span>
      </a>
      </div>
      <div className="mt-auto flex flex-col gap-1 px-2 border-t border-outline-variant/10 pt-4">
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-primary/70 hover:bg-on-primary/10 transition-colors" href="#" data-action-id="support-5" onClick={actions?.["support-5"]}>
      <Headphones aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Support</span>
      </a>
      <a className="flex items-center gap-3 px-3 py-2 rounded text-on-primary/70 hover:bg-on-primary/10 transition-colors" href="#" data-action-id="logs-6" onClick={actions?.["logs-6"]}>
      <Terminal aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Logs</span>
      </a>
      </div>
      </nav>
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:ml-sidebar-width bg-surface-bright h-full overflow-y-auto">
      {/* Action Toolbar */}
      <div className="bg-surface border-b border-outline-variant px-container-padding py-2 flex items-center justify-between sticky top-0 z-10 shrink-0 h-12">
      <div className="flex items-center gap-2">
      <a className="text-secondary hover:text-primary transition-colors flex items-center" href="#" aria-label="Arrow Back" data-action-id="arrow-back-7" onClick={actions?.["arrow-back-7"]}>
      <ArrowLeft aria-hidden={true} focusable="false" />
      </a>
      <h2 className="text-headline-md font-headline-md text-on-surface">Edit Field Operation</h2>
      <span className="bg-secondary-container text-on-secondary-container text-[10px] uppercase font-label-md px-2 py-0.5 rounded ml-2">ID: FLD-8924</span>
      </div>
      <div className="flex items-center gap-4">
      <div className="flex items-center gap-2 text-on-surface-variant bg-surface-container-low px-3 py-1 rounded border border-outline-variant/50">
      <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
      <span className="text-body-sm font-body-sm">Unsaved changes</span>
      </div>
      <div className="flex gap-2">
      <button className="px-4 py-1.5 border border-outline-variant rounded bg-surface text-on-surface text-label-md font-label-md hover:bg-surface-container-low transition-colors" type="button" data-action-id="cancel-2" onClick={actions?.["cancel-2"]}>Cancel</button>
      <button className="px-4 py-1.5 rounded bg-primary text-on-primary text-label-md font-label-md hover:bg-primary/90 transition-colors" type="button" data-action-id="save-changes-3" onClick={actions?.["save-changes-3"]}>Save Changes</button>
      </div>
      </div>
      </div>
      {/* Form Canvas */}
      <div className="p-container-padding max-w-4xl mx-auto w-full">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6">
      <form className="space-y-6">
      {/* Section: General Info */}
      <div>
      <h3 className="text-headline-md font-headline-md text-on-surface mb-4 border-b border-outline-variant pb-2">General Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Job Name */}
      <div className="space-y-1">
      <label className="block text-label-md font-label-md text-on-surface" htmlFor="jobName">
                                          Job Name <span className="text-error">*</span>
      </label>
      <input className="w-full h-8 px-3 py-1 text-body-sm font-body-sm bg-surface border border-error rounded focus:outline-none focus:ring-1 focus:ring-error focus:border-error transition-colors" id="jobName" name="jobName" type="text" defaultValue="Fiber Optic Line Repair" />
      <p className="text-[11px] text-error mt-1 flex items-center gap-1">
      <CircleAlert className="text-[14px]" aria-hidden={true} focusable="false" />
                                          Job Name cannot contain special characters.
                                      </p>
      </div>
      {/* Location */}
      <div className="space-y-1">
      <label className="block text-label-md font-label-md text-on-surface" htmlFor="location">
                                          Location <span className="text-on-surface-variant font-normal text-[11px] ml-1">(Optional)</span>
      </label>
      <div className="relative">
      <input className="w-full h-8 px-3 py-1 pl-8 text-body-sm font-body-sm bg-surface border border-outline-variant rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors" id="location" name="location" type="text" defaultValue="Sector 7G, Node Alpha" />
      <MapPin className="absolute left-2 top-1.5 text-on-surface-variant text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      </div>
      </div>
      {/* Section: Assignment & Priority */}
      <div>
      <h3 className="text-headline-md font-headline-md text-on-surface mb-4 border-b border-outline-variant pb-2 mt-8">Assignment Details</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Assigned Team */}
      <div className="space-y-1">
      <label className="block text-label-md font-label-md text-on-surface" htmlFor="team">
                                          Assigned Team <span className="text-error">*</span>
      </label>
      <div className="relative">
      <select className="appearance-none w-full h-8 px-3 py-1 pr-8 text-body-sm font-body-sm bg-surface border border-outline-variant rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors" id="team" name="team">
      <option value="alpha">Alpha Response Unit</option>
      <option selected={true} value="beta">Beta Maintenance Crew</option>
      <option value="gamma">Gamma Specialists</option>
      </select>
      <ChevronDown className="absolute right-2 top-1.5 text-on-surface-variant text-[16px] pointer-events-none" aria-hidden={true} focusable="false" />
      </div>
      </div>
      {/* Priority */}
      <div className="space-y-2">
      <label className="block text-label-md font-label-md text-on-surface">
                                          Priority Level <span className="text-error">*</span>
      </label>
      <div className="flex gap-4">
      <label className="flex items-center gap-2 cursor-pointer group">
      <input className="w-4 h-4 text-primary bg-surface border-outline-variant focus:ring-primary" name="priority" type="radio" defaultValue="low" />
      <span className="text-body-sm font-body-sm text-on-surface group-hover:text-primary transition-colors">Low</span>
      </label>
      <label className="flex items-center gap-2 cursor-pointer group">
      <input className="w-4 h-4 text-primary bg-surface border-outline-variant focus:ring-primary" name="priority" type="radio" defaultValue="medium" />
      <span className="text-body-sm font-body-sm text-on-surface group-hover:text-primary transition-colors">Medium</span>
      </label>
      <label className="flex items-center gap-2 cursor-pointer group">
      <input defaultChecked={true} className="w-4 h-4 text-error bg-surface border-outline-variant focus:ring-error" name="priority" type="radio" defaultValue="high" />
      <span className="text-body-sm font-body-sm text-on-surface group-hover:text-error transition-colors font-medium">High</span>
      </label>
      </div>
      </div>
      </div>
      </div>
      {/* Section: Description */}
      <div>
      <h3 className="text-headline-md font-headline-md text-on-surface mb-4 border-b border-outline-variant pb-2 mt-8">Task Details</h3>
      <div className="space-y-1">
      <label className="block text-label-md font-label-md text-on-surface" htmlFor="description">
                                      Operational Description <span className="text-on-surface-variant font-normal text-[11px] ml-1">(Optional)</span>
      </label>
      <textarea className="w-full px-3 py-2 text-body-sm font-body-sm bg-surface border border-outline-variant rounded focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-colors resize-y" id="description" name="description" rows={4}>Main trunk line severed during construction. Requires immediate splicing and recalibration of node transmitters.</textarea>
      <div className="flex justify-between items-center mt-1">
      <span className="text-[11px] text-on-surface-variant">Provide clear, actionable details for the field team.</span>
      <span className="text-[11px] text-on-surface-variant font-data-mono">112 / 500 chars</span>
      </div>
      </div>
      </div>
      </form>
      </div>
      <div className="mt-4 text-center">
      <p className="text-[11px] text-on-surface-variant font-data-mono">Last saved: 2 mins ago by Dispatcher-04</p>
      </div>
      </div>
      </main>
    </>
  );
}
