/**
 * Status UI Module
 * Handles status display updates
 */

const StatusUI = (() => {
    const STATUS_ID = "status";
    const SLEEPY_CLASS = "sleepy";

    return {
        /**
         * Update status display
         * @param {string} status - "Awake" or "Sleepy"
         */
        updateStatus(status) {
            DOMUtils.setText(STATUS_ID, status);
            
            const isSleepy = status === "Sleepy";
            DOMUtils.toggleClass(STATUS_ID, SLEEPY_CLASS, isSleepy);
        },

        /**
         * Reset status to Ready
         */
        reset() {
            DOMUtils.setText(STATUS_ID, "Ready");
            DOMUtils.removeClass(STATUS_ID, SLEEPY_CLASS);
        },

        /**
         * Get current status
         * @returns {string} Current status text
         */
        getCurrentStatus() {
            return DOMUtils.getById(STATUS_ID).textContent;
        }
    };
})();
