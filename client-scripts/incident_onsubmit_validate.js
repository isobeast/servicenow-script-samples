/**
 * Client Script: Validate short description on submit
 *
 * Table:  Incident [incident]
 * Type:   onSubmit
 * UI:     All
 *
 * Stops the form from saving if the short description is too short
 * or is just a placeholder like "help" or "issue".
 */
function onSubmit() {
    g_form.clearMessages();

    var text = (g_form.getValue('short_description') || '').trim();
    var vague = ['help', 'issue', 'problem', 'not working', 'test'];

    if (text.length < 10) {
        g_form.addErrorMessage('Short description must be at least 10 characters.');
        return false;
    }

    if (vague.indexOf(text.toLowerCase()) > -1) {
        g_form.addErrorMessage('Please describe the issue more specifically.');
        return false;
    }

    return true;
}
