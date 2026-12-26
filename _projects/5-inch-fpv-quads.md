---
title: '5" FPV Quads'
description: "My 5-inch FPV quadcopters: the build spec for each quad, the mounts I've designed for them, and their Betaflight configuration backups."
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

<div class="quad-tabs quad-tabs-heading" role="tablist" aria-label="Quads">
  <button type="button" role="tab" data-tab="sunchaser" aria-selected="true">Sunchaser</button>
  <button type="button" role="tab" data-tab="speedybee" aria-selected="false">SpeedyBee</button>
</div>

<div class="quad-panel" id="sunchaser" markdown="1">

<div class="quad-tabs" role="tablist" aria-label="Sunchaser sections">
  <button type="button" role="tab" data-tab="sunchaser-overview" aria-selected="true">Overview</button>
  <button type="button" role="tab" data-tab="sunchaser-build" aria-selected="false">Build</button>
  <button type="button" role="tab" data-tab="sunchaser-parts" aria-selected="false">Parts</button>
  <button type="button" role="tab" data-tab="sunchaser-tuning" aria-selected="false">Tuning</button>
  <button type="button" role="tab" data-tab="sunchaser-files" aria-selected="false">Betaflight</button>
</div>

<div class="quad-panel" id="sunchaser-overview" markdown="1">

