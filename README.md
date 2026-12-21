# ServiceNow Script Samples

A small collection of server-side and client-side ServiceNow scripts showing common patterns used in ITSM development: Business Rules, Client Scripts, Script Includes (including GlideAjax) and GlideRecord queries.

Each file has a header comment saying where the script goes in the platform (table, type, when it runs) so it can be copied into a Personal Developer Instance (PDI) and tried out.

## Contents

| Folder | Script | What it shows |
| --- | --- | --- |
| `business-rules/` | `incident_auto_assign_by_category.js` | Before-insert rule that routes new incidents to an assignment group by category |
| `business-rules/` | `incident_require_close_notes.js` | Before-update rule that blocks resolving an incident without close notes |
| `business-rules/` | `incident_notify_on_reassign.js` | After-update rule that fires an event when the assignment group changes |
| `client-scripts/` | `incident_onchange_category.js` | onChange script that makes the subcategory mandatory and shows a hint |
| `client-scripts/` | `incident_onsubmit_validate.js` | onSubmit script that validates the short description |
| `client-scripts/` | `incident_onchange_caller_vip.js` | onChange script calling a Script Include via GlideAjax |
| `script-includes/` | `IncidentUtils.js` | Client-callable Script Include with reusable server logic |
| `background-scripts/` | `gliderecord_examples.js` | GlideRecord and GlideAggregate query patterns |

## Patterns demonstrated

- `current` / `previous` and `changesTo()` in Business Rules
- `current.setAbortAction(true)` with `gs.addErrorMessage()` for validation
- `gs.eventQueue()` for decoupled notifications
- `g_form` API: `setMandatory`, `showFieldMsg`, `getValue`, `clearMessages`
- Asynchronous `GlideAjax` calls (no synchronous `getXMLWait`)
- `AbstractAjaxProcessor` and `this.getParameter()`
- Encoded queries, `addQuery`, `setLimit`, `GlideAggregate` counts
- Safe bulk updates with `setWorkflow(false)` behind a dry-run flag

## How to try it

1. Get a free Personal Developer Instance at [developer.servicenow.com](https://developer.servicenow.com).
2. Create the Script Include first (System Definition → Script Includes), ticking **Client callable**.
3. Create the Business Rules and Client Scripts on the `incident` table with the settings in each file's header.
4. Run `background-scripts/gliderecord_examples.js` in **System Definition → Scripts - Background**.

> Assignment group names and sys_ids in these samples are placeholders. Replace them with values from your own instance.

## License

MIT
