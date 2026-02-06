# Fixed "Property step does not exist" Error

## Problem

The error occurred because `step` (a state variable) was being referenced inside `StyleSheet.create()`, which runs at module load time before the component renders. State variables don't exist at that time.

## Solution

Moved the dynamic `step` reference from the StyleSheet to inline styles, which are evaluated during render when `step` exists.

### Changed:
- Removed `flex: step > 1 ? 1 : 1` from StyleSheet
- Added it as inline style: `{ flex: step > 1 ? 1 : 1 }`
- Set default `flex: 1` in StyleSheet

## Why This Works

- StyleSheet.create() runs once when the module loads
- State variables like `step` only exist during component render
- Inline styles are evaluated during render when state is available

## Result

The error should be fixed. The app should now load without the "property step does not exist" error.


