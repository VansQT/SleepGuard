/**
 * Camera Manager Module
 * Handles camera initialization and cleanup
 */

const CameraManager = (() => {
    let webcam = null;
    let model = null;

    return {
        /**
         * Initialize camera and load model
         * @returns {Promise<boolean>} Success status
         */
        async init() {
            try {
                console.log("Initializing camera...");
                
                // Load the model
                console.log("Loading model from:", APP_CONFIG.model.url);
                model = await this.loadModel();
                console.log("Model loaded successfully");
                
                // Setup webcam
                console.log("Setting up webcam...");
                webcam = await this.setupWebcam();
                console.log("Webcam ready");
                
                // Insert canvas into DOM
                this.insertCanvasToDOM();
                console.log("Camera initialized successfully");
                
                return true;
            } catch (error) {
                console.error("Failed to initialize camera:", error);
                console.error("Error stack:", error.stack);
                alert("Failed to access camera.\n\nDetails: " + error.message + "\n\nPlease:\n1. Check browser permissions\n2. Allow camera access\n3. Try refreshing the page");
                return false;
            }
        },

        /**
         * Load TensorFlow model
         * @returns {Promise} Loaded model
         */
        async loadModel() {
            const modelUrl = APP_CONFIG.model.url;
            return await tmImage.load(modelUrl + "model.json", modelUrl + "metadata.json");
        },

        /**
         * Setup webcam
         * @returns {Promise} Configured webcam
         */
        async setupWebcam() {
            const { width, height } = APP_CONFIG.webcam;
            const cam = new tmImage.Webcam(width, height, true);
            await cam.setup();
            await cam.play();
            return cam;
        },

        /**
         * Insert canvas into DOM
         */
        insertCanvasToDOM() {
            if (!webcam || !webcam.canvas) return;
            
            const statusDisplay = DOMUtils.query('.status-display');
            if (statusDisplay && statusDisplay.parentNode) {
                statusDisplay.parentNode.insertBefore(webcam.canvas, statusDisplay);
            }
        },

        /**
         * Get webcam instance
         * @returns {Object} Webcam object
         */
        getWebcam() {
            return webcam;
        },

        /**
         * Get model instance
         * @returns {Object} Model object
         */
        getModel() {
            return model;
        },

        /**
         * Stop camera and cleanup
         */
        stop() {
            if (webcam) {
                webcam.stop();
                if (webcam.canvas?.parentNode) {
                    webcam.canvas.parentNode.removeChild(webcam.canvas);
                }
                webcam = null;
            }
            model = null;
        },

        /**
         * Check if camera is running
         * @returns {boolean} Running status
         */
        isRunning() {
            return webcam !== null;
        }
    };
})();
