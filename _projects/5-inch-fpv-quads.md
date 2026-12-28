---
title: 'Sunchaser 5" FPV Quad'
description: "My 5-inch FPV quadcopter: its build spec, the parts I've designed for it, and its tuning and Betaflight configuration."
category: personal
status: "Flying"
thumbnail: /assets/img/5-inch-fpv-quads/sunchaser.jpg
skills:
  - FPV
  - Drone Building
  - Betaflight
  - Wiring
  - CAD
  - 3D Printing
---

{% comment %} SpeedyBee is hidden for now (user, 2026-12-26). To restore: these tabs, its section below, "title_eyebrow: true", and a title and description covering both quads.
<div class="quad-tabs quad-tabs-heading" role="tablist" aria-label="Quads">
  <button type="button" role="tab" data-tab="sunchaser" aria-selected="true">Sunchaser</button>
  <button type="button" role="tab" data-tab="speedybee" aria-selected="false">SpeedyBee</button>
</div>
{% endcomment %}

<div class="quad-panel" id="sunchaser" markdown="1">

<div class="quad-tabs" role="tablist" aria-label="Sunchaser sections">
  <button type="button" role="tab" data-tab="sunchaser-overview" aria-selected="true">Overview</button>
  <button type="button" role="tab" data-tab="sunchaser-build" aria-selected="false">Build</button>
  <button type="button" role="tab" data-tab="sunchaser-tuning" aria-selected="false">Tuning</button>
  <button type="button" role="tab" data-tab="sunchaser-files" aria-selected="false">Betaflight</button>
</div>

<div class="quad-panel" id="sunchaser-overview" markdown="1">

<figure>
  <iframe class="video-embed" style="background-image: url('{{ "/assets/img/5-inch-fpv-quads/sunchaser-reveal-poster.jpg" | relative_url }}')" src="https://www.youtube-nocookie.com/embed/Zop9Bg9XwjQ?rel=0" title="Sunchaser: animated build and flight video" loading="lazy" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe>
  <figcaption>An animated build and flight, with the prototype printed parts fitted. Music: 'Miami Sky' by <a href="https://karlcasey.bandcamp.com/track/miami-sky">Karl Casey @ White Bat Audio</a></figcaption>
</figure>

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/sunchaser.jpg" | relative_url }}">
    <img src="{{ "/assets/img/5-inch-fpv-quads/sunchaser.jpg" | relative_url }}" alt="Sunchaser, a 5-inch FPV quad on a carbon TBS Source One V5 frame with teal and grey props, an orange 6S battery strapped on top and the DJI O4 Pro camera at the front">
  </a>
  <figcaption>Sunchaser with a 6S pack strapped on</figcaption>
</figure>

Sunchaser is my second FPV drone build, a 6S, 5-inch freestyle quad built around a TBS Source One V5 frame, XING2 2207 1855 KV motors, a SpeedyBee F405 V4 stack and a DJI O4 Air Unit Pro.

Under development since March 2026, Sunchaser builds on the lessons learnt from SpeedyBee, my near-identical 4S build. The project has been an exercise in hardware and firmware integration, electromagnetic troubleshooting, flight control and mechanical design. I've gained extensive experience with Betaflight and Bluejay, developed my CAD skills in Fusion 360 through designing custom mounts, and leveraged AI to analyse Blackbox logs and refine filtering, PID gains and stick rates. Countless iterations of designing, building, flying and tuning have culminated in a reliable, high-performance aircraft.

</div>

<div class="quad-panel" id="sunchaser-build" markdown="1" hidden>

### 3D model

