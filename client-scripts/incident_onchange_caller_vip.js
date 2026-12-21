/**
 * Client Script: Warn when caller is a VIP (GlideAjax)
 *
 * Table:  Incident [incident]
 * Type:   onChange
 * Field:  Caller
 * UI:     All
 *
 * Calls the client-callable Script Include IncidentUtils
 * asynchronously to check the caller's VIP flag and open incident
 * count, then shows a message on the form.
 */
function onChange(control, oldValue, newValue, isLoading, isTemplate) {
    g_form.hideFieldMsg('caller_id', true);

    if (isLoading || !newValue) {
        return;
    }

    var ga = new GlideAjax('IncidentUtils');
    ga.addParam('sysparm_name', 'getCallerInfo');
    ga.addParam('sysparm_caller', newValue);
    ga.getXMLAnswer(function (answer) {
        if (!answer) {
            return;
        }

        var info = JSON.parse(answer);

        if (info.vip) {
            g_form.showFieldMsg('caller_id', 'VIP caller - handle with priority.', 'error');
        }
        if (info.openCount > 0) {
            g_form.showFieldMsg('caller_id', 'This caller has ' + info.openCount + ' other open incident(s).', 'info');
        }
    });
}
