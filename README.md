# Iraqi Oil Institutes Guide 🇮🇶

A React Native mobile application built with Expo to help students of Iraqi oil institutes access educational resources, institute information, and study materials in one place.

## Features

- **Institutes Directory:** Browse information about Iraqi oil institutes.
- **Digital Library:** Access educational resources and study materials.
- **Practice Exams:** Test your knowledge with interactive questions.
- **Oil Glossary:** Explore petroleum-related terminology and definitions.
- **Firebase Integration:** Retrieve and manage application data using Firebase Realtime Database.
- **Arabic RTL Support:** User interface designed for Arabic-speaking students.

## Technologies Used

- React Native
- Expo
- JavaScript
- Firebase Realtime Database

## Getting Started

### Prerequisites

- Node.js
- npm
- Expo Go (for physical device testing)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/zaid-altai/oil-institutes-guide.git
   ```

2. Navigate to the project directory:

   ```bash
   cd oil-institutes-guide
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npx expo start
   ```

5. Scan the QR code using Expo Go, or press `a` to launch the Android emulator.


## Firebase Configuration

The application uses Firebase Realtime Database to retrieve and manage its data.

To enable Firebase:

1. Configure your Firebase credentials in `src/firebase.js`.
2. Set `ENABLED` to `true`.
3. Configure the Firebase Realtime Database URL and connection settings as required.

## Author

**Zaid Hazim Altai**

- GitHub: [@zaid-altai](https://github.com/zaid-altai)

---

Developed to support students of Iraqi oil institutes by making educational resources more accessible.