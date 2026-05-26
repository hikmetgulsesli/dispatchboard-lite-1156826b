# STITCH_BATCH_BRIEF

Generate exactly 6 production-quality UI screens for the Product Surface targets below.
Batch stage: all surfaces.
Generate every SCREEN_SPEC in this batch call. Do not generate screens outside this stage.
If this Stitch project already has screens from an earlier stage, preserve the same visual system, navigation pattern, density, typography, spacing, and component language.
Target device type: DESKTOP.
All visible user-facing text must be in English.

## PRODUCT_VISION_SUMMARY
- DispatchBoard Lite turns the user's request into a directly usable web workflow. The first experience must be the actual web product behavior, not a marketing landing page or placeholder demo.
- - FR-001: Build a compact browser-based equipment dispatch board called DispatchBoard Lite. It should manage field teams, job queue, assignment status, urgent flags, daily workload insights, and settings. Use a Vite React web app with responsive desktop and mobile screens, persistent local state, and clear actions for…
- Users who need the requested web product to work immediately with clear feedback, recovery paths, and deterministic verification hooks.

## REQUIRED_SCREEN_TITLES
- Field Operations - DispatchBoard Lite
- Field Editor - DispatchBoard Lite
- Queue and Status Management - DispatchBoard Lite
- Team Assignment - DispatchBoard Lite
- Insights - DispatchBoard Lite
- Settings and Preferences - DispatchBoard Lite

## SCREEN_SPECS
SCREEN_SPEC_1:
- exact_screen_title: Field Operations - DispatchBoard Lite
- surface_id: SURF_FIELD_OPERATIONS
- unique_canvas_caption: Field Operations: summary metrics, primary list/board/table, filters, search, selected item preview, empty/loading/error states.
- purpose: Give the user the main operational view for inspecting, searching, filtering, and acting on Field data.
- required_content: summary metrics, primary list/board/table, filters, search, selected item preview, empty/loading/error states.
- data_entities: Field, ActivityEvent, Preference
- visible_actions: ACT_SEARCH_RECORDS as search_input_persistent, ACT_CREATE_RECORD as primary_button, ACT_SELECT_RECORD as inline_edit, ACT_RETRY_LOAD as secondary_button
- entry_exit_rules: direct_url -> If data is unavailable, stay on the same surface and show retry/clear actions.
- design_guidance: Dense but calm product UI; avoid marketing hero composition and unrelated admin/reporting modules.

SCREEN_SPEC_2:
- exact_screen_title: Field Editor - DispatchBoard Lite
- surface_id: SURF_FIELD_EDITOR
- unique_canvas_caption: Field Editor: form fields, required/optional indicators, validation messages, save/cancel controls, unsaved-state feedback.
- purpose: Let the user create, edit, validate, save, cancel, and recover Field changes.
- required_content: form fields, required/optional indicators, validation messages, save/cancel controls, unsaved-state feedback.
- data_entities: Field, ValidationError
- visible_actions: ACT_SAVE_RECORD as form_submit, ACT_CANCEL_EDIT as secondary_button
- entry_exit_rules: SURF_FIELD_OPERATIONS -> Save returns to SURF_FIELD_OPERATIONS with persisted changes; cancel preserves existing data and closes the editor.
- design_guidance: Form layout must be clear and task-specific; do not invent payment, onboarding, or unrelated identity forms.

SCREEN_SPEC_3:
- exact_screen_title: Queue and Status Management - DispatchBoard Lite
- surface_id: SURF_QUEUE_AND_STATUS_MANAGEMENT
- unique_canvas_caption: Queue and Status Management: queue/status lanes, SLA or priority markers, ownership, blockers, aging indicators, and next-action controls.
- purpose: Help users organize Field work by queue, status, and SLA state when those signals are part of the requested product.
- required_content: queue/status lanes, SLA or priority markers, ownership, blockers, aging indicators, and next-action controls.
- data_entities: Field, ActivityEvent, Preference
- visible_actions: ACT_SEARCH_RECORDS as search_input_persistent, ACT_SELECT_RECORD as inline_edit, ACT_UPDATE_RECORD_STATUS as inline_edit
- entry_exit_rules: SURF_FIELD_OPERATIONS -> Status changes keep the user in the same Field context and expose recoverable failure feedback.
- design_guidance: Represent operational state clearly; do not flatten queue/SLA work into decorative metrics.

SCREEN_SPEC_4:
- exact_screen_title: Team Assignment - DispatchBoard Lite
- surface_id: SURF_TEAM_ASSIGNMENT
- unique_canvas_caption: Team Assignment: teams list, field counts, missing or stale indicators, reassignment controls, and recent activity.
- purpose: Show how field work is assigned, pending, missing, or blocked across teams.
- required_content: teams list, field counts, missing or stale indicators, reassignment controls, and recent activity.
- data_entities: Field, ActivityEvent
- visible_actions: ACT_SEARCH_RECORDS as search_input_persistent, ACT_SELECT_RECORD as inline_edit, ACT_ASSIGN_RECORD as context_menu, ACT_FILTER_INSIGHTS as context_menu
- entry_exit_rules: SURF_FIELD_OPERATIONS, SURF_QUEUE_AND_STATUS_MANAGEMENT -> Reassignment preserves the selected Field and updates visible assignment/status counts.
- design_guidance: Make assignment state scannable without creating a separate HR or account-management module.

