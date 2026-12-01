import { TRACKABLE_EVENT } from './constants/trackableEvents';

/**
 * Provide methods to send tracking events to google analytics
 *
 * Exported as a singleton
 *
 * Analytics is optional: `window.gtag` only exists when the build sets GA_MEASUREMENT_ID
 * (tools/tasks/buildMarkup.js) AND the visitor has accepted cookies (src/templates/layout.hbs).
 * Consent can arrive after this singleton is created, so `gtag` is looked up on every call.
 * Without it, every method is a silent no-op.
 *
 * @class EventTracker
 */
class EventTracker {
    // TODO: UiController.onToggleTerrain() and other toggle methods seem to be expecting a
    // different order to these arguments, possibly screwing up the way events are reported to GA
    /**
     * Send a custom event to google analytics
     *
     * @for EventTracker
     * @method recordEvent
     * @param category {TRACKABLE_EVENT}
     * @param action {string}
     * @param label {string}
     * @param value {string|null} [optional]
     */
    recordEvent(category, action, label, value = null) {
        if (!this._isEnabled()) {
            return;
        }

        // using underscores here to match google analytics api
        const event = {
            event_category: category,
            event_action: action,
            event_label: label
        };

        if (value) {
            event.value = value;
        }

        return window.gtag('event', event.event_category, event);
    }

    /**
     * Track a click on an outbound link
     *
     * @for EventTracker
     * @method recordClickOnOutboundLink
     * @param url {string}
     */
    recordClickOnOutboundLink(url) {
        if (!this._isEnabled()) {
            return;
        }

        // using underscores here to match google analytics api
        const event = {
            event_category: TRACKABLE_EVENT.OUTBOUND,
            event_label: url,
            transport_type: 'beacon'
        };

        return window.gtag('event', 'click', event);
    }

    /**
     * @private
     * @method _isEnabled
     * @returns {boolean}
     */
    _isEnabled() {
        return typeof window.gtag !== 'undefined';
    }
}

export default new EventTracker();
