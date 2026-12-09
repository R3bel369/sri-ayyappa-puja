# Building the Sri Shiva Stotralu APK

You do **not** need Android Studio. Pick one route.

## Route A — GitHub Actions (free, no Expo account)
1. Create a new private GitHub repository and upload this whole folder (the `.github` folder must be included).
2. Open the repo → **Actions** → **Build Android APK** → **Run workflow**.
3. After ~10–15 minutes, open the finished run and download the **Sri-Shiva-Stotralu-apk** artifact (a zip containing `app-release.apk`).
4. Copy the APK to your phone and install it (allow "Install unknown apps" for your file manager/browser).

This APK is signed with the standard Expo/Android debug key. It installs and runs normally, but it cannot be uploaded to Google Play.

## Route B — EAS Build (Expo cloud, proper signing)
```bash
npm install --legacy-peer-deps
npm install -g eas-cli
eas login
eas init                                   # links the project to your Expo account
eas build -p android --profile preview     # installable APK, shareable link
eas build -p android --profile production  # release APK, signed with an EAS-managed keystore
eas build -p android --profile production-aab   # .aab for Google Play
```
EAS creates and stores the release keystore for you on first build (answer "yes" to generate one).
**Back it up** with `eas credentials` — you need the same key for every future update.

## Route C — Android Studio / local Gradle
Requires JDK 17 and the Android SDK.
```bash
npm install --legacy-peer-deps
npx expo prebuild --platform android
cd android && ./gradlew assembleRelease
# APK: android/app/build/outputs/apk/release/app-release.apk
```
To sign with your own key: create one with `keytool -genkeypair -v -storetype PKCS12 -keystore release.keystore -alias shiva -keyalg RSA -keysize 2048 -validity 10000`,
then add it under `signingConfigs` in `android/app/build.gradle` and keep the keystore file and passwords safe.

## Run on a phone while developing
`npx expo start` and open it with an Expo development build, or build the APK as above.

## Quality checks you can run
```bash
npm run typecheck   # TypeScript
npm run check       # bundles the Android JavaScript with Metro
```

## Adding chanting audio later
See `data/audio.ts`. The player UI (play/pause, progress, repeat verse, repeat stotram) is already in place and disabled until audio exists.
