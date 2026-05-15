# FarmLink Mobile App - Flutter

## Overview

Flutter mobile application for the FarmLink marketplace platform, supporting both Android and iOS platforms.

## Features

- **User Authentication** - Login/Register with Phone/Email
- **Product Browsing** - Search and filter products
- **Seller Profiles** - View detailed seller information
- **Shopping Cart** - Add/remove products
- **Order Management** - Track orders in real-time
- **Delivery Tracking** - GPS-based live delivery tracking
- **Payment Integration** - Multiple payment methods
- **Notifications** - Push notifications for orders
- **Reviews & Ratings** - Rate sellers and products
- **Dispute Management** - Report and track disputes

## Technology Stack

- **Framework**: Flutter 3.x
- **State Management**: Riverpod/Provider
- **HTTP Client**: Dio
- **Local Storage**: Hive/SharedPreferences
- **Maps**: Google Maps Flutter
- **Notifications**: Firebase Cloud Messaging
- **Payment**: Selcom/Flutterwave SDKs

## Project Structure

```
lib/
├── main.dart              # Entry point
├── models/                # Data models
├── screens/               # UI screens
├── services/              # API services
├── providers/             # State management
├── widgets/               # Reusable widgets
├── utils/                 # Utilities
└── config/                # Configuration
```

## Key Screens

1. **Authentication**
   - Login Screen
   - Register Screen
   - OTP Verification

2. **Home**
   - Product Feed
   - Search & Filter
   - Featured Sellers
   - Live Pricing

3. **Seller**
   - Seller Storefront
   - Product List
   - Seller Reviews

4. **Orders**
   - Order History
   - Order Details
   - Delivery Tracking

5. **Account**
   - Profile Management
   - Saved Sellers
   - Notifications
   - Settings

## Setup Instructions

```bash
# Install Flutter (if not already installed)
# https://flutter.dev/docs/get-started/install

# Get dependencies
flutter pub get

# Run on emulator/device
flutter run

# Build APK (Android)
flutter build apk

# Build IPA (iOS)
flutter build ios
```

## Configuration

Create `lib/config/constants.dart`:

```dart
class AppConstants {
  static const String apiBaseUrl = 'http://localhost:3000/api';
  static const String appName = 'FarmLink';
  // Add more constants
}
```

## Testing

```bash
# Run unit tests
flutter test

# Run integration tests
flutter drive --target=test_driver/app.dart
```

## Deployment

### Android
```bash
flutter build appbundle
# Upload to Google Play Console
```

### iOS
```bash
flutter build ios --release
# Upload to App Store
```

## Performance Optimization

- Image caching
- Lazy loading
- Pagination
- Offline mode support
- Code obfuscation

## Dependencies

- `riverpod: ^2.x` - State management
- `dio: ^5.x` - HTTP client
- `google_maps_flutter: ^2.x` - Maps
- `firebase_messaging: ^14.x` - Push notifications
- `hive: ^2.x` - Local storage

## Contributing

Follow Flutter best practices and code style guidelines.

## License

Proprietary - FarmLink Team
