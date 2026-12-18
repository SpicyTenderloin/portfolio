---
title: RadioMaster TX16S MK3
description: Custom EdgeTX telemetry widgets, model screens and voice callouts, with a verified backup of the radio and its models.
category: personal
status: "In use"
thumbnail: /assets/img/radiomaster-tx16s-mk3/custom-splash-screen.png
skills:
  - EdgeTX
  - Lua
  - MATLAB
  - Audio Processing
  - User Interface Design
  - Telemetry
---

I use this RadioMaster TX16S MK3 across simulator, FPV quad, fixed-wing and RC vehicle profiles. I have customised EdgeTX 2.12.0 around those models with my own telemetry widgets, model artwork, startup screen and recorded voice prompts. Its 4 GB internal storage currently holds five active profiles: Sim, Speedy Bee, Blueberry, Believer and Mojave.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/radiomaster-tx16s-mk3/custom-splash-screen.png" | relative_url }}">
    <img src="{{ "/assets/img/radiomaster-tx16s-mk3/custom-splash-screen.png" | relative_url }}" alt="Custom RadioMaster TX16S MK3 startup screen with vivid pink and blue lettering over a retro waterfront city scene">
  </a>
  <figcaption>My custom EdgeTX startup screen</figcaption>
</figure>

## A telemetry interface for each model

I built a set of Lua widgets that turns the radio into a model-specific telemetry display. Blueberry's pages combine flight mode, current, battery use, GPS position, distance from home and persistent session statistics. Mojave adds temperature and current instrumentation, rate indication and a high-rate logger that records telemetry to CSV for checking whether a peak was sustained or just a stray sample.

The smaller widgets share the same visual language across the top bar: compact gauges, colour-coded warning states and retained readings when telemetry drops out. The interface also distinguishes armed, disarmed, failsafe and GPS-related states so the important information is visible without digging through sensor pages.

## Custom voice callouts

I replaced the stock armed, disarmed and "Welcome to EdgeTX" prompts, along with the throttle and switch warnings, using recordings made on a phone. A MATLAB batch utility converts the recordings to mono 16 kHz WAV files, resamples them when needed, and matches their RMS loudness to a reference from the EdgeTX sound pack. It also normalises any result that would clip after the gain change.

This gives the callouts a consistent level and the exact PCM format expected by the radio, while keeping the recording process simple enough to repeat whenever I want to change a phrase.

## Radio and model backup

On 18 December 2026 I copied the complete EdgeTX storage from the radio and verified every file against the copy with SHA-256 hashes. The cleaned snapshot contains 1,859 files and 71,055,753 bytes, including the five active model profiles, radio-wide settings, calibration, model images, Lua widgets, themes, voice prompts and the MATLAB audio tool.

The complete snapshot stays in the private project archive because telemetry logs can contain location data and radio configuration files may contain device-specific identifiers. A reviewed restore bundle will be added here once its public contents have been approved. EdgeTX firmware and the internal ExpressLRS firmware are recorded separately because copying the storage does not capture the firmware already flashed to those devices.
