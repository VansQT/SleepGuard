# Sleepy Driver Detector - Debugging Guide

## Issues Fixed in This Session

### 1. **Modal Display Issue** ✅
**Problem:** Modals were using inline `display: block` style which overrode the CSS flexbox layout for `.modal.active { display: flex }`, breaking centering.

**Solution:** Updated `DOMUtils.setVisible()` to toggle the `.active` class instead of setting inline styles.

**Files Modified:**
- `js/utils/domUtils.js` - Changed `setVisible()` to use class toggling

### 2. **Missing Modal State Tracking** ✅
**Problem:** `DetectionLoop` calls `ModalManager.isOpen()` but method didn't exist initially.

**Solution:** Added `isOpen()` method to ModalManager that returns `isAnyModalOpen` status.

**Files Modified:**
- `js/modules/ui/modalManager.js` - Added `isOpen()` method and fixed `openSettings()` to set modal open state

### 3. **Camera Configuration Mismatch** ✅
**Problem:** `CameraManager` was trying to destructure `MODEL_URL` from `APP_CONFIG.model`, but config defines it as `url`.

**Solution:** Changed to use `APP_CONFIG.model.url` directly.

**Files Modified:**
- `js/modules/camera/cameraManager.js` - Fixed model URL reference

### 4. **Improved Error Logging** ✅
**Problem:** Vague error messages made debugging difficult.

**Solution:** Added comprehensive console logging and detailed error messages with troubleshooting steps.

**Files Modified:**
- `js/modules/camera/cameraManager.js` - Added debug logs and detailed error messages

### 5. **API Endpoint Path** ✅
**Problem:** Logger API endpoint used relative path which might not resolve correctly.

**Solution:** Changed to absolute path `/sleepy_driver/api/logger.php`.

**Files Modified:**
- `js/config/config.js` - Updated API logger path

### 6. **Modal State Management** ✅
**Problem:** Settings modal didn't set `isAnyModalOpen = true` when opened.

**Solution:** Added state management to `openSettings()` method.

**Files Modified:**
- `js/modules/ui/modalManager.js` - Added state tracking to modal open/close

## How to Test the Application

### 1. **Test Camera Access**
```
1. Open http://localhost/sleepy_driver/index.html
2. Click "Start Camera" button
3. Check browser permissions popup and allow camera access
4. Observe console logs for initialization steps
```

**Expected behavior:**
- Console should show: "Initializing camera..."
- Then: "Loading model from: https://teachablemachine.withgoogle.com/models/k0AkrvO-u/"
- Then: "Model loaded successfully"
- Then: "Setting up webcam..."
- Then: "Webcam ready"
- Then: "Camera initialized successfully"
- Canvas should appear on page showing live camera feed

**If it fails:**
- Check browser console (F12) for error messages
- Check that you've allowed camera permissions
- Verify internet connection (Teachable Machine model is loaded from CDN)
- Check browser privacy settings

### 2. **Test Sound File Upload**
```
1. Click the speaker icon button (settings)
2. Click "Select Your Alert Sound" file input
3. Choose an audio file (MP3, WAV, OGG)
4. Click "Test Sound" to verify upload worked
```

**Expected behavior:**
- File name should appear as "✓ Selected: filename.mp3"
- Test Sound button should play the audio

### 3. **Test Alert Modal**
```
1. Start camera
2. Cover your face or close eyes for 2 seconds
3. Wait for alert modal to appear
```

**Expected behavior:**
- Status should change to "Sleepy"
- After 2 seconds, modal appears with "WAKE UP!" message
- Alert sound plays
- Clicking "I'm Awake" closes modal and resumes detection

### 4. **Test Settings Modal Closure**
```
1. Click speaker icon to open settings
2. Click the × button in top-right of modal
3. Verify modal closes
```

**Expected behavior:**
- Modal should close smoothly
- Detection loop should resume if camera is running

## Browser Console Logs to Monitor

When camera initializes, you should see:
```
Initializing camera...
Loading model from: https://teachablemachine.withgoogle.com/models/k0AkrvO-u/
Model loaded successfully
Setting up webcam...
Webcam ready
Camera initialized successfully
```

When detection loop runs, you should see status updates in the UI but NOT console spam (detection is working efficiently).

## Common Issues and Solutions

### Issue: "Failed to access camera"

**Cause 1: Browser Permissions**
- Solution: Check browser permissions settings
- Go to Settings > Privacy > Camera
- Make sure localhost or your domain is allowed

**Cause 2: No Camera Connected**
- Solution: Verify camera is connected and working
- Test with another app (Zoom, Teams, etc.)

**Cause 3: Camera Already in Use**
- Solution: Close other apps using the camera
- Refresh the page

**Cause 4: HTTPS Required (Production)**
- Solution: Use HTTPS in production
- Localhost works with HTTP

### Issue: Modal Doesn't Center Properly

**Cause:** CSS class not being toggled correctly
- Solution: Open browser DevTools (F12)
- Inspect the modal element
- Check if `.active` class is present
- If not, there's an issue with `DOMUtils.setVisible()`

### Issue: Sound Doesn't Play

**Cause 1: File Not Selected**
- Solution: Upload a sound file first

**Cause 2: Audio Context Not Initialized**
- Solution: Click Test Sound button or interact with page first
- Some browsers require user interaction to play audio

**Cause 3: Invalid Audio Format**
- Solution: Use MP3, WAV, or OGG format

### Issue: Detection Loop Errors

**Cause 1: Webcam or Model Not Loaded**
- Solution: Check camera initialization completed successfully
- Verify model URL is accessible

**Cause 2: Undefined Prediction Values**
- Solution: Ensure model is properly trained and returns predictions
- Check Teachable Machine model URL is correct

## Performance Monitoring

### Detection Loop Performance
- The loop uses `requestAnimationFrame` for 60 FPS smoothness
- Each frame includes: webcam.update(), model.predict(), status update
- If detection is slow, browser might be struggling with the model

### Memory Management
- Canvas is removed from DOM when camera stops
- Audio objects are cleaned up
- Webcam resources are freed

## Configuration Values (in js/config/config.js)

```javascript
model: {
    url: "https://teachablemachine.withgoogle.com/models/k0AkrvO-u/"
},
webcam: {
    width: 300,
    height: 300,
    facing: true
},
detection: {
    sleepDelayMs: 2000  // 2 seconds before alert
},
audio: {
    defaultSound: "assets/default.mp3"
},
api: {
    logger: "/sleepy_driver/api/logger.php"
}
```

## Next Steps if Issues Persist

1. **Check Network Tab** (F12 > Network)
   - Verify Teachable Machine library loads
   - Verify model files load from CDN
   - Check logger API endpoint responds with 200

2. **Check Console for Warnings**
   - Look for mixed content warnings (HTTP vs HTTPS)
   - Look for CORS issues

3. **Verify File Structure**
   - All CSS files in `/css/` folder
   - All JS modules in `/js/modules/` with correct structure
   - All assets in `/assets/` folder
   - `api/logger.php` exists and is accessible

4. **Clear Browser Cache**
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
   - Clear IndexedDB if TensorFlow caches models

## Support Information

**Model URL Used:**
- https://teachablemachine.withgoogle.com/models/k0AkrvO-u/

**External Dependencies:**
- TensorFlow.js (https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@latest)
- Teachable Machine Image (https://cdn.jsdelivr.net/npm/@teachablemachine/image@0.8)

**Tested On:**
- Chrome/Chromium-based browsers
- Firefox
- Safari
- Edge

---
Last Updated: Current Session
Status: Debugging & Testing Phase
