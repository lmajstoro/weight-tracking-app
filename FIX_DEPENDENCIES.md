# Fixing Dependency Installation Issues

## Problem

When running `npm install`, you may encounter dependency conflicts, especially with React versions.

## Solution

I've updated `package.json` to explicitly pin `react-test-renderer` to version 18.2.0, which matches React 18.2.0.

## Steps to Fix

### Option 1: Clean Install (Recommended)

```powershell
# Delete node_modules and lock file
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json

# Install with the fixed dependencies
npm install
```

### Option 2: Use Legacy Peer Deps (If Option 1 doesn't work)

```powershell
npm install --legacy-peer-deps
```

### Option 3: Force Install (Last Resort)

```powershell
npm install --force
```

## What Was Fixed

- Added explicit `react-test-renderer@18.2.0` to match React 18.2.0
- This ensures all React-related dependencies use compatible versions

## Verify Installation

After installation, verify everything is installed:

```powershell
npm list react react-native react-test-renderer
```

You should see:
- react@18.2.0
- react-native@0.74.0
- react-test-renderer@18.2.0

## Next Steps

Once installation succeeds:

1. Create placeholder assets (see RUN_INSTRUCTIONS.md)
2. Run `npm start`
3. Scan QR code with Expo Go app

## Still Having Issues?

If you still encounter errors:

1. **Check Node.js version**: Should be v18 or higher
   ```powershell
   node --version
   ```

2. **Clear npm cache**:
   ```powershell
   npm cache clean --force
   ```

3. **Update npm**:
   ```powershell
   npm install -g npm@latest
   ```

4. **Try yarn instead** (if npm continues to fail):
   ```powershell
   npm install -g yarn
   yarn install
   ```


