/**
 * Client Script: Category change handling
 *
 * Table:  Incident [incident]
 * Type:   onChange
 * Field:  Category
 * UI:     All
 *
 * Makes Subcategory mandatory for categories that use it and
 * shows a short hint under the field.
 */
function onChange(control, oldValue, newValue, isLoading, isTemplate) {
    if (isLoading) {
        return;
    }

    g_form.hideFieldMsg('subcategory', true);

    var needsSubcategory = ['hardware', 'software', 'network', 'database'];
    var required = needsSubcategory.indexOf(newValue) > -1;

    g_form.setMandatory('subcategory', required);

    if (required) {
        g_form.showFieldMsg('subcategory', 'Pick a subcategory so the incident is routed correctly.', 'info');
    } else {
        g_form.clearValue('subcategory');
    }
}
