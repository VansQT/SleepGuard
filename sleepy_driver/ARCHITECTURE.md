# Sleepy Driver Detector - Architecture Documentation

## Project Structure

```
sleepy_driver/
├── index.html              # Main HTML (clean & minimal)
├── db.php                  # Database configuration
├── css/                    # Modular CSS files
│   ├── variables.css       # Design tokens
│   ├── base.css            # Global styles
│   ├── layout.css          # Layout components
│   ├── buttons.css         # Button styles
│   ├── modals.css          # Modal styles
│   └── responsive.css      # Responsive design
│
├── html/                   # HTML components
│   ├── components/         # Reusable UI fragments
│   └── modals/             # Modal definitions
│
├── assets/                 # Images and media
│   ├── camera.svg
│   ├── detection_status.svg
│   ├── default.mp3
│   ├── note.svg
│   ├── speaker.svg
│   ├── start_camera.svg
│   ├── tips.svg
│   └── warning.svg
│
├── api/                    # Backend API endpoints
│   └── logger.php          # Status logging endpoint
│
├── api/                    # Backend API
│   └── logger.php          # Status logging endpoint
│
└── js/                     # Modular JavaScript
    ├── config/
    │   └── config.js       # Application configuration
    │
    ├── utils/
    │   └── domUtils.js     # DOM manipulation utilities
    │
    ├── modules/
    │   ├── audio/
    │   │   └── audioManager.js      # Audio/sound operations
    │   │
    │   ├── camera/
    │   │   ├── cameraManager.js     # Camera initialization & control
    │   │   └── detectionLoop.js     # Detection algorithm
    │   │
    │   ├── ui/
    │   │   ├── statusUI.js          # Status display management
    │   │   └── modalManager.js      # Modal windows control
    │   │
    │   └── alerts/
    │       └── alertManager.js      # Alert triggering & logging
    │
    └── main.js              # Application entry point
```

## Frontend Architecture

### CSS Modular Structure (6 Files)
Stylesheet divided into focused, maintainable files:

1. **variables.css** - Design tokens (colors, spacing, typography, shadows)
2. **base.css** - Global styles, animations (fadeIn, slideIn, pulse), form elements
3. **layout.css** - Container, header, sections, status display, info boxes
4. **buttons.css** - Button variations (primary, secondary, stop, danger, modal)
5. **modals.css** - Modal windows, transitions, file input styling
6. **responsive.css** - Mobile breakpoints (tablet, mobile, landscape, print)

**Benefits:**
- Single source of truth for colors and spacing (CSS variables)
- Easy to maintain and update styles
- Better browser caching
- Responsive design covers all devices

### HTML Component Structure
Reusable HTML components organized by type:

