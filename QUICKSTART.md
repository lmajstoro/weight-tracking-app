# Quick Start Guide

## Fastest Way to Get Running

### 1. Install Dependencies (One Time)
```bash
npm install
```

### 2. Create Placeholder Assets (One Time)

The app needs image files. Create these simple placeholders:

**For Windows (PowerShell):**
```powershell
# Create a simple colored image using PowerShell (or use any image editor)
# You can also download placeholder images from https://placeholder.com/

# Create assets directory if it doesn't exist
New-Item -ItemType Directory -Force -Path assets

# Note: You'll need to create actual image files. Use any image editor or:
# - Download from https://placeholder.com/
# - Use Paint, GIMP, or any image editor
# - Create 1024x1024 colored squares for icon.png and adaptive-icon.png
# - Create 1284x2778 for splash.png
# - Create 48x48 for favicon.png
```

**For Mac/Linux:**
```bash
# Create assets directory
mkdir -p assets

# You'll need to create actual PNG files. Options:
# 1. Use any image editor (Preview, GIMP, etc.)
# 2. Download from https://placeholder.com/
# 3. Use online tools to generate placeholder images
```

**Quick Solution:** Use any image editor to create:
- `assets/icon.png` - 1024x1024 (any color/image)
- `assets/splash.png` - 1284x2778 (any color/image)  
- `assets/adaptive-icon.png` - 1024x1024 (any color/image)
- `assets/favicon.png` - 48x48 (any color/image)

### 3. Start the App

```bash
npm start
```

### 4. Choose How to Run

**Option A: Physical Device (Easiest)**
1. Install "Expo Go" app on your phone
2. Scan the QR code shown in terminal/browser
3. App loads on your device!

**Option B: Simulator/Emulator**
- **iOS (Mac only):** Press `i` in the terminal or run `npm run ios`
- **Android:** Press `a` in the terminal or run `npm run android`
- **Web:** Press `w` in the terminal or run `npm run web`

## That's It!

The app should now be running. On first launch, you'll see the onboarding screen.

## Common First-Time Issues

**"Cannot find module"**
→ Run `npm install` again

**"Assets not found"**
→ Create the placeholder images mentioned above

**"Port 19000 in use"**
→ Kill the process or use `npx expo start --port 19001`

**"Metro bundler error"**
→ Run `npx expo start --clear`

---

For detailed instructions, see `SETUP.md`


