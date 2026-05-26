// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Settings and Preferences - DispatchBoard Lite
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BarChart3, Bell, BellRing, Check, ChevronDown, CircleHelp, Download, Eye, GripHorizontal, Headphones, LayoutDashboard, ListFilter, LogOut, Menu, Plus, RotateCcw, Rows2, Rows3, Save, Settings, SlidersHorizontal, Tag, Terminal, Trash2, Truck, User, Users, X } from "lucide-react";


export type SettingsAndPreferencesDispatchboardLiteActionId = "new-dispatch-1" | "logout-2" | "menu-3" | "notifications-4" | "help-5" | "close-6" | "delete-filter-7" | "delete-filter-8" | "compact-9" | "comfortable-10" | "reset-to-defaults-11" | "export-config-12" | "retry-connection-13" | "save-preferences-14" | "operations-1" | "queue-2" | "teams-3" | "insights-4" | "support-5" | "logs-6" | "settings-7" | "ops-8" | "queue-9" | "settings-10";

export interface SettingsAndPreferencesDispatchboardLiteProps {
  actions?: Partial<Record<SettingsAndPreferencesDispatchboardLiteActionId, () => void>>;
}

export function SettingsAndPreferencesDispatchboardLite({ actions }: SettingsAndPreferencesDispatchboardLiteProps) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="hidden md:flex flex-col h-screen py-container-padding z-50 bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container fixed left-0 top-0 w-sidebar-width border-r border-outline-variant/10">
      <div className="px-container-padding pb-container-padding border-b border-outline-variant/10 mb-stack-default flex items-center gap-gutter">
      <div className="w-8 h-8 rounded-DEFAULT bg-secondary-container/20 flex items-center justify-center shrink-0">
      <Truck  style={{fontVariationSettings: "'FILL' 1"}} className="text-primary-fixed-dim" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h1 className="text-headline-lg font-headline-lg text-on-primary dark:text-on-primary-container">D-Board</h1>
      <p className="text-label-md font-label-md text-on-primary/70">Lite Edition</p>
      </div>
      </div>
      <button className="mx-container-padding mb-container-padding bg-secondary-container text-on-secondary-container rounded-DEFAULT py-2 px-4 text-label-md font-label-md flex items-center justify-center gap-2 hover:bg-secondary-fixed transition-colors" type="button" data-action-id="new-dispatch-1" onClick={actions?.["new-dispatch-1"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" />
                  New Dispatch
              </button>
      <div className="flex-1 overflow-y-auto flex flex-col gap-unit px-unit">
      <a className="flex items-center gap-gutter px-gutter py-2 rounded-DEFAULT text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 group" href="#" data-action-id="operations-1" onClick={actions?.["operations-1"]}>
      <LayoutDashboard className="text-[20px] opacity-80 group-hover:opacity-100 transition-opacity" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Operations</span>
      </a>
      <a className="flex items-center gap-gutter px-gutter py-2 rounded-DEFAULT text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 group" href="#" data-action-id="queue-2" onClick={actions?.["queue-2"]}>
      <GripHorizontal className="text-[20px] opacity-80 group-hover:opacity-100 transition-opacity" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Queue</span>
      </a>
      <a className="flex items-center gap-gutter px-gutter py-2 rounded-DEFAULT text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 group" href="#" data-action-id="teams-3" onClick={actions?.["teams-3"]}>
      <Users className="text-[20px] opacity-80 group-hover:opacity-100 transition-opacity" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Teams</span>
      </a>
      <a className="flex items-center gap-gutter px-gutter py-2 rounded-DEFAULT text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 group" href="#" data-action-id="insights-4" onClick={actions?.["insights-4"]}>
      <BarChart3 className="text-[20px] opacity-80 group-hover:opacity-100 transition-opacity" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Insights</span>
      </a>
      <div className="mt-4 mb-2 px-gutter">
      <span className="text-label-md font-label-md text-on-primary/40 uppercase tracking-wider">System</span>
      </div>
      <a className="flex items-center gap-gutter px-gutter py-2 rounded-DEFAULT text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 group" href="#" data-action-id="support-5" onClick={actions?.["support-5"]}>
      <Headphones className="text-[20px] opacity-80 group-hover:opacity-100 transition-opacity" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Support</span>
      </a>
      <a className="flex items-center gap-gutter px-gutter py-2 rounded-DEFAULT text-on-primary/70 dark:text-on-primary-container/70 hover:bg-on-primary/10 dark:hover:bg-on-primary-container/10 group" href="#" data-action-id="logs-6" onClick={actions?.["logs-6"]}>
      <Terminal className="text-[20px] opacity-80 group-hover:opacity-100 transition-opacity" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Logs</span>
      </a>
      <a className="flex items-center gap-gutter px-gutter py-2 rounded-DEFAULT bg-secondary-container/10 border-l-4 border-primary-fixed-dim text-on-primary dark:text-on-primary-container translate-x-1 transition-transform duration-200" href="#" data-action-id="settings-7" onClick={actions?.["settings-7"]}>
      <Settings  style={{fontVariationSettings: "'FILL' 1"}} className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="text-label-md font-label-md">Settings</span>
      </a>
      </div>
      <div className="p-container-padding border-t border-outline-variant/10 mt-auto flex items-center gap-gutter">
      <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center overflow-hidden shrink-0 border border-outline-variant/30">
      <User className="text-secondary text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="flex-1 min-w-0">
      <p className="text-label-md font-label-md text-on-primary truncate">Admin User</p>
      <p className="text-[10px] text-on-primary/60 truncate">Region: US-East</p>
      </div>
      <button className="text-on-primary/70 hover:text-on-primary" type="button" aria-label="Logout" data-action-id="logout-2" onClick={actions?.["logout-2"]}>
      <LogOut className="text-[18px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </nav>
      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col md:ml-sidebar-width h-screen overflow-hidden bg-background">
      {/* TopAppBar */}
      <header className="flex justify-between items-center w-full px-gutter h-12 z-40 bg-surface dark:bg-surface-container border-b border-outline-variant dark:border-outline shrink-0">
      <div className="flex items-center gap-container-padding">
      <button className="md:hidden text-secondary hover:bg-surface-container-low p-1 rounded-DEFAULT transition-colors" type="button" aria-label="Menu" data-action-id="menu-3" onClick={actions?.["menu-3"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      <h2 className="text-headline-md font-headline-md text-primary dark:text-inverse-primary font-bold">Settings &amp; Preferences</h2>
      </div>
      <div className="flex items-center gap-stack-default">
      <button className="text-secondary dark:text-on-surface-variant hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors p-1.5 rounded-DEFAULT flex items-center justify-center" type="button" aria-label="Notifications" data-action-id="notifications-4" onClick={actions?.["notifications-4"]}>
      <Bell className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="text-secondary dark:text-on-surface-variant hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-colors p-1.5 rounded-DEFAULT flex items-center justify-center" type="button" aria-label="Help" data-action-id="help-5" onClick={actions?.["help-5"]}>
      <CircleHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <div className="w-px h-5 bg-outline-variant/50 mx-1"></div>
      <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center text-[11px] font-bold shrink-0 border border-outline-variant/30 ml-1">
                          AU
                      </div>
      </div>
      </header>
      {/* Scrollable Workspace */}
      <main className="flex-1 overflow-y-auto p-container-padding lg:p-[24px]">
      <div className="max-w-4xl mx-auto flex flex-col gap-[24px]">
      {/* Toast Notification (Hidden by default, shown via JS) */}
      <div className="hidden bg-surface-container-lowest border border-outline-variant rounded-DEFAULT p-3 flex items-center gap-3 shadow-sm transform translate-y-[-10px] opacity-0 transition-colors duration-300" id="save-toast">
      <div className="w-6 h-6 rounded-full bg-[#e8f5e9] flex items-center justify-center shrink-0">
      <Check className="text-[#2e7d32] text-[14px]" aria-hidden={true} focusable="false" />
      </div>
      <span className="text-body-sm font-body-sm text-on-surface">All preferences saved successfully.</span>
      <button className="ml-auto text-secondary hover:text-on-surface" type="button" aria-label="Close" data-action-id="close-6" onClick={actions?.["close-6"]}>
      <X className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      {/* Section 1 & 2 Container (Grid for wider screens) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px]">
      {/* 1. Default Views */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-DEFAULT p-container-padding flex flex-col gap-stack-default">
      <div className="flex items-center gap-2 border-b border-outline-variant/50 pb-2 mb-2">
      <Eye className="text-secondary text-[18px]" aria-hidden={true} focusable="false" />
      <h3 className="text-headline-md font-headline-md text-on-surface">Default Views</h3>
      </div>
      <p className="text-body-sm font-body-sm text-on-surface-variant mb-2">Select the landing surface you see when logging into DispatchBoard Lite.</p>
      <div className="flex flex-col gap-1">
      <label className="text-label-md font-label-md text-on-surface">Landing Surface</label>
      <div className="relative">
      <select className="w-full h-[32px] pl-3 pr-8 rounded-DEFAULT border-outline-variant bg-surface-container-lowest text-body-sm font-body-sm focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer">
      <option value="operations">Operations Dashboard</option>
      <option value="queue">Active Queue</option>
      <option value="teams">Team Overview</option>
      <option value="insights">Insights &amp; Reports</option>
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      </section>
      {/* 2. Saved Filters */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-DEFAULT p-container-padding flex flex-col gap-stack-default">
      <div className="flex items-center gap-2 border-b border-outline-variant/50 pb-2 mb-2">
      <ListFilter className="text-secondary text-[18px]" aria-hidden={true} focusable="false" />
      <h3 className="text-headline-md font-headline-md text-on-surface">Saved Filters</h3>
      </div>
      <p className="text-body-sm font-body-sm text-on-surface-variant mb-2">Manage active global filters applied to your tables.</p>
      <div className="flex flex-col gap-2">
      {/* Filter Item */}
      <div className="flex items-center justify-between p-2 rounded-DEFAULT border border-outline-variant/50 bg-surface hover:bg-surface-container-low transition-colors group">
      <div className="flex items-center gap-2 min-w-0">
      <Tag className="text-secondary text-[14px]" aria-hidden={true} focusable="false" />
      <span className="text-body-sm font-body-sm text-on-surface truncate">High Priority Jobs (Zone A)</span>
      </div>
      <button className="text-secondary hover:text-error transition-colors p-1 rounded-DEFAULT opacity-0 group-hover:opacity-100 focus:opacity-100" title="Delete Filter" type="button" data-action-id="delete-filter-7" onClick={actions?.["delete-filter-7"]}>
      <Trash2 className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      {/* Filter Item */}
      <div className="flex items-center justify-between p-2 rounded-DEFAULT border border-outline-variant/50 bg-surface hover:bg-surface-container-low transition-colors group">
      <div className="flex items-center gap-2 min-w-0">
      <Tag className="text-secondary text-[14px]" aria-hidden={true} focusable="false" />
      <span className="text-body-sm font-body-sm text-on-surface truncate">SLA &lt; 1hr</span>
      </div>
      <button className="text-secondary hover:text-error transition-colors p-1 rounded-DEFAULT opacity-0 group-hover:opacity-100 focus:opacity-100" title="Delete Filter" type="button" data-action-id="delete-filter-8" onClick={actions?.["delete-filter-8"]}>
      <Trash2 className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      </section>
      </div>
      {/* 3. Workflow Preferences */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-DEFAULT p-container-padding flex flex-col gap-stack-default">
      <div className="flex items-center gap-2 border-b border-outline-variant/50 pb-2 mb-2">
      <SlidersHorizontal className="text-secondary text-[18px]" aria-hidden={true} focusable="false" />
      <h3 className="text-headline-md font-headline-md text-on-surface">Workflow Preferences</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-container-padding">
      {/* Density Toggle */}
      <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-1">
      <label className="text-label-md font-label-md text-on-surface">Information Density</label>
      <p className="text-[11px] text-on-surface-variant leading-tight">Controls row height and padding in data tables.</p>
      </div>
      <div className="flex bg-surface-container p-1 rounded-DEFAULT border border-outline-variant/30 w-fit">
      <button className="px-4 py-1.5 rounded-DEFAULT bg-surface-container-lowest shadow-sm text-label-md font-label-md text-on-surface flex items-center gap-2 border border-outline-variant/20" type="button" data-action-id="compact-9" onClick={actions?.["compact-9"]}>
      <Rows2 className="text-[14px]" aria-hidden={true} focusable="false" /> Compact
                                      </button>
      <button className="px-4 py-1.5 rounded-DEFAULT text-label-md font-label-md text-on-surface-variant hover:bg-surface-container-low flex items-center gap-2 transition-colors" type="button" data-action-id="comfortable-10" onClick={actions?.["comfortable-10"]}>
      <Rows3 className="text-[14px]" aria-hidden={true} focusable="false" /> Comfortable
                                      </button>
      </div>
      </div>
      {/* Auto-Refresh */}
      <div className="flex flex-col gap-2">
      <div className="flex flex-col gap-1">
      <label className="text-label-md font-label-md text-on-surface">Auto-Refresh Rate</label>
      <p className="text-[11px] text-on-surface-variant leading-tight">Frequency for live data updates across boards.</p>
      </div>
      <div className="relative w-full max-w-[200px]">
      <select className="w-full h-[32px] pl-3 pr-8 rounded-DEFAULT border-outline-variant bg-surface-container-lowest text-body-sm font-body-sm focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer">
      <option value="live">Real-time (WebSocket)</option>
      <option value="15s">Every 15 seconds</option>
      <option selected={true} value="30s">Every 30 seconds</option>
      <option value="60s">Every 1 minute</option>
      <option value="manual">Manual only</option>
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-[16px]" aria-hidden={true} focusable="false" />
      </div>
      </div>
      </div>
      </section>
      {/* 4. Notification Settings */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-DEFAULT p-container-padding flex flex-col gap-stack-default">
      <div className="flex items-center gap-2 border-b border-outline-variant/50 pb-2 mb-2">
      <BellRing className="text-secondary text-[18px]" aria-hidden={true} focusable="false" />
      <h3 className="text-headline-md font-headline-md text-on-surface">Notification Settings</h3>
      </div>
      <div className="flex flex-col gap-3">
      <label className="flex items-start gap-3 cursor-pointer group">
      <div className="mt-0.5">
      <input defaultChecked={true} className="rounded-DEFAULT border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer" type="checkbox" />
      </div>
      <div className="flex flex-col">
      <span className="text-body-sm font-body-sm text-on-surface font-semibold group-hover:text-primary transition-colors">Urgent Job Alerts</span>
      <span className="text-[11px] text-on-surface-variant">Receive toast notifications for jobs marked with 'Critical' priority.</span>
      </div>
      </label>
      <label className="flex items-start gap-3 cursor-pointer group">
      <div className="mt-0.5">
      <input defaultChecked={true} className="rounded-DEFAULT border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer" type="checkbox" />
      </div>
      <div className="flex flex-col">
      <span className="text-body-sm font-body-sm text-on-surface font-semibold group-hover:text-primary transition-colors">SLA Breach Warnings</span>
      <span className="text-[11px] text-on-surface-variant">Alert when active jobs are within 15 minutes of SLA threshold.</span>
      </div>
      </label>
      <label className="flex items-start gap-3 cursor-pointer group">
      <div className="mt-0.5">
      <input className="rounded-DEFAULT border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer" type="checkbox" />
      </div>
      <div className="flex flex-col">
      <span className="text-body-sm font-body-sm text-on-surface font-semibold group-hover:text-primary transition-colors">Team Status Changes</span>
      <span className="text-[11px] text-on-surface-variant">Notify when field units switch between 'Available', 'En Route', and 'Offline'.</span>
      </div>
      </label>
      </div>
      </section>
      {/* 5. System Controls & Action Footer */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-container-padding border-t border-outline-variant pt-container-padding mt-4 mb-8">
      <div className="flex items-center gap-2 w-full sm:w-auto">
      <button className="px-3 py-1.5 h-[32px] bg-surface-container-lowest border border-outline-variant rounded-DEFAULT text-body-sm font-body-sm text-error hover:bg-error-container/20 transition-colors flex items-center justify-center gap-1.5 w-full sm:w-auto" type="button" data-action-id="reset-to-defaults-11" onClick={actions?.["reset-to-defaults-11"]}>
      <RotateCcw className="text-[14px]" aria-hidden={true} focusable="false" />
                                  Reset to Defaults
                              </button>
      <button className="px-3 py-1.5 h-[32px] bg-surface-container-lowest border border-outline-variant rounded-DEFAULT text-body-sm font-body-sm text-on-surface hover:bg-surface-container-low transition-colors flex items-center justify-center gap-1.5 w-full sm:w-auto hidden sm:flex" type="button" data-action-id="export-config-12" onClick={actions?.["export-config-12"]}>
      <Download className="text-[14px]" aria-hidden={true} focusable="false" />
                                  Export Config
                              </button>
      </div>
      <div className="flex items-center gap-2 w-full sm:w-auto mt-4 sm:mt-0">
      <button className="px-4 py-1.5 h-[32px] bg-surface-container-lowest border border-outline-variant rounded-DEFAULT text-body-sm font-body-sm text-on-surface hover:bg-surface-container-low transition-colors flex items-center justify-center gap-1.5 w-full sm:w-auto" type="button" data-action-id="retry-connection-13" onClick={actions?.["retry-connection-13"]}>
                                  Retry Connection
                              </button>
      <button className="px-4 py-1.5 h-[32px] bg-primary rounded-DEFAULT text-label-md font-label-md text-on-primary hover:bg-primary/90 transition-colors shadow-sm flex items-center justify-center gap-1.5 w-full sm:w-auto" type="button" data-action-id="save-preferences-14" onClick={actions?.["save-preferences-14"]}>
      <Save className="text-[14px]" aria-hidden={true} focusable="false" />
                                  Save Preferences
                              </button>
      </div>
      </div>
      </div>
      </main>
      </div>
      {/* Bottom Nav Bar (Mobile) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-surface dark:bg-surface-container border-t border-outline-variant/30 z-50 flex items-center justify-around h-[56px] pb-safe">
      <a className="flex flex-col items-center justify-center w-full h-full text-secondary hover:text-primary transition-colors" href="#" data-action-id="ops-8" onClick={actions?.["ops-8"]}>
      <LayoutDashboard className="text-[24px] mb-0.5" aria-hidden={true} focusable="false" />
      <span className="text-[10px] font-label-md leading-none">Ops</span>
      </a>
      <a className="flex flex-col items-center justify-center w-full h-full text-secondary hover:text-primary transition-colors" href="#" data-action-id="queue-9" onClick={actions?.["queue-9"]}>
      <GripHorizontal className="text-[24px] mb-0.5" aria-hidden={true} focusable="false" />
      <span className="text-[10px] font-label-md leading-none">Queue</span>
      </a>
      {/* Active Tab Mobile */}
      <a className="flex flex-col items-center justify-center w-full h-full text-primary relative" href="#" data-action-id="settings-10" onClick={actions?.["settings-10"]}>
      <div className="absolute top-1 w-10 h-[28px] bg-secondary-container/40 rounded-full -z-10"></div>
      <Settings  style={{fontVariationSettings: "'FILL' 1"}} className="text-[24px] mb-0.5" aria-hidden={true} focusable="false" />
      <span className="text-[10px] font-label-md leading-none font-bold">Settings</span>
      </a>
      </nav>
      
    </>
  );
}
