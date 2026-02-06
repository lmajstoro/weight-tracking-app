# Detailed Setup and Running Instructions

## Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

1. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version` (should show v18+)
   - Verify npm: `npm --version`

2. **Expo CLI** (globally)
   ```bash
   npm install -g expo-cli
   ```
   Or use npx (no global install needed):
   ```bash
   npx expo-cli --version
   ```

3. **For iOS Development (Mac only)**:
   - Xcode (from Mac App Store)
   - Xcode Command Line Tools: `xcode-select --install`
   - iOS Simulator (comes with Xcode)

4. **For Android Development**:
   - Android Studio: https://developer.android.com/studio
   - Android SDK (installed via Android Studio)
   - Android Emulator (set up via Android Studio)
   - Set ANDROID_HOME environment variable

5. **Expo Go App** (for physical devices - optional but recommended):
   - iOS: Download from App Store
   - Android: Download from Google Play Store

## Step-by-Step Setup

### Step 1: Navigate to Project Directory

```bash
cd weight-tracking-app
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages. It may take a few minutes.

**If you encounter errors:**
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again
- On Windows, you might need to run as Administrator
- If MMKV installation fails, ensure you have build tools installed

### Step 3: Create Required Assets

The app needs some image assets. You have two options:

#### Option A: Create Placeholder Assets (Quick Start)

Create these files in the `assets/` directory:

1. **assets/icon.png** (1024x1024 pixels)
   - Can be a simple colored square for now
   - Use any image editor or online tool

2. **assets/splash.png** (1284x2778 pixels recommended)
   - Splash screen image
   - Can be a simple white/colored image

3. **assets/adaptive-icon.png** (1024x1024 pixels)
   - Android adaptive icon
   - Can be same as icon.png

4. **assets/favicon.png** (48x48 pixels)
   - Web favicon
   - Small square image

**Quick placeholder creation:**
- Use any image editor
- Create simple colored squares/images
- Or download placeholder images from: https://placeholder.com/

#### Option B: Use Expo Asset Generation (Recommended)

```bash
npx expo install expo-asset
```

Then generate assets using Expo's tools or create them manually.

### Step 4: Start the Development Server

```bash
npm start
```

This will:
- Start the Expo development server
- Open a browser window with the Expo DevTools
- Display a QR code in the terminal

## Running on Different Platforms

### Option 1: Run on Physical Device (Easiest)

1. **Install Expo Go** on your phone:
   - iOS: App Store → Search "Expo Go"
   - Android: Google Play → Search "Expo Go"

2. **Connect to the same WiFi network** as your computer

3. **Scan the QR code**:
   - iOS: Open Camera app → Scan QR code → Tap notification
   - Android: Open Expo Go app → Tap "Scan QR code"

4. The app will load on your device

### Option 2: Run on iOS Simulator (Mac only)

```bash
npm run ios
```

Or:
```bash
npx expo start --ios
```

**First time setup:**
- Xcode will open automatically
- Wait for simulator to boot (may take a minute)
- App will launch automatically

**If simulator doesn't open:**
```bash
# List available simulators
xcrun simctl list devices

# Open simulator manually
open -a Simulator
```

### Option 3: Run on Android Emulator

**First, start your Android emulator:**
1. Open Android Studio
2. Go to Tools → Device Manager
3. Click the play button next to an emulator
4. Wait for it to boot

**Then run:**
```bash
npm run android
```

Or:
```bash
npx expo start --android
```

**If emulator isn't detected:**
```bash
# Check if emulator is running
adb devices

# If no devices, ensure emulator is started in Android Studio
```

### Option 4: Run on Web Browser

```bash
npm run web
```

Or:
```bash
npx expo start --web
```

**Note:** Some native features (like MMKV storage) may not work perfectly on web.

## Development Workflow

### Hot Reloading

- The app automatically reloads when you save files
- Shake your device (or press `Cmd+D` on iOS simulator, `Cmd+M` on Android) to open developer menu

### Developer Menu Options

When the app is running, you can:
- **Reload**: Refresh the app
- **Debug**: Open React Native debugger
- **Show Element Inspector**: Inspect UI elements
- **Performance Monitor**: View performance metrics

### Common Commands

```bash
# Start development server
npm start

# Clear cache and restart
npx expo start --clear

# Run on specific platform
npm run ios          # iOS simulator
npm run android      # Android emulator
npm run web          # Web browser

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## Troubleshooting

### Issue: "Cannot find module" errors

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Metro bundler cache issues

**Solution:**
```bash
npx expo start --clear
```

Or:
```bash
# Clear watchman (if installed)
watchman watch-del-all

# Clear Metro cache
rm -rf $TMPDIR/metro-*
rm -rf $TMPDIR/haste-*
```

### Issue: MMKV native module not found

**Solution:**
```bash
# Rebuild native modules
npx expo prebuild --clean

# Then restart
npm start
```

### Issue: Port 19000 already in use

**Solution:**
```bash
# Kill process on port 19000
# On Mac/Linux:
lsof -ti:19000 | xargs kill -9

# On Windows:
netstat -ano | findstr :19000
taskkill /PID <PID> /F

# Or use a different port
npx expo start --port 19001
```

### Issue: Android emulator not detected

**Solution:**
1. Ensure emulator is running in Android Studio
2. Check ADB connection:
   ```bash
   adb devices
   ```
3. Restart ADB if needed:
   ```bash
   adb kill-server
   adb start-server
   ```

### Issue: iOS build fails

**Solution:**
```bash
# Clean build folder
cd ios
rm -rf build
pod install
cd ..

# Then try again
npm run ios
```

### Issue: TypeScript errors

**Solution:**
```bash
# Check TypeScript version
npx tsc --version

# Verify tsconfig.json is correct
# The project uses TypeScript 5.3.0
```

## Project Structure Overview

```
weight-tracking-app/
├── src/                    # Source code
│   ├── domain/            # Business logic
│   ├── data/              # Data layer
│   ├── presentation/      # UI components
│   └── shared/            # Utilities
├── assets/                 # Images and assets
├── App.tsx                # Root component
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── app.json               # Expo config
└── babel.config.js        # Babel config
```

## First Run Checklist

- [ ] Node.js installed (v18+)
- [ ] Dependencies installed (`npm install`)
- [ ] Assets created (icon.png, splash.png, etc.)
- [ ] Development server started (`npm start`)
- [ ] Device/emulator connected
- [ ] App loads successfully
- [ ] Onboarding flow works
- [ ] Can add water intake
- [ ] Can add calorie entries

## Next Steps After Running

1. **Complete Onboarding**: The app will show onboarding on first launch
2. **Test Features**:
   - Add water intake (tap +200ml button)
   - Add calorie entries
   - View history
   - Check progress charts
   - Update settings

3. **Development**:
   - Make changes to code
   - See hot reload in action
   - Test on different devices

## Getting Help

If you encounter issues:

1. **Check Expo documentation**: https://docs.expo.dev/
2. **Check React Native docs**: https://reactnative.dev/docs/getting-started
3. **Expo forums**: https://forums.expo.dev/
4. **Common issues**: Check the troubleshooting section above

## Production Build (Future)

When ready to build for production:

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android

# Requires Expo Application Services (EAS) account
```

---

**You're all set!** Start with `npm install` and then `npm start`. Good luck! 🚀