SCREEN_SPEC_5:
- exact_screen_title: Insights - DispatchBoard Lite
- surface_id: SURF_INSIGHTS
- unique_canvas_caption: Insights: small metrics, recent activity, state distribution, actionable follow-up hints, empty/error state.
- purpose: Show useful summaries, trends, and status signals derived from Field data without becoming a separate analytics product.
- required_content: small metrics, recent activity, state distribution, actionable follow-up hints, empty/error state.
- data_entities: Field, ActivityEvent
- visible_actions: ACT_FILTER_INSIGHTS as context_menu, ACT_EXPORT_SUMMARY as secondary_button
- entry_exit_rules: SURF_FIELD_OPERATIONS -> No external BI/admin area; returns to SURF_FIELD_OPERATIONS.
- design_guidance: Keep insight content project-relevant and compact; no generic charts unrelated to the requested domain.

SCREEN_SPEC_6:
- exact_screen_title: Settings and Preferences - DispatchBoard Lite
- surface_id: SURF_SETTINGS_AND_PREFERENCES
- unique_canvas_caption: Settings and Preferences: saved filters, default views, notification or density preferences when relevant, reset controls, and visible save feedback.
- purpose: Let users adjust Field workflow preferences, saved filters, defaults, or product settings requested by the task.
- required_content: saved filters, default views, notification or density preferences when relevant, reset controls, and visible save feedback.
- data_entities: Preference
- visible_actions: ACT_SAVE_PREFERENCES as form_submit, ACT_RETRY_LOAD as secondary_button
- entry_exit_rules: SURF_FIELD_OPERATIONS -> Saved preferences immediately affect visible product state or show a clear confirmation.
- design_guidance: Settings must support the requested workflow only; do not invent unrelated profile or billing areas.

## OUTPUT_RULES
- Create one distinct canvas/frame per SCREEN_SPEC.
- Do not create a design-system/style-guide canvas as an output screen. Apply the design system inside the product screens only.
- Do not output palette, typography, component inventory, or moodboard screens.
- Use exact_screen_title as the screen title/name. Do not rename screens to generic labels.
- Use unique_canvas_caption for that screen only. Do not reuse one global caption across screens.
- Do not place the whole chunk summary, PRD summary, Key Deliverables text, or any follow-up question as visible screen captions.
- Do not write 'How would you like to proceed?', 'We could refine...', or similar assistant chat text in the design output.
- Each screen must visibly emphasize its own required_content and visible_actions. Do not let all screens share the same layout content.

## STRICT_UI_SCOPE_CONTRACT
- Every generated screen must map to one or more SCREEN_SPECS above.
- Do not invent modules, dashboards, marketing pages, admin areas, ecommerce flows, docs, account, or profile areas outside the Product Surfaces.
- Every permitted action from the matching Product Surface should have a plausible visible control or platform-appropriate interaction.
- Empty, loading, validation, and error states may be included only inside the declared Product Surfaces.

## PRODUCT_SURFACES
1. SURF_FIELD_OPERATIONS - Field Operations
   Purpose: Give the user the main operational view for inspecting, searching, filtering, and acting on Field data.
   Data: Field, ActivityEvent, Preference
   Core content: summary metrics, primary list/board/table, filters, search, selected item preview, empty/loading/error states.
   Actions: ACT_SEARCH_RECORDS (search_input_persistent), ACT_CREATE_RECORD (primary_button), ACT_SELECT_RECORD (inline_edit), ACT_RETRY_LOAD (secondary_button)
   Entry/exit: direct_url -> If data is unavailable, stay on the same surface and show retry/clear actions.
   Guidance: Dense but calm product UI; avoid marketing hero composition and unrelated admin/reporting modules.

2. SURF_FIELD_EDITOR - Field Editor
   Purpose: Let the user create, edit, validate, save, cancel, and recover Field changes.
   Data: Field, ValidationError
   Core content: form fields, required/optional indicators, validation messages, save/cancel controls, unsaved-state feedback.
   Actions: ACT_SAVE_RECORD (form_submit), ACT_CANCEL_EDIT (secondary_button)
   Entry/exit: SURF_FIELD_OPERATIONS -> Save returns to SURF_FIELD_OPERATIONS with persisted changes; cancel preserves existing data and closes the editor.
   Guidance: Form layout must be clear and task-specific; do not invent payment, onboarding, or unrelated identity forms.

