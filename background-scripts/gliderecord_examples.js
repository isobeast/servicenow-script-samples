/**
 * Background Script: GlideRecord / GlideAggregate examples
 *
 * Run in: System Definition -> Scripts - Background
 *
 * Read-only by default. The bulk update at the bottom is wrapped in
 * a DRY_RUN flag so nothing changes until you set it to false.
 */

var DRY_RUN = true;

// 1. Simple query with addQuery and setLimit
gs.info('--- 5 most recent active P1 incidents ---');
var inc = new GlideRecord('incident');
inc.addActiveQuery();
inc.addQuery('priority', 1);
inc.orderByDesc('opened_at');
inc.setLimit(5);
inc.query();
while (inc.next()) {
    gs.info(inc.getValue('number') + ' | ' + inc.getValue('short_description'));
}

// 2. Encoded query (copy from a list filter: right-click breadcrumb -> Copy query)
gs.info('--- Unassigned incidents opened in the last 7 days ---');
var unassigned = new GlideRecord('incident');
unassigned.addEncodedQuery('assigned_toISEMPTY^opened_at>=javascript:gs.beginningOfLast7Days()');
unassigned.query();
gs.info('Count: ' + unassigned.getRowCount());

// 3. Dot-walking to a reference field
gs.info('--- Caller department for one incident ---');
var one = new GlideRecord('incident');
one.setLimit(1);
one.query();
if (one.next()) {
    gs.info(one.getValue('number') + ' caller dept: ' + one.caller_id.department.getDisplayValue());
}

// 4. GlideAggregate: count incidents per category (faster than getRowCount on big tables)
gs.info('--- Active incidents by category ---');
var agg = new GlideAggregate('incident');
agg.addActiveQuery();
agg.addAggregate('COUNT');
agg.groupBy('category');
agg.query();
while (agg.next()) {
    gs.info((agg.getDisplayValue('category') || '(empty)') + ': ' + agg.getAggregate('COUNT'));
}

// 5. Bulk update, done carefully
gs.info('--- Bulk update (DRY_RUN=' + DRY_RUN + ') ---');
var stale = new GlideRecord('incident');
stale.addQuery('state', 6); // Resolved
stale.addQuery('resolved_at', '<', gs.daysAgoStart(30));
stale.query();
var updated = 0;
while (stale.next()) {
    if (!DRY_RUN) {
        stale.setValue('state', 7); // Closed
        stale.setWorkflow(false);   // skip business rules / notifications
        stale.update();
    }
    updated++;
}
gs.info((DRY_RUN ? 'Would close ' : 'Closed ') + updated + ' resolved incident(s).');
