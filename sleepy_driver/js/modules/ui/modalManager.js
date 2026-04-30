/**
 * Modal Manager Module
 * Handles modal window operations
 */

const ModalManager = (() => {
    const WAKEUP_MODAL_ID = "wakeupModal";
    const SETTINGS_MODAL_ID = "settingsModal";
    let isAnyModalOpen = false;

    return {
        /**
         * Initialize modal event listeners
         */
        init() {
            // Close settings modal when clicking outside
            window.addEventListener("click", (event) => {
                const settingsModal = DOMUtils.getById(SETTINGS_MODAL_ID);
                if (event.target === settingsModal) {
                    this.closeSettings();
                }
            });
        },

        /**
         * Show wakeup alert modal
         */
        showWakeupAlert() {
            DOMUtils.setVisible(WAKEUP_MODAL_ID, true);
            isAnyModalOpen = true;
        },

        /**
         * Close wakeup alert modal
         */
        closeWakeupAlert() {
            DOMUtils.setVisible(WAKEUP_MODAL_ID, false);
            isAnyModalOpen = false;
            AudioManager.stopAudio();
        },

        /**
         * Open settings modal
         */
        openSettings() {
            DOMUtils.setVisible(SETTINGS_MODAL_ID, true);
            isAnyModalOpen = true;
        },

        /**
         * Close settings modal
         */
        closeSettings() {
            DOMUtils.setVisible(SETTINGS_MODAL_ID, false);
            isAnyModalOpen = false;
        },

        /**
         * Check if any modal is open
         * @returns {boolean} True if modal is open
         */
        isOpen() {
            return isAnyModalOpen;
        },

        /**
         * Set modal open state
         * @param {boolean} open - Modal state
         */
        setOpenState(open) {
            isAnyModalOpen = open;
        }
    };
})();
