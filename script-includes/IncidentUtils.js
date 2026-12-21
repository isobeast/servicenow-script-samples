/**
 * Script Include: IncidentUtils
 *
 * Name:            IncidentUtils
 * Client callable: true
 * Accessible from: This application scope only
 *
 * Reusable incident helpers. getCallerInfo() is called from the
 * client via GlideAjax; the other methods can be used from any
 * server-side script, e.g. new IncidentUtils().getOpenCount(userId).
 */
var IncidentUtils = Class.create();
IncidentUtils.prototype = Object.extendsObject(AbstractAjaxProcessor, {

    /**
     * GlideAjax entry point.
     * Returns JSON: { vip: boolean, openCount: number }
     */
    getCallerInfo: function () {
        var callerId = this.getParameter('sysparm_caller');
        var result = { vip: false, openCount: 0 };

        var user = new GlideRecord('sys_user');
        if (!callerId || !user.get(callerId)) {
            return JSON.stringify(result);
        }

        result.vip = user.getValue('vip') == '1';
        result.openCount = this.getOpenCount(callerId);

        return JSON.stringify(result);
    },

    /**
     * Number of active incidents where the user is the caller.
     */
    getOpenCount: function (userId) {
        var agg = new GlideAggregate('incident');
        agg.addQuery('caller_id', userId);
        agg.addActiveQuery();
        agg.addAggregate('COUNT');
        agg.query();

        return agg.next() ? parseInt(agg.getAggregate('COUNT'), 10) : 0;
    },

    /**
     * True if the incident has been open longer than the given hours.
     */
    isOlderThan: function (incidentGr, hours) {
        var opened = new GlideDateTime(incidentGr.getValue('opened_at'));
        var now = new GlideDateTime();
        var diffMs = now.getNumericValue() - opened.getNumericValue();

        return diffMs > hours * 60 * 60 * 1000;
    },

    type: 'IncidentUtils'
});
