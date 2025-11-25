
# CityPulse

**Learn once, write anywhere**:  
Build mobile apps with React Native.

CityPulse is an innovative and user-friendly React Native application designed to help users discover and explore various events, activities, and places around them. The app brings together real-time event data, seamless user authentication, and a clean, responsive design, ensuring an immersive and engaging experience for users on both Android and iOS.

## Demo Video
https://youtu.be/L8kZl2MUCAw

## Screenshots

### English Version
<div align="center">
  <img src="./screen_shots/1_Login%20In.png" width="200" />
  <img src="./screen_shots/2_signup.png" width="200" />
  <img src="./screen_shots/3_search_events.png" width="200" />
  <img src="./screen_shots/4_Event_Details.png" width="200" />
  <img src="./screen_shots/5_Favourites.png" width="200" />
  <img src="./screen_shots/6_Profile.png" width="200" />
</div>

### Arabic Version
<div align="center">
  <img src="./screen_shots/arabic/1_signup.png" width="200" />
  <img src="./screen_shots/arabic/2_Login.png" width="200" />
  <img src="./screen_shots/arabic/3_profile.png" width="200" />
  <img src="./screen_shots/arabic/4_home.png" width="200" />
</div>


## Key Features

- **Event Discovery**: Discover a wide range of events happening near you, with detailed information.
- **User Authentication**: Secure login and registration using Firebase Authentication.
- **Language Preferences**: Choose your preferred language to personalize the experience.
- **Responsive Design**: Optimized for both iOS and Android devices, ensuring smooth user experience.
- **Firebase Integration**: Real-time data syncing with Firebase Firestore for seamless updates across the app.

## Tech Stack

**React Native**: v0.82.1  
A powerful JavaScript framework for building mobile apps for both iOS and Android.

**React Navigation**: v5.x  
A popular navigation library for handling transitions between screens.

**Firebase**: v9.x  
Firebase for real-time database syncing, user authentication, and cloud storage.

**Metro Bundler**: v0.64.0  
Handles the bundling process in React Native, optimized for the framework.

**ESLint**: v7.x  
JavaScript linting tool that ensures consistent coding styles and helps prevent bugs.

**Jest**: v26.x  
Testing framework used for unit and integration tests, ensuring app stability.

## Setup Instructions

To get started with CityPulse, follow these steps:

### Prerequisites

Ensure that the following tools are installed on your machine:

- **Node.js** (LTS version recommended) – [Download Node.js](https://nodejs.org/)
- **Yarn** or **npm** – JavaScript package manager
- **Android Studio** (for Android development) or **Xcode** (for iOS development)

### Clone the Repository

```bash
git clone https://github.com/your-username/CityPulse.git
cd CityPulse
```

### Install Dependencies

Install the required dependencies by running:

```bash
npm install
# or
yarn install
```

### Running on Android

To run the app on an Android device or emulator:

```bash
npx react-native run-android
```

### Running on iOS

For iOS, you can run the following command:

```bash
npx react-native run-ios
```

### Metro Bundler

Start the Metro bundler:

```bash
npx react-native start
```

### Running Tests

To run tests using Jest:

```bash
npm test
# or
yarn test
```

## Versioning

- **React Native**: v0.82.1
- **Node.js**: v14.x
- **React Navigation**: v5.x
- **Firebase**: v9.x
- **Jest**: v26.x

## Contributing

We welcome contributions! Here's how you can contribute:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/your-feature-name`).
3. Make your changes and commit them (`git commit -am 'Add new feature'`).
4. Push your branch (`git push origin feature/your-feature-name`).
5. Open a Pull Request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