3. SURF_QUEUE_AND_STATUS_MANAGEMENT - Queue and Status Management
   Purpose: Help users organize Field work by queue, status, and SLA state when those signals are part of the requested product.
   Data: Field, ActivityEvent, Preference
   Core content: queue/status lanes, SLA or priority markers, ownership, blockers, aging indicators, and next-action controls.
   Actions: ACT_SEARCH_RECORDS (search_input_persistent), ACT_SELECT_RECORD (inline_edit), ACT_UPDATE_RECORD_STATUS (inline_edit)
   Entry/exit: SURF_FIELD_OPERATIONS -> Status changes keep the user in the same Field context and expose recoverable failure feedback.
   Guidance: Represent operational state clearly; do not flatten queue/SLA work into decorative metrics.

4. SURF_TEAM_ASSIGNMENT - Team Assignment
   Purpose: Show how field work is assigned, pending, missing, or blocked across teams.
   Data: Field, ActivityEvent
   Core content: teams list, field counts, missing or stale indicators, reassignment controls, and recent activity.
   Actions: ACT_SEARCH_RECORDS (search_input_persistent), ACT_SELECT_RECORD (inline_edit), ACT_ASSIGN_RECORD (context_menu), ACT_FILTER_INSIGHTS (context_menu)
   Entry/exit: SURF_FIELD_OPERATIONS, SURF_QUEUE_AND_STATUS_MANAGEMENT -> Reassignment preserves the selected Field and updates visible assignment/status counts.
   Guidance: Make assignment state scannable without creating a separate HR or account-management module.

5. SURF_INSIGHTS - Insights
   Purpose: Show useful summaries, trends, and status signals derived from Field data without becoming a separate analytics product.
   Data: Field, ActivityEvent
   Core content: small metrics, recent activity, state distribution, actionable follow-up hints, empty/error state.
   Actions: ACT_FILTER_INSIGHTS (context_menu), ACT_EXPORT_SUMMARY (secondary_button)
   Entry/exit: SURF_FIELD_OPERATIONS -> No external BI/admin area; returns to SURF_FIELD_OPERATIONS.
   Guidance: Keep insight content project-relevant and compact; no generic charts unrelated to the requested domain.

6. SURF_SETTINGS_AND_PREFERENCES - Settings and Preferences
   Purpose: Let users adjust Field workflow preferences, saved filters, defaults, or product settings requested by the task.
   Data: Preference
   Core content: saved filters, default views, notification or density preferences when relevant, reset controls, and visible save feedback.
   Actions: ACT_SAVE_PREFERENCES (form_submit), ACT_RETRY_LOAD (secondary_button)
   Entry/exit: SURF_FIELD_OPERATIONS -> Saved preferences immediately affect visible product state or show a clear confirmation.
   Guidance: Settings must support the requested workflow only; do not invent unrelated profile or billing areas.

## UI_SAFE_PRD_CONTEXT
Use this only to understand product behavior and missing UI states. Do not render this text directly. SCREEN_SPECS remain the active screen source.
## 1. Context And Goals - Overview: DispatchBoard Lite turns the user's request into a directly usable web workflow. The first experience must be the actual web product behavior, not a marketing landing page or placeholder demo. - Target Audience: Users who need the requested web product to work immediately with clear feedback, recovery paths, and deterministic verification hooks. - UI Language: English. Pipeline metadata, action IDs, surface IDs, story titles, technical reports, and file identifiers remain English. - Core Objectives: - FR-001: Build a compact browser-based equipment dispatch board called DispatchBoard Lite. It should manage field teams, job queue, assignment status, urgent flags, daily workload insights, and settings. Use a Vite React web app with responsive desktop and mobile screens, persistent local state, and clear actions for create job, assign team, mark en route, complete job, filter queue, and update settings. - Business Goals: reduce ambiguity for downstream agents, preserve the requested domain, and keep unrelated modules out of scope. - User Goals: inspect current state, take primary actions, understand validation/recovery feedback, and return to a stable state after failures. - Primary Workflows: load product state, perform the main action, recover from validation/system errors, and verify final state through the platform-appropriate test surface. - Non-Functional: first usable state under 2s for local/frontend apps, WCAG 2.1 AA for UI platforms, deterministic test handles, and responsive behavior for UI platforms. - External Dependencies: none unless explicitly listed in the task or System Contracts. ## 3. Behavioral And Action Contract ## 5. Validation And Error Strategy - Validation Rules: required text fields cannot be empty; status/enum values must be known; dates/timestamps must be parseable; destructive actions require explicit user intent. - Business Logic Errors: show contextual messages near the action and keep the previous valid state. - System/Network Errors: show a retryable banner or inline state with lastError details suitable for QA, not a silent reset. - Error Display Policy: forms use inline errors; global load/persist failures use compact banners or state panels; no blocking alert dialogs unless the platform requires them. ## 9. Out Of Scope - No physical screen table, screen-count field, or agent-invented screen list in PLAN. - DESIGN receives only scoped UI-facing context derived from Product Surfaces, display fields, permitted actions, validation behavior, and UI anti-goals. - No modules outside Product Surfaces, Action Contracts, or explicit task requirements. - No local fallback design; DESIGN must use Stitch when DESIGN_REQUIRED=true and must block on Stitch failure.