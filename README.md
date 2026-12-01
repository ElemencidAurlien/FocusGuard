# FocusGuard
official site - [[https://sunny-lebkuchen-503626.netlify.app/](https://focusguardgithub.netlify.app/)]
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

Information provided in each installation files
