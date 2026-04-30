/**
 * Alert Manager Module
 * Handles alert triggering and notification logic
 */

const AlertManager = (() => {
    return {
        /**
         * Trigger sleepiness alert
         */
        trigger() {
            // Show modal
            ModalManager.showWakeupAlert();
            
            // Play alert sound
            AudioManager.playAlertSound();
            
            // Log to server
            this.logToServer("Sleepy");
        },

        /**
         * Log alert to server
         * @param {string} status - Status to log
         */
        async logToServer(status) {
            try {
                const response = await fetch(APP_CONFIG.api.logger, {
                    method: "POST",
                    headers: { "Content-Type": "application/x-www-form-urlencoded" },
                    body: `status=${encodeURIComponent(status)}`
                });

                if (!response.ok) {
                    console.error("Server returned error:", response.status);
                }
            } catch (error) {
                console.error("Failed to log status:", error);
            }
        }
    };
})();
