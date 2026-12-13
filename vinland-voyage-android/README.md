# Vinland Voyage — Android launch package

Created by Isaí Alvarado. One-finger Viking arcade action: drag toward
enemies to move and fire lightning swords, conquer islands, slay Kukulkan.

- **App ID:** `com.isaialvarado.vinlandvoyage`
- **App name:** Vinland Voyage
- **Web demo (already live):** https://isaikrkn.github.io/MultiplayerGameNode/arena-nova/
- **Game source:** `www/index.html` (single self-contained file, copied from
  the GitHub Pages build; PWA manifest + service worker added)

## ⚠️ Build environment note
This package was prepared in a VM **without Java or the Android SDK**, so
no APK/AAB could be built or tested there. Build on a machine with
**Android Studio**, or use the included **GitHub Actions workflow**
(`.github/workflows/build-android-aab.yml`) which builds the AAB in CI.

## Exact build steps (local, Android Studio route)
Prerequisites: Node.js 20+, Android Studio (includes JDK 17 + Android SDK).

```bash
cd vinland-voyage-android
npm install
npx cap add android        # generates the android/ native project (once)
npx cap sync android       # copies www/ into the Android project
npx cap open android       # opens Android Studio
```

In Android Studio:
1. Let Gradle sync finish.
2. Test on a device/emulator: Run ▶.
3. Create an upload keystore (once, keep it safe forever):
   Build → Generate Signed App Bundle → Android App Bundle →
   Create new keystore. **Back up the .jks file and passwords** —
   losing them can block future updates.
4. Build → Generate Signed App Bundle → release → produces
   `android/app/release/app-release.aab`.
5. Upload that `.aab` to Google Play Console (Closed testing first).

After any game change: replace `www/index.html`, run `npx cap sync android`,
rebuild. Bump `versionCode`/`versionName` in
`android/app/build.gradle` for every Play upload.

## Exact build steps (CI route, no local Android Studio)
1. Push this folder to a GitHub repo (ask before publishing anything).
2. Create a keystore locally or with `keytool`, base64-encode it, and add
   repo secrets: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`,
   `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`.
3. Run the "Build Android AAB" workflow (Actions tab → Run workflow).
4. Download the `vinland-voyage-aab` artifact and upload it to Play Console.

## What's in this package
- `package.json`, `capacitor.config.ts` — Capacitor scaffold
- `www/index.html` — the game; `www/manifest.webmanifest`, `www/sw.js`,
  `www/icons/` — PWA install/offline support
- `www/privacy.html` — privacy policy (no data collection; ads placeholder).
  Host it at a public URL for Play Console (GitHub Pages works).
- `store/google-play-listing-en.md` — title, descriptions, keywords
- `store/closed-testing-checklist.md` — 12 testers / 14 days checklist
  (verify current rule in Play Console)
- `store/play-icon-512.png` — placeholder-quality Play icon
- `.github/workflows/build-android-aab.yml` — CI build for the AAB

## Next step for Volkar
1. Create the **Google Play developer account (US$25 one-time)** and verify
   identity — this is the gating step; everything else is prepared.
2. Recruit 15–20 Android testers (friends + indie communities).
3. Build the signed AAB (Android Studio or CI) and start closed testing.

## Monetization (later, after retention is proven)
Optional rewarded ads (revive/shield), "Remove Ads" purchase, cosmetic
skins. Adding ads/purchases means updating the privacy policy and Play
Data safety form first.