{% include assembly-viewer.html src="/assets/models/5-inch-fpv-quads/sunchaser-assembly.glb" extra="/assets/models/5-inch-fpv-quads/sunchaser-components.glb" livery="true" exclusive="GPS and antenna mount=GPS and antenna mount v1|GPS and antenna mount v2;Motor guards=Motor guards v1|Motor guards v2;Camera mount=O4 Pro camera mount, not my design|Camera mount and bumpers;Camera cap=Camera cap v1|Camera cap v2;GPS module=GPS (GEPRC GEP-M10-DQ) in mount v1|GPS (GEPRC GEP-M10-DQ) in mount v2" pairs="Camera cap v1|O4 Pro camera mount, not my design;Camera cap v2|Camera mount and bumpers;GPS and antenna mount v1|GPS (GEPRC GEP-M10-DQ) in mount v1;GPS and antenna mount v2|GPS (GEPRC GEP-M10-DQ) in mount v2" %}

<a class="download-all" id="sunchaser-parts" href="{{ "/assets/files/5-inch-fpv-quads/sunchaser-stls.zip" | relative_url }}" download>Download printable files</a>

### Hardware

<div class="spec-table" markdown="1">

| Subsystem | Hardware |
|---|---|
| Frame | TBS Source One V5 (5") |
| Flight controller and ESC | SpeedyBee F405 V4 stack, 55 A 4-in-1 ESC |
| Gyro and accelerometer | ICM42688P, on SPI |
| Barometer | DPS310, on the flight controller's I²C1 bus |
| Motors | Xing2 2207, 1855 KV |
| Video | DJI O4 Pro |
| Receiver | RadioMaster XR4 (ExpressLRS, CRSF) |
| Props | HQProp R31 (5.1 × 3.1, tri-blade) on the front motors, R38 (5.1 × 3.8, tri-blade) on the rear |
| Batteries | 6S, 1300 and 1480 mAh packs |
| GPS | GEPRC GEP-M10-DQ: u-blox M10 GPS, rear-mounted on a 30° tilted mount |

</div>

</div>

<div class="quad-panel" id="sunchaser-tuning" markdown="1" hidden>

### Tuning from flight logs

Sunchaser logs its gyro, motor speeds and stick commands while it flies. I used those logs to tune it, with Claude doing the analysis. Two things stood out on the starting settings: pitch overshot sharp stick moves by 16%, and the lowpass filters were adding delay for little benefit, because the RPM filter was already removing most of the motor noise.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/sunchaser-gyro-heatmap.png" | relative_url }}">
    <img src="{{ "/assets/img/5-inch-fpv-quads/sunchaser-gyro-heatmap.png" | relative_url }}" alt="Heatmaps of pitch gyro noise by throttle and frequency. Before filtering, purple and magenta bands follow the motor speed and its harmonics as throttle rises. After filtering, those bands are almost gone and what remains is mostly below 200 Hz">
  </a>
  <figcaption>Pitch gyro noise in one flight on 18 December 2026, after I raised the gyro filters. Purple and magenta mean more noise. The bands that climb with throttle are motor noise, and the filters remove most of it.</figcaption>
</figure>

I raised the gyro filter cutoffs by 30%, flew a pack, then raised the D-term cutoffs by 15% and flew another. Pitch overshoot fell to 7% with the PID gains unchanged. The likely reason is that the damping term now acts sooner. It also slows the start of each move, so roll and pitch take 3 to 5 ms longer to reach half the requested rate.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/sunchaser-step-response.png" | relative_url }}">
    <img src="{{ "/assets/img/5-inch-fpv-quads/sunchaser-step-response.png" | relative_url }}" alt="Pitch and roll step response with the original filters, with the gyro filters raised, and with the gyro and D-term filters raised. Pitch overshoot falls from 16% to 7%">
  </a>
  <figcaption>Average response to a stick step, from flights on 16 and 18 December 2026. 1.0 is the rate the stick asked for, and the PID gains are the same in all three.</figcaption>
</figure>

### Tuning the PIDs

On the starting gains, roll got to about 95% of the rate I asked for within 50 ms, then crept the rest of the way over the next 100 ms or so. The I term and feedforward deal with that kind of lag, so I raised both by 10%. On the next two packs roll reached the full rate in about 60 ms.

Pitch still overshoots, by 9% on one pack and 16% on the other. Both packs had the same settings, so a single pack isn't enough to judge a change. I've raised pitch damping (D) by 10% for the next flights, aiming for under 8%.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/sunchaser-pid-step-response.png" | relative_url }}">
    <img src="{{ "/assets/img/5-inch-fpv-quads/sunchaser-pid-step-response.png" | relative_url }}" alt="Roll and pitch step response before and after raising I and feedforward by 10%. Roll no longer sits near 0.95 before reaching the target; pitch overshoot is 9% on one pack and 16% on the other">
  </a>
  <figcaption>Average response to a stick step before the I and feedforward change (18 December 2026) and on two packs after it (23 and 24 December). 1.0 is the rate the stick asked for.</figcaption>
</figure>

I also tried narrower RPM filter notches, which cut the calculated delay by about 0.5 ms. The logs showed slightly more motor noise getting past them and no improvement I could measure, so I put them back.

### Shaping the throttle

Sunchaser hovers at only about 18% throttle, and in one logged flight I spent 90% of the time between 13% and 41%. I shaped the throttle curve around that range, so each bit of stick movement near hover changes the throttle about 30% less than it would on a straight line.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/sunchaser-throttle-curve.png" | relative_url }}">
    <img src="{{ "/assets/img/5-inch-fpv-quads/sunchaser-throttle-curve.png" | relative_url }}" alt="Sunchaser's throttle curve against a straight line. The curve sits below the line and is flattest around hover, at about 21% stick and 18% throttle. A shaded band from 13% to 41% throttle marks 90% of flight time">
  </a>
  <figcaption>Calculated from the current Betaflight settings. The shaded band comes from an earlier flight, before I changed to this curve.</figcaption>
</figure>

### Where the delay goes

With an instant pilot, it takes about 67 ms from the camera seeing something to the quad reaching half the pitch rate I ask for. The video link is the largest part.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/sunchaser-delay-chain.png" | relative_url }}">
    <img src="{{ "/assets/img/5-inch-fpv-quads/sunchaser-delay-chain.png" | relative_url }}" alt="Waterfall chart of the delay from camera to quad: video link 25 ms, wait for radio packet 7, radio transmission 5, receiver to controller 1, stick smoothing 9, quad response 20, total 67 ms">
  </a>
  <figcaption>As flown on 18 December 2026, leaving out my reaction time. The video figure is an estimate.</figcaption>
</figure>

The filters and PID loop are part of that 20 ms quad response. Raising the filter cutoffs saved just over 0.5 ms on the D term. That is tiny beside the video delay, but the stabilisation loop is sensitive to it, because a late correction lets a wobble grow.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/sunchaser-loop-delay.png" | relative_url }}">
    <img src="{{ "/assets/img/5-inch-fpv-quads/sunchaser-loop-delay.png" | relative_url }}" alt="Stacked bars of filter and PID delay for the P and D terms before and after the filter changes, falling from 3.5 to 3.3 ms and from 6.3 to 5.7 ms">
  </a>
  <figcaption>Calculated from the filter settings at hover, with an estimate for the PID, mixer and ESC.</figcaption>
</figure>

### Tracking down a compass fault

The compass heading never made sense, so I logged the raw readings while turning the quad by hand. The chip turned out to be mounted upside down, which the alignment setting now corrects. About 1.8% of the readings were also corrupted, nearly all of them shifted by exactly one byte. That pointed to the data bus, which was running at 800 kHz with a chip rated for 400 kHz. At 400 kHz, bad readings on the bench dropped to 0.03%.

### Still to solve

The barometer reads cleanly on the bench but jumps by up to about 230 m in flight. The main suspect is electrical noise on the GPS cable, which runs beside the battery leads. Until that's fixed, altitude hold and GPS Rescue take their height from GPS alone. There is also a 205 Hz vibration on pitch that I haven't traced to a part yet.

</div>

<div class="quad-panel" id="sunchaser-files" markdown="1" hidden>

### Betaflight configuration

- **Firmware:** Betaflight 2026.6.2
- **Target:** SPEEDYBEEF405V4 (STM32F405)
- **Motor protocol:** Bidirectional DShot300
- **Backed up:** 24 December 2026

### Firmware flasher options

- **Radio protocol:** CRSF
- **Motor protocol:** DSHOT
- **OSD:** Digital
- **Turn on:** GPS, Magnetometers, Altitude Hold, Position Hold, Flight Plan, Chirp, LED Strip
- **Leave on (default):** VTX, Pin IO, Acro Trainer, Optical Flow, Range Finder

### Backup files

<div class="download-row">
  <a class="download-all" href="{{ "/assets/files/5-inch-fpv-quads/betaflight/sunchaser-diff-all.txt" | relative_url }}" download>Download diff all</a>
  <a class="download-all" href="{{ "/assets/files/5-inch-fpv-quads/betaflight/sunchaser-dump-all.txt" | relative_url }}" download>Download dump all</a>
</div>

</div>

</div>

{% comment %} SpeedyBee, hidden for now
<div class="quad-panel" id="speedybee" markdown="1" hidden>

SpeedyBee is a 4S build on a TBS Source One V5 frame, with EMAX ECO 2306 motors, a SpeedyBee F405 V4 stack, a RunCam Phoenix 2 camera and a SpeedyBee TX800 analogue video transmitter.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/speedybee.jpg" | relative_url }}">
    <img src="{{ "/assets/img/5-inch-fpv-quads/speedybee.jpg" | relative_url }}" alt="SpeedyBee, a 5-inch FPV quad on a carbon TBS Source One V5 frame with yellow and grey props, black motor guards, an analogue antenna standing up at the rear and receiver antennas out to the sides underneath">
  </a>
  <figcaption>SpeedyBee</figcaption>
</figure>

<div class="spec-table" markdown="1">

| Subsystem | Hardware |
|---|---|
| Frame | TBS Source One V5 (5"), stock camera plates |
| Flight controller and ESC | SpeedyBee F405 V4 stack |
| Gyro and accelerometer | ICM42688P, on SPI |
| Barometer | DPS310, on the flight controller's I²C1 bus |
| Motors | EMAX ECO 2306 |
| Camera | RunCam Phoenix 2 |
| Video transmitter | SpeedyBee TX800 (analogue) |
| Receiver | RadioMaster XR4 (ExpressLRS, CRSF) |
| Props | HQProp R31 (5.1 × 3.1, tri-blade), front and rear |
| GPS | GEPRC GEP-M10-DQ: u-blox M10 GPS, rear-mounted |
| Batteries | 4S |

</div>

### Parts on SpeedyBee

SpeedyBee shares Sunchaser's XR4 antenna mount and motor guards, and carries the analogue antenna mount and its own GPS mount at the rear.

{% include assembly-viewer.html src="/assets/models/5-inch-fpv-quads/speedybee-assembly.glb" caption="Drag to rotate, scroll to zoom. Open Parts to show or hide each one." %}

<div class="parts-table" markdown="1">

| Part | What it does | STL |
|---|---|---|
| GPS mount | Slides over the rear standoffs and holds the GPS out behind the frame, tilted up. Two parts, in one zip. | [Download]({{ "/assets/files/5-inch-fpv-quads/speedybee-gps-mount.zip" | relative_url }}) |
| Analogue Antenna Mount | Holds the analogue video antenna upright at the rear, on the top plate | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/analogue-antenna-mount.stl" | relative_url }}) |
| XR4 antenna mount | Holds the receiver's two antennas out to the sides, under the bottom plate | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/xr4-antenna-mount.stl" | relative_url }}) |
| Motor guard | Protects the motor bells | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/motor-guard.stl" | relative_url }}) |

</div>

<a class="download-all" href="{{ "/assets/files/5-inch-fpv-quads/speedybee-stls.zip" | relative_url }}" download>Download all SpeedyBee STLs (zip)</a>

</div>
{% endcomment %}

<script src="{{ "/assets/js/quad-tabs.js" | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
