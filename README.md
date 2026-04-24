# Techerudite Task 

## Tech Stack

- **Core**: [React Native]
- **Language**: [TypeScript]
- **State Management**: [Redux Toolkit]
- **Navigation**: [React Navigation v6]
- **UI Framework**: [React Native Paper]
- **HTTP Client**: [Axios]

## Project Structure

```text
src/
├── components/     # Reusable UI components (e.g., EventCard.tsx)
├── screens/        # App screens (Login, Events, Favorites, Search, Profile)
├── store/          # Redux store, slices (favoritesSlice), and custom hooks
└── App.tsx         # Root component with Navigation configuration

Fallback handling has been implemented to avoid app crashes when images fail to load.
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (>= 22.11.0)
- [React Native Environment Setup](https://reactnative.dev/docs/environment-setup)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/richa-thakkar/techerudite-task
   cd techerudite
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Install iOS Dependencies (macOS only)**
   ```bash
   cd ios && pod install && cd ..
   ```

### Running the Application

1. **Start Metro Bundler**
   ```bash
   npm start
   ```

2. **Launch on Android**
   ```bash
   npm run android
   ```

3. **Launch on iOS**
   ```bash
   npm run ios
   ```

## Development Scripts

- `npm run lint`: Run ESLint to check for code quality.
- `npm test`: Run Jest unit tests.
- `npm run android`: Build and run the Android application.
- `npm run ios`: Build and run the iOS application.

---

