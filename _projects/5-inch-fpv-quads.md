---
title: '5" FPV Quads'
description: "My 5-inch FPV quadcopters: the build spec for each quad, the mounts I've designed for them, and their Betaflight configuration backups."
category: personal
status: "Flying"
thumbnail: /assets/img/5-inch-fpv-quads/blueberry.jpg
skills:
  - FPV
  - Drone Building
  - Betaflight
  - Wiring
  - CAD
  - 3D Printing
---

<div class="quad-tabs quad-tabs-heading" role="tablist" aria-label="Quads">
  <button type="button" role="tab" data-tab="blueberry" aria-selected="true">Blueberry</button>
  <button type="button" role="tab" data-tab="speedybee" aria-selected="false">SpeedyBee</button>
</div>

<div class="quad-panel" id="blueberry" markdown="1">

Blueberry is a flying 6S build on a TBS Source One V5 frame, with a SpeedyBee F405 V4 stack and DJI O4 Pro video.

I keep each of my 5-inch FPV quads here: its parts list, the STL files for any mounts I've designed for it, and its Betaflight `diff all` and `dump all` backups, so I can rebuild or restore any of them from this page.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/blueberry.jpg" | relative_url }}">
    <img src="{{ "/assets/img/5-inch-fpv-quads/blueberry.jpg" | relative_url }}" alt="Blueberry, a 5-inch FPV quad on a carbon TBS Source One V5 frame with teal and grey props, an orange 6S battery strapped on top and the DJI O4 Pro camera at the front">
  </a>
  <figcaption>Blueberry with a 6S pack strapped on</figcaption>
</figure>

| Subsystem | Hardware |
|---|---|
| Frame | TBS Source One V5 (5") |
| Flight controller and ESC | SpeedyBee F405 V4 stack, 55 A 4-in-1 ESC |
| Gyro and accelerometer | ICM42688P, on SPI |
| Barometer | DPS310, on the flight controller's I²C1 bus |
| Motors | Xing2 2207, 1855 KV |
| Video | DJI O4 Pro |
| Receiver | RadioMaster XR4 (ExpressLRS, CRSF) |
| Props | HQProp R38 on the rear motors, R31 on the front |
| Batteries | 6S, 1300 and 1480 mAh packs |
| GPS | GEPRC GEP-M10-DQ: u-blox M10 GPS, rear-mounted on a 30° tilted mount |

### Parts on Blueberry

I designed the blue parts in Fusion. The orange O4 Pro camera mount is [TK9557's design on Cults](https://cults3d.com/en/3d-model/game/tbs-source-one-v5-o4-pro-camera-gps-airnunit-sma). The frame is the open-source TBS Source One V5, not my design, and is shown so the parts sit where they mount. Where a part sits under a frame screw, the screw is shown moved out and lengthened to suit.

{% include assembly-viewer.html src="/assets/models/5-inch-fpv-quads/blueberry-assembly.glb" exclusive="Analogue Antenna Mount|GPS and antenna mount" caption="Drag to rotate, scroll to zoom. Click a name to show or hide it, or its arrow to list its parts. The two rear antenna mounts swap." %}

| Part | What it does | STL |
|---|---|---|
| GPS and antenna mount | Clamps onto the rear standoffs between the plates, holding the GPS low at the back and both DJI O4 Pro antennas angled up and back. Two bodies. | [Upper]({{ "/assets/files/5-inch-fpv-quads/blueberry/gps-and-antenna-mount.stl" | relative_url }}), [lower]({{ "/assets/files/5-inch-fpv-quads/blueberry/gps-and-antenna-mount-lower.stl" | relative_url }}) |
| Analogue Antenna Mount | Rear antenna mount for analogue video, used instead of the GPS and antenna mount | [Download]({{ "/assets/files/5-inch-fpv-quads/blueberry/analogue-antenna-mount.stl" | relative_url }}) |
| Motor guard | Protects a motor bell, one per arm | [Download]({{ "/assets/files/5-inch-fpv-quads/blueberry/motor-guard.stl" | relative_url }}) |
| Capacitor mount | Holds the ESC's low-ESR capacitor between the plates | [Download]({{ "/assets/files/5-inch-fpv-quads/blueberry/capacitor-mount.stl" | relative_url }}) |
| XR4 antenna mount | Holds the RadioMaster XR4's two receiver antennas out to the sides, under the bottom plate | [Download]({{ "/assets/files/5-inch-fpv-quads/blueberry/xr4-antenna-mount.stl" | relative_url }}) |
| O4 Pro camera mount (not my design) | TK9557's camera mount for the DJI O4 Pro, in place of the frame's carbon camera plates | [Cults (free)](https://cults3d.com/en/3d-model/game/tbs-source-one-v5-o4-pro-camera-gps-airnunit-sma) |

</div>

<div class="quad-panel" id="speedybee" markdown="1" hidden>

SpeedyBee is a 4S build with a RunCam Phoenix 2 and SpeedyBee TX800 analogue system. I wired the LED, video transmitter and receiver from its SpeedyBee F405 V4 stack's pinout. More to come.

<div class="gallery">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/speedybee-f405-v4-pinout.png" | relative_url }}">
      <img src="{{ "/assets/img/5-inch-fpv-quads/speedybee-f405-v4-pinout.png" | relative_url }}" alt="SpeedyBee F405 V4 flight controller pinout diagram, labelling the Betaflight LED, analog and DJI VTX, and SBUS pads">
    </a>
    <figcaption>The F405 V4's pinout, used as the wiring reference</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/5-inch-fpv-quads/speedybee-soldering.jpg" | relative_url }}">
      <img src="{{ "/assets/img/5-inch-fpv-quads/speedybee-soldering.jpg" | relative_url }}" alt="Soldering work on the SpeedyBee build">
    </a>
    <figcaption>Soldering work on the SpeedyBee build</figcaption>
  </figure>
</div>

</div>

<script src="{{ "/assets/js/quad-tabs.js" | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
