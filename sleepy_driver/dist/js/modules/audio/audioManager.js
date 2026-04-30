/**
 * Audio Manager Module
 * Handles all audio/sound operations
 */

const AudioManager = (() => {
    let currentAudio = null;
    let customSoundFile = null;

    return {
        /**
         * Initialize audio file input listener
         */
        init() {
            const soundFileInput = DOMUtils.getById("soundFile");
            if (soundFileInput) {
                soundFileInput.addEventListener("change", (event) => this.onSoundFileSelected(event));
            }
        },

        /**
         * Handle sound file selection
         * @param {Event} event - File input change event
         */
        onSoundFileSelected(event) {
            const file = event.target.files[0];
            if (file) {
                customSoundFile = URL.createObjectURL(file);
                DOMUtils.setText("selectedFileName", `✓ Selected: ${file.name}`);
            }
        },

        /**
         * Get sound file to play (custom or default)
         * @returns {string} Sound file path
         */
        getSoundFile() {
            return customSoundFile || APP_CONFIG.audio.defaultSound;
        },

        /**
         * Toggle play/stop test sound
         */
        toggleTestSound() {
            const soundToPlay = this.getSoundFile();
            
            if (currentAudio && !currentAudio.paused) {
                this.stopAudio();
            } else {
                this.playAudio(soundToPlay);
            }
        },

        /**
         * Play alert sound (used by alert system)
         */
        playAlertSound() {
            const soundToPlay = this.getSoundFile();
            this.playAudio(soundToPlay);
        },

        /**
         * Internal play function
         * @param {string} soundFile - Sound file path
         */
        playAudio(soundFile) {
            try {
                currentAudio = new Audio(soundFile);
                currentAudio.play().catch(err => {
                    console.error("Error playing sound:", err);
                });
            } catch (error) {
                console.error("Failed to create audio element:", error);
            }
        },

        /**
         * Stop current audio
         */
        stopAudio() {
            if (currentAudio) {
                currentAudio.pause();
                currentAudio.currentTime = 0;
            }
        },

        /**
         * Clean up audio resources
         */
        cleanup() {
            this.stopAudio();
            currentAudio = null;
        }
    };
})();
