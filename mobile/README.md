# Phone build (Android + iOS)

The game itself is `../index.html`, the same file as the web version. This folder wraps it into native apps with
[Capacitor](https://capacitorjs.com). `build.mjs` copies the game into `www/` and switches on **app mode**:

- **Multiplayer is hidden**, along with the fullscreen buttons. Invite links are ignored.
- **The Android back button** closes menus and pauses or resumes a drive. From the main menu it sends the app to the background.
- **Saves are mirrored to native storage** (Capacitor Preferences). If the phone clears the WebView's storage, they're restored on the next launch.
- **Daily Run share cards** only carry a link if `SGP_SHARE_URL` is set when building (see below).

These also work in the web version on phones, so they're in `index.html` itself:

- **Tilt steering.** Settings → Steering: Tilt / Touch, with three sensitivities each. Auto-accelerate is on by default and hides the gas button. It's the default on touch devices and re-centres whenever a drive starts or resumes. If no tilt readings come in, it falls back to touch steering.
- **Auto-pause** when the app or tab goes to the background, which also silences the audio.

Native settings already made:

| | Android | iOS |
|---|---|---|
| Orientation | landscape only (`sensorLandscape`) | landscape only |
| Full screen | status and navigation bars hidden (`MainActivity.java`) | status bar hidden, `UIRequiresFullScreen` |
| Screen stays on | `FLAG_KEEP_SCREEN_ON` | `isIdleTimerDisabled` (`AppDelegate.swift`) |
| Frame rate | asks for the screen's top refresh rate (90/120 Hz) | ProMotion is used automatically |

**Checking performance on a phone:** Settings → FPS counter → Details shows the frame time, quality level, resolution, speed test result and graphics chip. Settings → Graphics → Auto runs the speed test again on the next drive.

## Ads (AdMob)

`ads.config.json` holds the ad unit IDs and the rules for when ads show. For now it uses **Google's test ads**, which are safe to tap.

- **When ads show:** a full-screen ad sometimes appears when the player taps a button on a results screen (race results, Drive Over, Daily Run, and Zones after a boss race). Retrying a boss race never shows one. The button does its job once the ad is closed. Ads never show during a drive.
- **Rewarded ad:** when the tank runs out in Adventure, the player can choose to watch an ad for a full tank. There is no limit on how often. It also resets the timer for full-screen ads.
- **How often (full-screen ads):** not in the first 3 minutes after launch, at least 3 minutes apart, and only after 2 or more results screens. Change this under `rules`.
- **Consent:** on launch the app asks Google's consent tool whether the player needs a consent form (EU/UK and some US states) and shows it if so. Where the law requires a way to change that choice later, an **AD PRIVACY** button appears in Settings. On iPhones the app then shows Apple's tracking prompt.
- **Sound:** the game goes silent while an ad is on screen.

To go live:
1. Create an AdMob account, add the Android and iOS apps, and make an **interstitial** and a **rewarded** ad unit for each.
2. Put the ad unit IDs in `ads.config.json` and set `"testing": false`.
3. Put the **app IDs** (the ones with `~`) in `android/app/src/main/res/values/strings.xml` (`admob_app_id`) and in `ios/App/App/Info.plist` (`GADApplicationIdentifier`).
4. In AdMob, under Privacy & messaging, create a GDPR message and a US states message. Without them, the consent form can't appear and the app only requests non-personalised ads.
5. On iOS, add the rest of Google's SKAdNetwork IDs to `Info.plist` (see Google's iOS quick-start guide).
6. Test a release build on your own phone with test ads still on. Tapping your own live ads can get the AdMob account banned.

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

1. **App name and ID.** They're `Sunrise Peaks` / `com.locomotiongames.sunrisepeaks`, set in `capacitor.config.json`. The ID can't change after the first upload. To change it before then, edit `capacitor.config.json` and `android/app/build.gradle` (`namespace`, `applicationId`), move `MainActivity.java` to the matching package folder, and set the bundle ID in Xcode.
2. **Icon and splash screen.** Done. They are drawn as vector shapes in `art/draw.mjs`. After changing the drawing, run `node art/build.mjs` (needs Chrome or Edge) to write every Android, iPhone and store size. The Play Store icon is `store/icon-512.png`.
3. **Share link.** Build with the store or website link, for example `$env:SGP_SHARE_URL="https://example.com/game"; npm run sync`.
4. **Android signing.** Create an upload key with `keytool -genkey -v -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000`. Keep it outside git, because `*.jks` is ignored. Then build a release bundle in Android Studio (Build → Generate Signed App Bundle).
5. **Version.** Raise `versionCode` and `versionName` in `android/app/build.gradle`, and the version and build number in Xcode, for every upload.
