# Phone build (Android + iOS)

The game itself is `../index.html`, the same file as the web version. This folder wraps it into native apps with
[Capacitor](https://capacitorjs.com). `build.mjs` copies the game into `www/` and switches on **app mode**:

- **Multiplayer is hidden**, along with the fullscreen buttons. Invite links are ignored.
- **The Android back button** closes menus and pauses or resumes a drive. From the main menu it sends the app to the background.
- **Saves are mirrored to native storage** (Capacitor Preferences). If the phone clears the WebView's storage, they're restored on the next launch.
- **Daily Run share cards** only carry a link if `SGP_SHARE_URL` is set when building (see below).

These also work in the web version on phones, so they're in `index.html` itself:

- **Tilt steering.** Settings → Steering: Tilt / Touch, with three sensitivities. It's the default on touch devices and re-centres whenever a drive starts or resumes. If no tilt readings come in, it falls back to touch steering.
- **Auto-pause** when the app or tab goes to the background, which also silences the audio.

Native settings already made:

| | Android | iOS |
|---|---|---|
| Orientation | landscape only (`sensorLandscape`) | landscape only |
| Full screen | status and navigation bars hidden (`MainActivity.java`) | status bar hidden, `UIRequiresFullScreen` |
| Screen stays on | `FLAG_KEEP_SCREEN_ON` | `isIdleTimerDisabled` (`AppDelegate.swift`) |

## Everyday use

```powershell
cd mobile
npm install            # first time only
npm run sync           # rebuild www/ from ../index.html and copy it into both native projects
```

Run `npm run sync` after every change to `index.html`.

- **Android:** `npm run android` opens Android Studio. Press Run with a phone plugged in (USB debugging on). To build an APK from the command line, run `android\gradlew.bat assembleDebug` inside `android`. The file ends up in `android/app/build/outputs/apk/debug/`.
- **iOS (needs a Mac with Xcode):** on the Mac, run `npm install`, then `npm run ios`. The iOS project was created on Windows, which can't make the file links Swift Package Manager needs. The first `npx cap sync ios` on the Mac creates them.

## Before the first store upload

1. **App name and ID.** They're `Sunset GP` / `com.grawash.sunsetgp` for now, set in `capacitor.config.json`. The ID can't change after the first upload, so settle the final name first. To change the ID, edit `capacitor.config.json` and `android/app/build.gradle` (`namespace`, `applicationId`), move `MainActivity.java` to the matching package folder, and set the bundle ID in Xcode.
2. **Icon and splash screen.** Put a 1024×1024 `icon.png` and a 2732×2732 `splash.png` in `assets/`, then run `npx @capacitor/assets generate`.
3. **Share link.** Build with the store or website link, for example `$env:SGP_SHARE_URL="https://example.com/game"; npm run sync`.
4. **Android signing.** Create an upload key with `keytool -genkey -v -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000`. Keep it outside git, because `*.jks` is ignored. Then build a release bundle in Android Studio (Build → Generate Signed App Bundle).
5. **Version.** Raise `versionCode` and `versionName` in `android/app/build.gradle`, and the version and build number in Xcode, for every upload.