Sunchaser is a 6S build on a TBS Source One V5 frame, with Xing2 2207 1855 KV motors, a SpeedyBee F405 V4 stack and DJI O4 Pro video. [Tuning it from flight logs](#sunchaser-tuning) cut its pitch overshoot from 16% to 7%.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/sunchaser.jpg" | relative_url }}">
    <img src="{{ "/assets/img/5-inch-fpv-quads/sunchaser.jpg" | relative_url }}" alt="Sunchaser, a 5-inch FPV quad on a carbon TBS Source One V5 frame with teal and grey props, an orange 6S battery strapped on top and the DJI O4 Pro camera at the front">
  </a>
  <figcaption>Sunchaser with a 6S pack strapped on</figcaption>
</figure>

I'm also working on [a matching set of printed guards and mounts](#sunchaser-parts) for it. They're prototypes, and the video shows how the quad should look with them fitted.

<figure>
  <video controls muted playsinline preload="none" poster="{{ "/assets/img/5-inch-fpv-quads/sunchaser-reveal-poster.jpg" | relative_url }}" src="{{ "/assets/video/5-inch-fpv-quads/sunchaser-reveal.mp4" | relative_url }}"></video>
  <figcaption>An animated build and flight of Sunchaser wearing the prototype parts, made from my 3D model of the quad (about a minute, no sound)</figcaption>
</figure>

</div>

<div class="quad-panel" id="sunchaser-build" markdown="1" hidden>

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

### 3D model

The viewer opens in the colours I chose for the printed parts. To see who designed what, click "Show controls", then "By designer": blue parts are mine, and green ones are AI-assisted designs made with Claude. The motors, props and electronics were modelled with Claude from datasheets, makers' and shops' listings, and my photos. Their main sizes are real, but small details and the wiring are approximate.

{% include assembly-viewer.html src="/assets/models/5-inch-fpv-quads/sunchaser-assembly.glb" extra="/assets/models/5-inch-fpv-quads/sunchaser-components.glb" livery="true" exclusive="GPS and antenna mount=GPS and antenna mount v1|GPS and antenna mount v2 (AI enhanced, prototype);Motor guards=Motor guards v1|Motor guards v2 (AI enhanced, prototype);Camera mount=O4 Pro camera mount, not my design|Camera mount and bumpers (prototype);Camera cap=Camera cap v1|Camera cap v2 (prototype);GPS module=GPS (GEPRC GEP-M10-DQ) in mount v1|GPS (GEPRC GEP-M10-DQ) in mount v2" pairs="Camera cap v1|O4 Pro camera mount, not my design;Camera cap v2 (prototype)|Camera mount and bumpers (prototype);GPS and antenna mount v1|GPS (GEPRC GEP-M10-DQ) in mount v1;GPS and antenna mount v2 (AI enhanced, prototype)|GPS (GEPRC GEP-M10-DQ) in mount v2" caption="Drag to rotate, scroll to zoom. The colours are the ones I plan to print in. Show controls lets you try your own colours, or switch to By designer to hide and show parts. Parts with more than one version share a folder in the list and show one version at a time. Each camera cap shows with the mount it fits." %}

</div>

<div class="quad-panel" id="sunchaser-parts" markdown="1" hidden>

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/sunchaser-render.jpg" | relative_url }}">
    <img src="{{ "/assets/img/5-inch-fpv-quads/sunchaser-render.jpg" | relative_url }}" alt="Render of Sunchaser from the front: white body panels with a magenta and teal squiggle down the side, pink camera bumpers and front motor guards, yellow rear motor guards, blue props and two antennas angled up at the back">
  </a>
  <figcaption>A render of Sunchaser with the prototype parts fitted, in the colours I plan to print them in</figcaption>
</figure>

### Current parts

I designed these in Fusion, apart from the camera mount and camera cap v1, which was made with Claude.

<div class="parts-table" markdown="1">

| Part | What it does | STL |
|---|---|---|
| GPS and antenna mount v1 | Clamps onto the rear standoffs, holding the GPS low at the back and both DJI O4 Pro antennas angled up and back. Two parts. | [Download]({{ "/assets/files/5-inch-fpv-quads/gps-and-antenna-mount.zip" | relative_url }}) |
| XR4 antenna mount | Holds the RadioMaster XR4's two receiver antennas out to the sides, under the bottom plate. | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/xr4-antenna-mount.stl" | relative_url }}) |
| Capacitor mount | Holds the ESC's low-ESR capacitor between the plates. | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/capacitor-mount.stl" | relative_url }}) |
| Motor guards v1 | Protect the motor bells. | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/motor-guard.stl" | relative_url }}) |
| Camera cap v1 | Slips over the DJI O4 Pro camera, held by straps that clip over the front eight frame bolts. PETG, front face down. | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/camera-cover.stl" | relative_url }}) |
| O4 Pro camera mount (not my design) | Holds the camera in place of the frame's carbon camera plates and front two standoffs. | [Download](https://cults3d.com/en/3d-model/game/tbs-source-one-v5-o4-pro-camera-gps-airnunit-sma){:target="_blank" rel="noopener"} |

</div>

### Prototypes

These are AI-assisted designs made with Claude, in one style so the quad reads as a single piece from nose to tail. None of them has been test printed yet. They all print without supports.

<div class="parts-table" markdown="1">

| Part | What it does | STL |
|---|---|---|
| Camera mount and bumpers | Tilts the camera from 0 to 27°, with a notch every 5°, and stays out of its view up to 20°. PETG sides, with TPU bumpers that come off without touching the camera. Fit M3x8 front screws, as longer ones would touch the camera. Includes camera cap v2. | [Download]({{ "/assets/files/5-inch-fpv-quads/camera-mount-prototype.zip" | relative_url }}) |
| Camera cap v2 | Clips over the heads of the front four screws on the new camera mount, and lifts off with a fingernail. PETG, front face down. | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/camera-cap-v2.stl" | relative_url }}) |
| Stack and VTX guards | Side panels that keep grass, dust and rain off the electronics, with clip-in hatches for the USB-C ports and microSD card. All PETG. Print the hatches flat side down, then free their small springs with a thin blade if they've stuck. The motor wires need tying flat, within about 2 mm of the ESC's sides, and the top tabs use M3x12 pan head screws. | [Download]({{ "/assets/files/5-inch-fpv-quads/electronics-guards-prototype.zip" | relative_url }}) |
| Side graphic panels | The camera mount sides and guards again, with the Sunchaser name and a 1980s style squiggle raised on them. PETG, in one piece or split by colour. | [Download]({{ "/assets/files/5-inch-fpv-quads/side-graphic-panels-prototype.zip" | relative_url }}) |
| Motor guards v2 | My v1 reworked to match the other guards. They press onto the arms the same way, with a lip underneath that sets the depth. Print four, in TPU. | [Download]({{ "/assets/files/5-inch-fpv-quads/motor-guards-v2.zip" | relative_url }}) |
| GPS and antenna mount v2 | My v1 reworked to carry on from the VTX guard. The GPS sits 20 mm further back and 4 mm lower, so the battery leads disturb its compass less. Two parts, in TPU. | [Download]({{ "/assets/files/5-inch-fpv-quads/gps-and-antenna-mount-v2.zip" | relative_url }}) |
| GPS cable channel | Holds the GPS cable down the left side of the VTX, away from the battery leads. Four parts that replace the plain ones: left VTX guard and left stack guard in PETG, GPS mount v2 upper and VTX USB-C cover in TPU. | [Download]({{ "/assets/files/5-inch-fpv-quads/gps-cable-channel-prototype.zip" | relative_url }}) |

</div>

<a class="download-all" href="{{ "/assets/files/5-inch-fpv-quads/sunchaser-stls.zip" | relative_url }}" download>Download all of my Sunchaser STLs (zip)</a>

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

Betaflight 2026.6.2 on the SpeedyBee F405 V4. Pasting `diff all` into the CLI restores my setup; `dump all` lists every setting, defaults included.

<div class="download-row">
  <a class="download-all" href="{{ "/assets/files/5-inch-fpv-quads/betaflight/sunchaser-diff-all.txt" | relative_url }}" download>Download diff all</a>
  <a class="download-all" href="{{ "/assets/files/5-inch-fpv-quads/betaflight/sunchaser-dump-all.txt" | relative_url }}" download>Download dump all</a>
</div>

</div>

</div>

<div class="quad-panel" id="speedybee" markdown="1" hidden>

SpeedyBee is a 4S build on a TBS Source One V5 frame, with EMAX ECO 2306 motors, a SpeedyBee F405 V4 stack, a RunCam Phoenix 2 camera and a SpeedyBee TX800 analogue video transmitter.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/speedybee.jpg" | relative_url }}">
    <img src="{{ "/assets/img/5-inch-fpv-quads/speedybee.jpg" | relative_url }}" alt="SpeedyBee, a 5-inch FPV quad on a carbon TBS Source One V5 frame with yellow and grey props, black motor guards, an analogue antenna standing up at the rear and receiver antennas out to the sides underneath">
  </a>
  <figcaption>SpeedyBee</figcaption>
</figure>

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

<script src="{{ "/assets/js/quad-tabs.js" | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
