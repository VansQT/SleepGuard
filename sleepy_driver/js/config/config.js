/**
 * Application Configuration
 * Centralized configuration for the Sleepy Driver Detector
 */

const APP_CONFIG = {
    // Model configuration
    model: {
        url: "https://teachablemachine.withgoogle.com/models/k0AkrvO-u/"
    },

    // Webcam configuration
    webcam: {
        width: 300,
        height: 300,
        facing: true
    },

    // Detection settings
    detection: {
        sleepDelayMs: 2000
    },

    // Audio configuration
    audio: {
        defaultSound: "assets/default.mp3"
    },

    // API endpoints
    api: {
        // Relative path works both in local XAMPP subfolders and on Vercel root deployments.
        logger: "api/logger.php"
    }
};

// Freeze config to prevent accidental modifications
Object.freeze(APP_CONFIG);
