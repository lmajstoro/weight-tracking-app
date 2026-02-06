# Fixing Babel and Asset Issues

## Two Issues Found

1. **Missing `babel-preset-expo`** - Required for Expo projects
2. **Missing asset files** - App needs icon.png, splash.png, etc.

## Solutions

### 1. Install Missing Babel Preset

```powershell
npm install --save-dev babel-preset-expo
```

Or it's already added to package.json, so just run:
```powershell
npm install
```

### 2. Create Placeholder Assets

You need to create these files in the `assets/` folder:

- `icon.png` (1024x1024)
- `splash.png` (1284x2778)  
- `adaptive-icon.png` (1024x1024)
- `favicon.png` (48x48)

**Quick Solution:** Use any image editor or download placeholder images.

**Temporary Workaround:** You can comment out the asset references in `app.json` temporarily, but it's better to create the files.

## After Fixing

```powershell
npm install
npx expo start --clear
```


