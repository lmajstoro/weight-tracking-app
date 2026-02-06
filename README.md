# Weight Tracking App

A React Native mobile application for tracking daily water intake and calorie intake, built with Expo, TypeScript, and clean architecture principles.

## Features

- **Onboarding**: Set up your initial weight, target weight, and daily goals
- **Dashboard**: View daily water and calorie intake with visual progress indicators
- **Water Tracking**: Interactive donut chart with tap/long-press to add/remove water
- **Calorie Tracking**: Log food entries with optional macronutrient tracking
- **History**: View and edit historical data with date navigation
- **Progress Charts**: Visualize your progress over time (weekly/monthly)
- **Settings**: Manage goals, enable/disable metrics, and view legal information

## Architecture

The app follows clean architecture principles with clear separation of concerns:

- **Domain Layer**: Business logic, entities, use cases, and services
- **Data Layer**: Storage implementation, repositories, and data mappers
- **Presentation Layer**: UI components, screens, navigation, and state management

## Tech Stack

- **Framework**: Expo ~51.0.0
- **Language**: TypeScript 5.3.0
- **State Management**: Zustand 4.5.0
- **Storage**: react-native-mmkv 2.12.0
- **Navigation**: React Navigation 6.1.0
- **Charts**: react-native-chart-kit 6.12.0
- **Testing**: Jest + React Native Testing Library

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for Mac) or Android Emulator

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on iOS:
```bash
npm run ios
```

4. Run on Android:
```bash
npm run android
```

### Running Tests

```bash
npm test
```

## Project Structure

```
src/
├── domain/          # Business logic layer
│   ├── entities/    # Domain entities (UserProfile, DailyEntry, etc.)
│   ├── repositories/# Repository interfaces
│   ├── useCases/    # Business use cases
│   ├── services/    # Domain services
│   └── constants/   # Domain constants (Metrics)
├── data/            # Data layer
│   ├── repositories/# Repository implementations
│   └── storage/     # Storage service (MMKV)
├── presentation/     # Presentation layer
│   ├── screens/     # Screen components
│   ├── components/  # Reusable UI components
│   ├── navigation/  # Navigation setup
│   └── stores/      # Zustand stores
├── shared/          # Shared utilities
│   └── utils/       # Utility functions
└── __tests__/       # Unit tests
```

## Key Features Implementation

### Goal Versioning
Each daily entry stores a snapshot of goals valid at that date. When goals change, only future entries use the new goals. Historical entries remain unchanged.

### Metrics System
Predefined metrics (protein, fats, carbs, fiber) can be enabled/disabled in Settings. When enabled, users are prompted to enter these values when logging food.

### Local Storage
All data is stored locally using MMKV. No data is transmitted or stored externally. The storage design supports future data export functionality.

## Development Notes

- All dates are stored in ISO format (YYYY-MM-DD)
- Water intake is tracked in milliliters (ml)
- Calories are tracked in kilocalories (kcal)
- Weight is tracked in kilograms (kg)

## Assets

You'll need to add the following assets to the `assets/` directory:
- `icon.png` (1024x1024)
- `splash.png` (1284x2778)
- `adaptive-icon.png` (1024x1024)
- `favicon.png` (48x48)

These can be generated using Expo's asset generation tools or created manually.

## License

This project is private and proprietary.


