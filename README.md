# FocusGuard

## What is FocusGuard?

FocusGuard is a Miku-themed focus app with separate Windows desktop and Android versions. It helps people stay on task by blocking chosen websites in Google Chrome on Windows or selected apps on Android during timed focus sessions. The two versions store their data separately and do not currently sync with each other.

### Windows desktop app

The Windows app is built with Python and PySide6. It provides a dashboard, focus timer, website blocklist, session history, settings, and Chrome connection status. Its Chrome extension applies the active blocklist, including supported X/Twitter and YouTube domain aliases. Users can set up an authenticator and must provide a current code or a one-time recovery code to end a locked session early or remove a website from the list. Sessions also end automatically when their timer expires.

The interface uses cyan, glass-style panels, Miku imagery, a small corner button that responds only with “meow” or “uwu,” and optional low-volume YouTube music with a mute control. Music playback requires an internet connection.

### Android app

The Android app is a native app that lets users search and select installed apps to block. During a timed session, its accessibility service detects selected app windows and shows a FocusGuard overlay. It supports 5–180 minute sessions, a focus reminder notification, and the phone’s supported biometric prompt for ending a session early. Android controls which enrolled biometric methods are accepted; FocusGuard cannot identify which fingerprint or face was used.

The current Android APK is in `release-mobile/FocusGuard-Android-0.2.1.apk`. It is a debug-signed sideloading build for testing, not a Google Play release.

### Local data and limitations

FocusGuard stores its settings, blocklist, and session state locally on each device. The Chrome extension checks website hostnames and the FocusGuard session state. The Android accessibility service uses app identifiers locally and does not read screen contents. No Windows-to-Android cloud sync is currently provided.

FocusGuard is a personal focus aid, not a tamper-proof restriction system. A device owner can close the Windows app, disable or remove the Chrome extension, turn off the Android accessibility service, or uninstall the Android app. The Android app’s broad app-visibility and accessibility features may require additional review before distribution through Google Play.

## Installation

### Install FocusGuard on Windows

1. Open the [FocusGuard GitHub repository](https://github.com/ElemencidAurlien/FocusGuard). (You're here)
2. Open the `release` folder and download `FocusGuard-Windows-x64.zip`. If the ZIP is attached to a GitHub Release, download it from that release page instead.
3. In File Explorer, right-click the ZIP and choose **Extract All**.
4. Open the extracted `FocusGuard` folder and run **FocusGuard.exe**.
5. Keep the entire extracted folder in the same location. Don’t move or delete individual files; the EXE needs the accompanying files.
6. FocusGuard opens full-screen. Press **F11** to toggle windowed mode or **Esc** to leave full-screen.

## Connect Chrome

1. Open FocusGuard and go to **Settings**.
2. Choose **Open Chrome extensions**. Chrome will open `chrome://extensions`.
3. Turn on **Developer mode**, then choose **Load unpacked**.
4. Select the extension folder that FocusGuard opened.
5. Copy the extension ID shown on its card.
6. Return to FocusGuard Settings, choose **Register extension**, and paste the ID.
7. Confirm registration and restart Chrome.
8. Check FocusGuard’s Chrome connection status.

If you update or reload the extension, open `chrome://extensions` and select **Reload** on its card. If you move the FocusGuard folder after registering Chrome, register the extension again.

## Set up the authenticator

1. In FocusGuard Settings, start authenticator setup.
2. Scan the QR code with Google Authenticator or another authenticator app. If needed, enter the setup key manually.
3. Enter the current code to verify setup.
4. Save the recovery codes somewhere private. Each recovery code can be used once.

## Start a focus session

1. Add the websites you want blocked in the blocklist, such as `instagram.com` or `youtube.com`.
2. Choose a duration and start the session.
3. Keep FocusGuard and Chrome open during the session.
4. If a blocked site was already open, close that tab or use the extension’s **Block pages already open** option and approve the optional tabs permission.
5. The session ends when the timer expires. To pause, reset, or end it early—or remove a website during a locked session—enter an authenticator or unused recovery code.

The app’s background music needs an internet connection. Use the music controls to mute it.

## Chrome extension for general users

The extension ZIP in the repository is a package for submitting the extension to the Chrome Web Store; it is not a normal installer. For a public Windows release, users should install the published Chrome Web Store listing. Google’s documentation describes unpacked Developer mode loading as a development flow, and Windows self-hosting as limited to managed environments. See [Chrome extension distribution](https://developer.chrome.com/docs/extensions/how-to/distribute) and [publishing to the Chrome Web Store](https://developer.chrome.com/docs/webstore/publish).

Once published, link the Store listing from your website. Link the Windows download button to the full `FocusGuard-Windows-x64.zip`, not to `FocusGuard.exe` by itself.
