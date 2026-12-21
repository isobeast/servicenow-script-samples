/**
 * Business Rule: Fire event when incident is reassigned
 *
 * Table:     Incident [incident]
 * When:      after
 * Insert:    false
 * Update:    true
 * Condition: current.assignment_group.changes() && !current.assignment_group.nil()
 *
 * Queues a custom event so a Notification (or Flow) can tell the new
 * group about the incident. Register the event first in
 * System Policy -> Events -> Registry as "incident.reassigned".
 */
(function executeRule(current, previous /*null when async*/) {

    var oldGroup = previous.assignment_group.getDisplayValue() || '(none)';
    var newGroup = current.assignment_group.getDisplayValue();

    // parm1 = new group sys_id, parm2 = readable summary
    gs.eventQueue(
        'incident.reassigned',
        current,
        current.getValue('assignment_group'),
        oldGroup + ' -> ' + newGroup
    );

    // Note: no current.update() here. Calling update() in an after rule
    // re-triggers business rules; set field values in a before rule instead.

})(current, previous);
