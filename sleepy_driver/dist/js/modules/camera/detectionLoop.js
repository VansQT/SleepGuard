/**
 * Detection Loop Module
 * Handles the main detection loop and drowsiness detection logic
 */

const DetectionLoop = (() => {
    let animationFrameId = null;
    let sleepyStartTime = null;
    let notificationSent = false;

    return {
        /**
         * Start the detection loop
         */
        start() {
            if (!CameraManager.isRunning()) return;
            this.loop();
        },

        /**
         * Stop the detection loop
         */
        stop() {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
            }
            this.reset();
        },

        /**
         * Main detection loop
         */
        async loop() {
            // Skip if modal is open
            if (ModalManager.isOpen()) {
                animationFrameId = requestAnimationFrame(() => this.loop());
                return;
            }

            try {
                const webcam = CameraManager.getWebcam();
                const model = CameraManager.getModel();

                if (!webcam || !model) return;

                webcam.update();
                const prediction = await model.predict(webcam.canvas);

                // Determine alertness level
                const isAwake = prediction[0].probability > prediction[1].probability;
                
                // Update UI
                const status = isAwake ? "Awake" : "Sleepy";
                StatusUI.updateStatus(status);

                // Handle drowsiness detection
                this.handleDrowsinessDetection(isAwake);

            } catch (error) {
                console.error("Error during detection:", error);
            }

            animationFrameId = requestAnimationFrame(() => this.loop());
        },

        /**
         * Handle drowsiness detection logic
         * @param {boolean} isAwake - User is awake
         */
        handleDrowsinessDetection(isAwake) {
            if (!isAwake) {
                this.onDrowsinessDetected();
            } else {
                this.onAwakeDetected();
            }
        },

        /**
         * Handle drowsiness detected
         */
        onDrowsinessDetected() {
            if (sleepyStartTime === null) {
                sleepyStartTime = Date.now();
                notificationSent = false;
            }

            const elapsedTime = Date.now() - sleepyStartTime;
            if (elapsedTime >= APP_CONFIG.detection.sleepDelayMs && !notificationSent) {
                AlertManager.trigger();
                notificationSent = true;
            }
        },

        /**
         * Handle awake state detected
         */
        onAwakeDetected() {
            sleepyStartTime = null;
            notificationSent = false;
        },

        /**
         * Reset detection state
         */
        reset() {
            sleepyStartTime = null;
            notificationSent = false;
        },

        /**
         * Get current animation frame ID
         * @returns {number} Frame ID
         */
        getFrameId() {
            return animationFrameId;
        }
    };
})();
