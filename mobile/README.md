# Rozgaar Setu Mobile Application (Android / iOS)

A practical, production-ready React Native & Expo mobile application for local employment and human assistance in **Belgaum (Belagavi), Khanapur, Chikodi, Nandgad, Londa, Nagargali, and Dandeli**.

---

## 1. Key Capabilities & Architecture

- **Shared Database & Backend**: Directly utilizes the existing Express + MongoDB Atlas backend without duplicate databases or APIs.
- **7 Regional Locations**: Predefined selection of `Belgaum (Belagavi)`, `Khanapur`, `Chikodi`, `Nandgad`, `Londa`, `Nagargali`, and `Dandeli`.
- **Worker Features**: Registration, authentication, view & edit profile, trade skill discovery, apply for jobs with 1 tap, track live status.
- **Employer Features**: Post jobs with offered wages and location, review applicants, call applicants, accept or reject candidates.
- **Offline Assistance System (Core Feature)**:
  - Phone Helplines: **9113045744** and **9008490558** stored locally in app.
  - Native Phone Calling via device dialer.
  - Native SMS with structured requirement templates.
  - Regional coordinator directory for each of the 7 locations.
  - Auto-detection of offline/loss of network with zero crashes.
- **Vernacular Support**: English, Hindi (हिन्दी), Kannada (ಕನ್ನಡ), and Marathi (मराठी).

---

## 2. Installation & Quick Start

### Step 1: Install Dependencies
Open a terminal in the `mobile` directory:
```bash
cd "c:\Users\Sakshi P\Desktop\Rozgaar-Setu\mobile"
npm install
```

### Step 2: Configure Backend Connection
By default:
- Android Emulator connects via `http://10.0.2.2:5000/api`
- iOS Simulator connects via `http://localhost:5000/api`
- Physical Android phone connects via your computer's local Wi-Fi IP address (e.g., `http://192.168.1.X:5000/api`). You can set this in `src/api/client.js` or via the app settings.

Ensure the backend server is running:
```bash
cd "c:\Users\Sakshi P\Desktop\Rozgaar-Setu\backend"
node server.js
```

### Step 3: Run the Application
```bash
cd "c:\Users\Sakshi P\Desktop\Rozgaar-Setu\mobile"
npx expo start
```
- Press `a` to open in an Android Emulator.
- Scan the displayed QR code with the **Expo Go** app on your physical Android phone.

---

## 3. How to Test Offline Functionality

1. Launch the app on your phone or emulator.
2. Turn off Wi-Fi and Cellular Data (or enable **Airplane Mode**).
3. The red **NO INTERNET CONNECTION** banner appears immediately at the top.
4. Tap **CALL** or **HELP** to open the Offline Assistance screen.
5. Tap **CALL NOW** on either **9113045744** or **9008490558** — your phone's native phone dialer will open instantly without needing internet.
6. Enter a requirement and tap **SEND SMS FOR HELP** — your phone's native SMS app opens with the pre-filled template.
7. Turn Wi-Fi/Data back on — the app automatically returns to online mode without restarting or crashing.

---

## 4. How to Build an Android APK (Release / Preview)

To create a standalone `.apk` for distribution to local users without Expo Go:

1. Install EAS CLI:
   ```bash
   npm install -g eas-cli
   ```
2. Log in or create a free Expo account:
   ```bash
   eas login
   ```
3. Configure build credentials:
   ```bash
   eas build:configure
   ```
4. Build the standalone Android APK:
   ```bash
   eas build -p android --profile preview
   ```
5. When the build completes, download the generated `.apk` file and install it directly on any Android device.
