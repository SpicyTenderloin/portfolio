---
title: RadioMaster TX16S MK3
description: A vibe-coded EdgeTX setup with custom model dashboards, voice callouts and a downloadable radio backup.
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

This was mostly a vibe-coded project. I used AI to help shape the Lua widgets, then kept testing and tweaking them on the radio until each model had the information I wanted at a glance.

## Model pages

Sunchaser, my FPV quad (previously Blueberry), has separate pages for flying, GPS navigation and the useful figures from the current session.

<div class="gallery gallery-three">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/radiomaster-tx16s-mk3/blueberry-flight-dashboard.png" | relative_url }}">
      <img src="{{ "/assets/img/radiomaster-tx16s-mk3/blueberry-flight-dashboard.png" | relative_url }}" alt="Sunchaser EdgeTX flight dashboard with flight mode, electrical telemetry and battery information">
    </a>
    <figcaption>Sunchaser flight dashboard</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/radiomaster-tx16s-mk3/blueberry-gps-navigation.png" | relative_url }}">
      <img src="{{ "/assets/img/radiomaster-tx16s-mk3/blueberry-gps-navigation.png" | relative_url }}" alt="Sunchaser EdgeTX GPS page with a home direction display and navigation telemetry cards">
    </a>
    <figcaption>Sunchaser GPS navigation</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/radiomaster-tx16s-mk3/blueberry-session-statistics.png" | relative_url }}">
      <img src="{{ "/assets/img/radiomaster-tx16s-mk3/blueberry-session-statistics.png" | relative_url }}" alt="Sunchaser EdgeTX session page with retained flight and battery statistics">
    </a>
    <figcaption>Sunchaser session statistics</figcaption>
  </figure>
</div>

Mojave, my RC truck, uses the same visual style for its driving dashboard, session statistics and telemetry logger.

<div class="gallery gallery-three">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/radiomaster-tx16s-mk3/mojave-dashboard.png" | relative_url }}">
      <img src="{{ "/assets/img/radiomaster-tx16s-mk3/mojave-dashboard.png" | relative_url }}" alt="Mojave EdgeTX driving dashboard with vehicle artwork, temperature, current, throttle rate and battery information">
    </a>
    <figcaption>Mojave driving dashboard</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/radiomaster-tx16s-mk3/mojave-session-statistics.png" | relative_url }}">
      <img src="{{ "/assets/img/radiomaster-tx16s-mk3/mojave-session-statistics.png" | relative_url }}" alt="Mojave EdgeTX session page with temperature, voltage, energy, current and power statistics">
    </a>
    <figcaption>Mojave session statistics</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/radiomaster-tx16s-mk3/mojave-telemetry-log.png" | relative_url }}">
      <img src="{{ "/assets/img/radiomaster-tx16s-mk3/mojave-telemetry-log.png" | relative_url }}" alt="Mojave EdgeTX telemetry log page ready to record incoming data">
    </a>
    <figcaption>Mojave telemetry logger</figcaption>
  </figure>
</div>

## Splash screen and voice callouts

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/radiomaster-tx16s-mk3/custom-splash-screen.png" | relative_url }}">
    <img src="{{ "/assets/img/radiomaster-tx16s-mk3/custom-splash-screen.png" | relative_url }}" alt="Custom RadioMaster TX16S MK3 startup screen with vivid pink and blue lettering over a retro waterfront city scene">
  </a>
  <figcaption>My custom EdgeTX startup screen</figcaption>
</figure>

I also replaced the armed, disarmed, welcome, throttle and switch callouts with recordings made on my phone. A small MATLAB tool converts each recording into the audio format EdgeTX expects.

## Download the backup

The complete 18 December 2026 EdgeTX storage backup is available here. It includes the radio settings, model profiles, Lua widgets, themes, images, sounds and telemetry logs needed to recreate this setup.

<div class="download-row">
  <a class="download-all" href="{{ "/assets/files/radiomaster-tx16s-mk3/radiomaster-tx16s-mk3-edgetx-2.12.0-backup-2026-12-18.zip" | relative_url }}" download>Download the complete radio backup (52 MB)</a>
  <a class="download-all" href="{{ "/assets/files/radiomaster-tx16s-mk3/radiomaster-tx16s-mk3-edgetx-2.12.0-backup-2026-12-18.zip.sha256" | relative_url }}" download>Download the SHA-256 checksum</a>
</div>

This backs up the files stored by EdgeTX, but not the EdgeTX or RF-module firmware already flashed to the radio.
