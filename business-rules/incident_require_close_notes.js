/**
 * Business Rule: Require close notes when resolving
 *
 * Table:     Incident [incident]
 * When:      before
 * Insert:    false
 * Update:    true
 * Condition: current.state.changesTo(6)   // 6 = Resolved
 *
 * Server-side safety net: even if a client script is bypassed
 * (e.g. an import or REST call), the record cannot be resolved
 * without close code and close notes.
 */
(function executeRule(current, previous /*null when async*/) {

    var missing = [];

    if (current.close_code.nil()) {
        missing.push('Resolution code');
    }
    if (current.close_notes.nil()) {
        missing.push('Resolution notes');
    }

    if (missing.length > 0) {
        gs.addErrorMessage('Please fill in: ' + missing.join(', ') + ' before resolving.');
        current.setAbortAction(true);
    }

})(current, previous);