- **/components/** - `header.html`, `camera-section.html`, `settings-btn.html`
- **/modals/** - `alert-modal.html`, `settings-modal.html`

Components can be:
- Included via server-side templates
- Loaded dynamically with JavaScript
- Used as references for similar sections

## JavaScript Module Documentation

### 1. **Config Module** (`js/config/config.js`)
Centralized configuration for the entire application.
- Model URL for TensorFlow model
- Webcam settings (width, height, facing)
- Detection thresholds and delays
- API endpoints
- Default alert sound path

### 2. **Utility Modules** (`js/utils/`)

#### domUtils.js
Helper functions for DOM manipulation
- `getById()` - Get element by ID
- `setText()` - Set element text
- `addClass()` / `removeClass()` - Toggle classes
- `setVisible()` - Show/hide elements

### 3. **UI Modules** (`js/modules/ui/`)

#### statusUI.js
Manages the detection status display
- `updateStatus()` - Update status text and styling
- `reset()` - Reset to "Ready" state
- `getCurrentStatus()` - Get current status

#### modalManager.js
Controls modal windows
- `showWakeupAlert()` - Show drowsiness alert
- `closeWakeupAlert()` - Close alert modal
- `openSettings()` / `closeSettings()` - Settings modal control
- `isOpen()` - Check if modal is open

### 4. **Audio Module** (`js/modules/audio/audioManager.js`)
Handles all audio operations
- `init()` - Initialize audio listeners
- `toggleTestSound()` - Play/stop test audio
- `playAlertSound()` - Play drowsiness alert sound
- `setSoundFile()` - Load custom sound file
- `cleanup()` - Clean up audio resources

**Features:**
- Custom audio file upload
- Default fallback sound
- Audio error handling

### 5. **Camera Modules** (`js/modules/camera/`)

#### cameraManager.js
Manages camera lifecycle
- `init()` - Initialize camera and model
- `setupWebcam()` - Configure webcam
- `loadModel()` - Load TensorFlow model
- `stop()` - Stop camera and cleanup
- `isRunning()` - Check camera status

#### detectionLoop.js
Runs the main detection algorithm
- `start()` - Begin detection loop
- `stop()` - Stop detection loop
- `handleDrowsinessDetection()` - Detection logic
- `onDrowsinessDetected()` - Sleepiness handler
- `onAwakeDetected()` - Awake handler

**Detection Flow:**
1. Capture webcam frame
2. Run model prediction
3. Determine alertness level
4. Track sleep duration
5. Trigger alert after 2 seconds of drowsiness

### 6. **Alert Module** (`js/modules/alerts/alertManager.js`)
Manages alert triggering and logging
- `trigger()` - Trigger drowsiness alert
- `logToServer()` - Send status to backend

### 7. **Main Entry Point** (`js/main.js`)
Initializes all modules and exposes global functions
- `startCamera()` - Start detection
- `stopCamera()` - Stop detection
- `testSound()` - Test audio playback
- `closeWakeupModal()` - Close alert modal
- `openSettingsModal()` / `closeSettingsModal()` - Settings control

## Data Flow

### Initialization
```
HTML Load
  ↓
External Libraries (TensorFlow, Teachable Machine)
  ↓
App Modules (in order of dependency)
  ↓
main.js registers global event handlers
  ↓
App ready to use
```

### Detection Flow
```
User clicks "Start Camera"
  ↓
CameraManager.init()
  ├─ Load model
  ├─ Setup webcam
  └─ Insert canvas
  ↓
DetectionLoop.start()
  ├─ Update webcam frame
  ├─ Run prediction
  ├─ Update StatusUI
  ├─ Check drowsiness
  └─ Loop via requestAnimationFrame
  ↓
If drowsiness detected > 2 seconds:
  ├─ ModalManager.showWakeupAlert()
  ├─ AudioManager.playAlertSound()
  └─ AlertManager.logToServer()
```

### Cleanup Flow
```
User clicks "Stop Camera"
  ↓
Close any open modals
  ↓
DetectionLoop.stop()
  ├─ Cancel animation frame
  └─ Reset state
  ↓
CameraManager.stop()
  ├─ Stop webcam
  ├─ Remove canvas from DOM
  └─ Cleanup resources
  ↓
StatusUI.reset()
  ↓
AudioManager.cleanup()
```

## Backend API

### Endpoint: `/api/logger.php`
**Method:** POST

**Parameters:**
- `status` (string) - Status to log (e.g., "Sleepy", "Awake")

**Response:**
```json
{
  "success": true,
  "message": "Status logged successfully",
  "data": {
    "timestamp": "2026-04-19 12:34:56",
    "status": "Sleepy",
    "ip": "192.168.1.100"
  }
}
```

## Key Features

### 1. **Modular Architecture**
- Each feature has its own module
- No spaghetti code
- Easy to test and maintain

### 2. **Separation of Concerns**
- Config: All constants
- Modules: Feature-specific logic
- Utils: Shared helpers
- Main: Orchestration

### 3. **Error Handling**
- Try-catch in critical paths
- User-friendly error messages
- Server logging errors

### 4. **State Management**
- Encapsulated state in modules (IIFE pattern)
- No global state pollution
- Clean initialization/cleanup

### 5. **Code Reusability**
- DOMUtils for common DOM operations
- AudioManager for sound management
- ModalManager for window control

## Adding New Features

### Example: Add Eye Blink Detection
1. Create `js/modules/eyes/eyeDetector.js`
2. Import/use CameraManager.getWebcam()
3. Add logic to DetectionLoop.handleDrowsinessDetection()
4. Register in main.js

### Example: Add Notification Service
1. Create `js/modules/notifications/notificationService.js`
2. Use ModalManager for display
3. Call from AlertManager.trigger()

## Performance Considerations

- Detection loop runs at 60 FPS (requestAnimationFrame)
- Model prediction optimized by Teachable Machine
- Canvas rendering handled by browser
- Sound playback async to prevent blocking

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 14+
- Edge 79+

Requires:
- WebGL (for TensorFlow)
- MediaDevices API (for webcam)
- Web Audio API (for sound)

## Development Tips

1. **Debugging:** Check browser console for module initialization order
2. **Testing:** Each module is isolated - can be tested independently
3. **Extending:** Always use DOMUtils for DOM operations
4. **Performance:** Monitor detection loop frame rate

## Migration from Old Code

Old `script.js` has been replaced with modular structure:
- `init()` → `startCamera()`
- `stopCamera()` → `stopCamera()`
- `setSoundFile()` → `AudioManager.onSoundFileSelected()`
- All global functions are now properly encapsulated

The old script.js is no longer used and can be deleted.
