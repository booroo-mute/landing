---
title: "No sound in Mute or nobody can hear you: what to check"
seoTitle: "No sound in Mute or nobody can hear you"
description: "You can't hear a friend, they can't hear you, or the browser blocked the microphone: where the Sound tab is in Mute and how to check the mic and speakers."
date: "2026-12-12"
order: 2
ru: "net-zvuka-ili-ne-slyshno"
related:
  - "help/push-to-talk"
  - "help/screen-share-not-working"
  - "landings/phone"
---

Sound settings in Mute are on the "Sound" tab: click your avatar or the gear at the top and "Profile Settings" opens. In the "Microphone" section you pick the device, and a "Signal level" meter says "No signal", "Too quiet", "All good" or "Too loud". In the "Speakers" section you choose where the sound goes; the volume and the "Test speakers" button are there too. Noise cancellation is on from the start, and its switch is on the same "Sound" tab.

## Nobody can hear you

Start with the microphone button in the call: if the microphone is off, its tooltip says "Unmute". If it is on and no sound goes out, after about 20 seconds Mute shows the warning "Nobody can hear you" with a "How to fix" button. The button opens the microphone picker. Choose the headset you are speaking into and watch the "Signal level". Meanwhile your friends see a red mark on your tile that says your microphone isn't sending audio.

If Mute says your microphone is in use by another app, close the program that holds it and try again. "No microphone found" means the system doesn't see one, so reconnect the headset. To check the microphone outside a call, open the [online mic test](/en/mic-test). It has a level meter and a 5-second recording you can play back.

If the meter shows "Too quiet", raise the microphone volume with the "Volume" slider on the "Sound" tab. The slider exists in the app and in Chromium-based browsers such as Chrome and Edge. Safari and Firefox don't have it, and there the microphone level is set in the system.

## The browser blocked the microphone

If microphone access is blocked, Mute shows the "Microphone access blocked" window with steps for your browser and the button "I've allowed it, check". In short:

- Chrome: click the site settings icon to the left of the address (sliders or a padlock), turn on "Microphone" and reload the page.
- Safari on a Mac: Safari → Settings → Websites → Microphone, and choose "Allow" for this site.
- Safari on iPhone: the page menu button to the left of the address → Website Settings → Microphone → Allow. If that didn't help, go to Settings → Apps → Safari → Microphone.
- A block at the Windows level: Settings → Privacy & security → Microphone, turn on "Microphone access" and "Let desktop apps access your microphone". Restart the browser afterwards. The Mute app for Windows needs no restart: the call shows where in Settings to grant access, and the microphone comes back a couple of seconds after you allow it.
- A block at the macOS level: System Settings → Privacy & Security → Microphone, enable the browser or Mute and restart it.

## You can't hear the other person

Check the speaker button in the call: if sound is off, its tooltip says "Unmute Speaker". Then look at the "Speakers" section on the "Sound" tab and check that the right device is selected and that you hear the "Test speakers" sound. If Mute says "Speaker selection is not supported in this browser", sound goes to the device chosen in the system, and that is where you switch it.

In a room you can set the volume for each person separately: hover over their tile, then over the microphone icon, and a slider from 0 to 100% appears. In the Windows and macOS apps you can raise a person's volume to 150%, in a 1:1 call as well, and Mute remembers the level for each person. If you can't hear one person but hear the rest, their volume may be down at zero. If their tile has the red mark that says the microphone isn't sending audio, the problem is on their side, and the section "Nobody can hear you" above is for them.

## The sound breaks up

There are two "Weak connection" warnings, one per direction. The one that says audio may break up means the sound coming to you arrives with losses. The others hear you fine at that moment and see no mark on your tile. The one that says others may hear you poorly means your outgoing sound is breaking up, and your friends see an orange "weak connection" mark on your tile. Mute shows either warning only once the losses are audible. A cable in place of Wi-Fi, another network or pausing downloads for the length of the call usually helps.

## Common questions

**Where are the microphone settings in Mute?** "Profile Settings" → "Sound" tab, "Microphone" section. It has the device, the level meter and, in the app and in Chromium browsers, the volume.

**Why can't anyone hear me in Mute?** The microphone is muted with the button in the call, the wrong microphone is selected, another program is using it, or the browser blocked access. The "Nobody can hear you" warning has a "How to fix" button that leads to the microphone picker.

**Can I turn off noise cancellation?** Yes, with the "Noise cancellation" switch on the "Sound" tab. It is on by default. If the computer is short on performance, Mute switches to a lighter built-in noise suppression on its own.

**How do I make one person quieter?** In a room, hover over their tile, then over the microphone icon, and lower the volume slider.
