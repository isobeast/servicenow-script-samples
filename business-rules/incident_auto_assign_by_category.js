/**
 * Business Rule: Auto-assign incident by category
 *
 * Table:     Incident [incident]
 * When:      before
 * Insert:    true
 * Update:    false
 * Condition: current.assignment_group.nil()
 *
 * Routes a new incident to an assignment group based on its category,
 * unless a group was already chosen.
 */
(function executeRule(current, previous /*null when async*/) {

    // Map of category value -> assignment group name (placeholders)
    var groupByCategory = {
        'network':  'Network',
        'hardware': 'Hardware',
        'software': 'Software',
        'database': 'Database'
    };

    var category = current.getValue('category');
    var groupName = groupByCategory[category];

    if (!groupName) {
        groupName = 'Service Desk'; // fallback group
    }

    var group = new GlideRecord('sys_user_group');
    if (group.get('name', groupName)) {
        current.setValue('assignment_group', group.getUniqueValue());
    } else {
        gs.warn('Auto-assign: assignment group "' + groupName + '" not found');
    }

})(current, previous);
