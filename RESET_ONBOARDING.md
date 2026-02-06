# How to Reset Onboarding

## Method 1: Using Settings (Recommended)

1. Open the app
2. Go to the **Settings** tab (bottom navigation)
3. Scroll down to the **Developer** section
4. Tap **"Reset Onboarding"**
5. Confirm the reset
6. **Restart the app** (close and reopen it)
7. The onboarding screen will appear again

## Method 2: Clear App Data (Complete Reset)

If you want to completely reset all data:

### Android:
1. Go to Settings → Apps → Weight Tracking
2. Tap "Storage" → "Clear Data"
3. Reopen the app

### iOS:
1. Delete the app from your device
2. Reinstall it from Expo Go
3. Reopen the app

## Method 3: Programmatic Reset (For Development)

If you're developing and want to reset programmatically, you can also clear the storage flag directly in code or use the Settings option above.

## What Gets Reset

- Onboarding completion flag
- You'll see the onboarding screen again on next app launch

## What Doesn't Get Reset

- Your user profile data (weight, goals, etc.)
- Your daily entries
- Your settings

To completely reset everything, use Method 2 (Clear App Data).


