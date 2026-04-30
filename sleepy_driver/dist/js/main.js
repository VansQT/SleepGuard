/**
 * Main Application Entry Point
 * Initializes all modules and handles user interactions
 */

const App = (() => {
    const LOADING_MIN_DURATION_MS = 5000;
    const LOADING_FADE_DURATION_MS = 700;
    const loadingStartedAt = Date.now();

    /**
     * Initialize application
     */
    async function init() {
        // Initialize UI modules
        ModalManager.init();
        AudioManager.init();

        // Expose global functions for HTML event handlers
        window.startCamera = startCamera;
        window.stopCamera = stopCamera;
        window.testSound = testSound;
        window.closeWakeupModal = closeWakeupModal;
        window.openSettingsModal = openSettingsModal;
        window.closeSettingsModal = closeSettingsModal;
        window.setSoundFile = setSoundFile;

        setupLoadingScreen();
    }

    /**
     * Start camera detection
     */
    async function startCamera() {
        const success = await CameraManager.init();
        if (success) {
            StatusUI.reset();
            DetectionLoop.start();
        }
    }

    /**
     * Stop camera detection
     */
    function stopCamera() {
        // Close any open modal
        if (ModalManager.isOpen()) {
            ModalManager.closeWakeupAlert();
        }

        // Stop camera and detection
        DetectionLoop.stop();
        CameraManager.stop();

        // Reset UI
        StatusUI.reset();
        AudioManager.cleanup();
    }

    /**
     * Test sound playback
     */
    function testSound() {
        AudioManager.toggleTestSound();
    }

    /**
     * Close wakeup modal and resume detection
     */
    function closeWakeupModal() {
        ModalManager.closeWakeupAlert();
        AudioManager.stopAudio();
        
        // Resume detection loop
        if (CameraManager.isRunning()) {
            DetectionLoop.start();
        }
    }

    /**
     * Open settings modal
     */
    function openSettingsModal() {
        ModalManager.openSettings();
    }

    /**
     * Close settings modal
     */
    function closeSettingsModal() {
        ModalManager.closeSettings();
    }

    /**
     * Handle sound file selection
     * @param {Event} event - File input change event
     */
    function setSoundFile(event) {
        AudioManager.onSoundFileSelected(event);
    }

    /**
     * Fade out the branded loading overlay after the page is ready.
     */
    function setupLoadingScreen() {
        const loadingScreen = document.getElementById("loadingScreen");

        if (!loadingScreen) {
            document.body.classList.remove("app-loading");
            document.body.classList.add("app-ready");
            return;
        }

        const revealApp = () => {
            const elapsed = Date.now() - loadingStartedAt;
            const remaining = Math.max(0, LOADING_MIN_DURATION_MS - elapsed);

            window.setTimeout(() => {
                loadingScreen.classList.add("is-hidden");
                document.body.classList.remove("app-loading");
                document.body.classList.add("app-ready");

                window.setTimeout(() => {
                    loadingScreen.hidden = true;
                }, LOADING_FADE_DURATION_MS);
            }, remaining);
        };

        if (document.readyState === "complete") {
            revealApp();
        } else {
            window.addEventListener("load", revealApp, { once: true });
        }
    }

    // Initialize when DOM is ready
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

    // Return public API
    return {
        init: init
    };
})();
