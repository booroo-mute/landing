---
title: "Mute won't start on Windows: SmartScreen, Smart App Control and what else to check"
seoTitle: "Mute won't start on Windows: what to check"
description: "Windows blocks MuteSetup.exe or Mute doesn't open after installing: the SmartScreen window, Smart App Control, antivirus quarantine and updates."
date: "2026-12-12"
order: 4
ru: "mute-ne-zapuskaetsya-na-windows"
related:
  - "help/no-sound-or-cant-be-heard"
  - "install/windows"
  - "help/invite-a-friend"
---

Mute for Windows installs into your user folder without administrator rights and updates itself. The installer isn't signed with a certificate yet, though, and Windows has two mechanisms that treat such programs with suspicion. Both are described below, the common one first, followed by what to check if the app installed but doesn't open.

## The "Windows protected your PC" window

This is SmartScreen, the standard warning for apps Windows hasn't seen much of yet. Click "More info" in the window, then the "Run anyway" button that appears, and the installation continues. The [install guide](/en/install/windows) goes through it step by step.

## Smart App Control blocked Mute

Some Windows 11 computers have Smart App Control turned on. Unlike SmartScreen, it has no "run anyway" button: it doesn't start an unsigned app at all, and the block window has no exceptions for individual programs. If you see a block message with no "More info" link, this is the cause.

According to Microsoft's documentation, the feature has three modes. Evaluation mode blocks nothing and decides whether the feature suits your computer, On blocks untrusted apps, and Off disables it. Windows 10 doesn't have the feature.

To turn it off:

1. Open Start → Settings → Privacy & security → Windows Security → App & browser control.
2. Find "Smart App Control settings" and choose Off. This needs an administrator account.
3. Run the Mute installer again.

Two warnings before you switch it off. First, the feature protects against software that really is harmful, and with it off, judging each downloaded file is up to you. Second, for a long time it couldn't be turned back on without resetting or reinstalling Windows. Microsoft's current documentation says recent Windows 11 updates let you turn it on again, except in S mode or with diagnostic data sharing off. If you'd rather keep it on, the [web version of Mute](https://beta.mute.ac/welcome) needs no installation and runs entirely in the browser, with calls, rooms and screen sharing.

The names of the settings may differ a little in your version of Windows, because Microsoft rewords them between updates.

## Antivirus removed or blocked the installer

Some antivirus programs quarantine unsigned installers. Check the quarantine and the event list of your antivirus. You can restore `MuteSetup.exe`, add it to the exceptions and run it again. Download the installer only from the [download page](/en/download): it sits on Mute's update server and is always the latest version.

## Mute installed but doesn't open

- Find Mute in the Start menu and launch it from there. The installer opens the app when it finishes, but it doesn't create a desktop shortcut.
- Check whether Mute is already running in the tray next to the clock. Closing the window only hides Mute in the tray.
- The app needs 64-bit Windows 10 or 11. The installer won't run on a 32-bit system or an older version of Windows.
- If the window opens and vanishes at once, restart the computer and try again. An unfinished update behaves this way.
- If nothing helped, write to hello@mute.ac and name your Windows version. We'll reply, and fix it if the fault is ours.

## How Mute updates on Windows

The app checks for updates itself and installs them quietly, never during a call. You don't have to download anything again. The current version is listed on the [download page](/en/download).

## Common questions

**Why won't Windows let me open MuteSetup.exe?** Usually it is the SmartScreen window: click "More info", then "Run anyway". If there is no such button, Smart App Control blocked the file.

**What do I do if Smart App Control blocked Mute?** Turn it off under Windows Security → App & browser control (this needs an administrator), or skip the app and use the web version in the browser.

**Do I need administrator rights to install Mute?** No, the installer puts the app in your user folder. An administrator is needed only to turn off Smart App Control.

**Where is Mute after installation?** In the Start menu and in the tray next to the clock. Closing the window hides the app in the tray.
