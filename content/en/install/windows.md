---
title: "Installing Mute on Windows"
description: "A step-by-step guide to installing Mute on Windows, and what to do about the SmartScreen warning."
date: "2026-12-12"
ru: "windows"
related:
  - "help/mute-wont-start-on-windows"
  - "help/no-sound-or-cant-be-heard"
  - "landings/rooms"
---

When you run the installer, Windows may show a SmartScreen warning. It means two things at once: the file isn't in Microsoft's database of known threats, and it has no "reputation" yet, which is to say few people have downloaded and run it. A new installer from a small team has no reputation by definition, so the window appears for a clean file too. If you want to make sure, scan the downloaded file with your antivirus before running it. After that you only need to allow the launch once.

## 1. Download the installer

Download `MuteSetup.exe` from the [download page](/en/download) and double-click it. You need 64-bit Windows 10 or 11.

## 2. If the "Windows protected your PC" window appears

This is the standard SmartScreen warning for new apps.

1. Click "More info" in the warning text.
2. A "Run anyway" button appears. Click it.

If the block window looks different and has no "More info" link, Smart App Control stopped the file. Some Windows 11 computers have it. It has no exceptions for individual programs, so you can either turn it off under Windows Security → App & browser control (this needs an administrator, and not every system lets you turn it back on) or use the [web version](https://beta.mute.ac/welcome) with nothing to install. The details and the warnings are in [Mute won't start on Windows](/en/help/mute-wont-start-on-windows).

## 3. Wait for the installation

The installer asks no questions and doesn't request administrator rights. It puts Mute into your user folder, adds a shortcut to the Start menu and launches the app.

## 4. Done

Sign in or register, and you can call. You won't repeat these steps: Mute downloads and installs new versions itself, and never in the middle of a call. The SmartScreen window shows up only on the first install.

## How Mute updates

The app checks for updates on its own and installs them quietly, never during a call. There is no need to download the installer again. The current version is listed on the [download page](/en/download).

## No sound or no microphone after installing

Open the "Sound" tab in Mute and select your devices explicitly. What to check next is covered in the help article [No sound in Mute or nobody can hear you](/en/help/no-sound-or-cant-be-heard).
