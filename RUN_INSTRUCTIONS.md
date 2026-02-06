# How to Run the Weight Tracking App

## 📋 Prerequisites Checklist

Before starting, make sure you have:

- ✅ **Node.js** installed (v18 or higher)
  - Check: `node --version`
  - Download: https://nodejs.org/

- ✅ **npm** (comes with Node.js)
  - Check: `npm --version`

- ✅ **Expo CLI** (optional, can use npx)
  - Install: `npm install -g expo-cli`
  - Or just use `npx expo` (no install needed)

- ✅ **For iOS** (Mac only):
  - Xcode from Mac App Store
  - iOS Simulator

- ✅ **For Android**:
  - Android Studio
  - Android Emulator set up

- ✅ **For Physical Device** (easiest):
  - Expo Go app installed on your phone
  - Phone and computer on same WiFi network

---

## 🚀 Quick Start (3 Steps)

### Step 1: Install Dependencies

Open terminal/command prompt in the project folder and run:

```bash
npm install
```

**Wait for this to complete** - it may take 2-5 minutes.

**If you see errors:**
- Make sure you're in the correct directory (`cd weight-tracking-app`)
- Try: `npm install --legacy-peer-deps`
- Delete `node_modules` folder and `package-lock.json`, then run `npm install` again

### Step 2: Create Placeholder Assets

The app needs image files. Create these 4 files in the `assets/` folder:

1. **`assets/icon.png`** - 1024x1024 pixels (any image/color)
2. **`assets/splash.png`** - 1284x2778 pixels (any image/color)
3. **`assets/adaptive-icon.png`** - 1024x1024 pixels (any image/color)
4. **`assets/favicon.png`** - 48x48 pixels (any image/color)

**Easy way to create them:**
- Use any image editor (Paint, Preview, GIMP, Photoshop)
- Create simple colored squares/images
- Or download placeholder images from https://placeholder.com/
- Save them with the exact names above in the `assets/` folder

**Note:** These are just placeholders for development. You can replace them with proper designs later.

### Step 3: Start the App

```bash
npm start
```

This will:
- Start the Expo development server
- Open a browser window with Expo DevTools
- Show a QR code in the terminal

---

## 📱 Running on Your Device

### Option A: Physical Device (Recommended for First Time)

1. **Install Expo Go** on your phone:
   - **iPhone**: App Store → Search "Expo Go" → Install
   - **Android**: Google Play → Search "Expo Go" → Install

2. **Make sure your phone and computer are on the same WiFi network**

3. **Scan the QR code:**
   - **iPhone**: Open Camera app → Point at QR code → Tap the notification
   - **Android**: Open Expo Go app → Tap "Scan QR code" → Scan the code

4. **Wait for the app to load** (first time may take 30-60 seconds)

5. **Done!** The app should now be running on your phone.

### Option B: iOS Simulator (Mac Only)

After running `npm start`, press:
- **`i`** key in the terminal, OR
- Run: `npm run ios`

The iOS Simulator will open automatically and the app will load.

**First time:** Xcode may ask for permissions. Allow them.

### Option C: Android Emulator

1. **First, start your Android emulator:**
   - Open Android Studio
   - Go to Tools → Device Manager
   - Click the ▶️ play button next to an emulator
   - Wait for it to boot (may take 1-2 minutes)

2. **Then, in your terminal:**
   - Press **`a`** key, OR
   - Run: `npm run android`

The app will load on the emulator.

### Option D: Web Browser

After running `npm start`, press:
- **`w`** key in the terminal, OR
- Run: `npm run web`

**Note:** Some features (like native storage) may not work perfectly on web.

---

## 🎯 What to Expect

### First Launch

1. You'll see the **Onboarding screen** with 4 steps:
   - Current weight
   - Target weight
   - Daily calorie goal
   - Daily water goal

2. Complete the onboarding to access the app

3. After onboarding, you'll see the **Dashboard** with:
   - Water intake donut chart
   - Calorie tracking section
   - Daily notes section

### Testing the App

Try these features:
- ✅ Tap the **+200 ml** button to add water
- ✅ Long press **-200 ml** to remove water
- ✅ Tap **"+ Add Food Entry"** to log calories
- ✅ Swipe between tabs: Dashboard, History, Progress, Settings
- ✅ Go to History tab and navigate between dates
- ✅ Check Progress tab for charts
- ✅ Go to Settings to enable metrics

---

## 🔧 Troubleshooting

### "Cannot find module" or "Module not found"

**Fix:**
```bash
# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

### "Assets not found" or image errors

**Fix:** Make sure you created the 4 image files in the `assets/` folder (see Step 2 above)

### Port 19000 already in use

**Fix:**
```bash
# Windows
netstat -ano | findstr :19000
taskkill /PID <PID_NUMBER> /F

# Mac/Linux
lsof -ti:19000 | xargs kill -9

# Or use different port
npx expo start --port 19001
```

### Metro bundler cache issues

**Fix:**
```bash
npx expo start --clear
```

### App won't load on device

**Fix:**
- Make sure phone and computer are on same WiFi
- Try restarting the development server
- Check firewall isn't blocking port 19000
- Try using tunnel mode: `npx expo start --tunnel`

### MMKV native module errors

**Fix:**
```bash
# Clear and rebuild
npx expo start --clear
# If still issues:
npx expo prebuild --clean
npm start
```

### TypeScript errors

**Fix:**
- Make sure TypeScript is installed: `npm install typescript --save-dev`
- Check that `tsconfig.json` exists
- Restart your IDE/editor

---

## 📝 Development Tips

### Hot Reloading
- Changes to code automatically reload the app
- No need to restart the server

### Developer Menu
- **iOS Simulator**: Press `Cmd + D`
- **Android Emulator**: Press `Cmd + M` (Mac) or `Ctrl + M` (Windows/Linux)
- **Physical Device**: Shake your phone

### Useful Commands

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

---

## ✅ Success Checklist

You know it's working when:

- [ ] `npm install` completes without errors
- [ ] `npm start` shows QR code and DevTools
- [ ] App loads on device/emulator
- [ ] Onboarding screen appears
- [ ] Can complete onboarding
- [ ] Dashboard shows water chart
- [ ] Can add water intake
- [ ] Can add calorie entries
- [ ] Can navigate between tabs

---

## 🆘 Still Having Issues?

1. **Check the detailed guide**: See `SETUP.md` for comprehensive instructions
2. **Check Expo docs**: https://docs.expo.dev/
3. **Common solutions**:
   - Restart your computer
   - Update Node.js to latest version
   - Clear all caches and reinstall
   - Check that all prerequisites are installed

---

## 🎉 You're Ready!

Once the app is running, you can:
- Start tracking your water and calories
- Explore all the features
- Make code changes and see them update instantly
- Build your own features on top of this foundation

**Happy coding!** 🚀


