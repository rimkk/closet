# Closet - Personal Wardrobe Organizer

A React Native mobile app for organizing your closet, creating outfits, and tracking what you own.

## Features

- **User Authentication**: Email/password sign-up and login with Firebase Auth
- **Categories**: Create custom categories for your clothing
- **Clothing Items**: Upload and manage items with photos, sizes, brands, etc.
- **Outfits**: Combine items into outfits and tag them for occasions
- **Cross-Platform**: Works on iOS, Android, and Web

## Tech Stack

- **Frontend**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **Authentication**: Firebase Auth
- **State Management**: React Context
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Firebase project

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/rimkk/closet.git
   cd closet
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up Firebase:
   - Create a project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Email/Password authentication
   - Copy your web app config

4. Create environment file:
   ```bash
   cp .env.example .env
   ```
   Fill in your Firebase credentials.

5. Start the development server:
   ```bash
   npm start
   ```

### Running the App

- **iOS**: `npm run ios` (requires macOS with Xcode)
- **Android**: `npm run android` (requires Android Studio/emulator)
- **Web**: `npm run web`

## Project Structure

```
closet/
├── app/                    # Expo Router screens
│   ├── (auth)/            # Authentication screens
│   │   ├── login.tsx
│   │   └── signup.tsx
│   ├── (tabs)/            # Main app tabs
│   │   ├── index.tsx      # Home
│   │   ├── closet.tsx     # Closet view
│   │   ├── outfits.tsx    # Outfits view
│   │   └── profile.tsx    # Profile/settings
│   ├── _layout.tsx        # Root layout
│   └── index.tsx          # Entry redirect
├── src/
│   ├── components/        # Reusable components
│   │   └── ui/           # UI components
│   ├── config/           # Configuration
│   │   └── firebase.ts   # Firebase setup
│   ├── contexts/         # React contexts
│   │   └── AuthContext.tsx
│   └── types/            # TypeScript types
├── assets/               # Images, fonts
└── app.json             # Expo config
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `EXPO_PUBLIC_FIREBASE_API_KEY` | Firebase API key |
| `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `EXPO_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID |
| `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `EXPO_PUBLIC_FIREBASE_APP_ID` | Firebase app ID |

## Development Roadmap

- [x] User authentication (email/password)
- [ ] Custom categories
- [ ] Clothing item management with photos
- [ ] Outfit creation
- [ ] Occasion tagging
- [ ] Search and filter
- [ ] Data sync with cloud

## License

MIT
