---
title: '5" FPV Quads'
description: "My 5-inch FPV quadcopters: the build spec for each quad, the mounts I've designed for them, and their Betaflight configuration backups."
category: personal
status: "Flying"
thumbnail: /assets/img/5-inch-fpv-quads/blueberry.jpg
skills:
  - FPV
  - Drone Building
  - Wiring
  - CAD
  - 3D Printing
---

## Project overview

I keep each of my 5-inch FPV quads here: its parts list, the STL files for any mounts I've designed for it, and its Betaflight `diff all` and `dump all` backups, so I can rebuild or restore any of them from this page.

## Blueberry

Blueberry is a flying 6S build on a TBS Source One V5 frame, with a SpeedyBee F405 V4 stack and DJI O4 Pro video.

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

### Parts I designed for Blueberry

I designed these mounts for Blueberry in Fusion. The frame is the open-source TBS Source One V5, not my design, and is shown only so the parts sit where they mount.

{% include assembly-viewer.html src="/assets/models/5-inch-fpv-quads/blueberry-assembly.glb" exclusive="Analogue Antenna Mount|GPS and antenna mount" caption="Drag to rotate, scroll to zoom. Click a part's name to show or hide it; the two rear antenna mounts swap." %}

| Part | What it does | STL |
|---|---|---|
| GPS and antenna mount | Clamps onto the rear standoffs between the plates, holding the GPS low at the back and both DJI O4 Pro antennas angled up and back | [Download]({{ "/assets/files/5-inch-fpv-quads/blueberry/gps-and-antenna-mount.stl" | relative_url }}) |
| Analogue Antenna Mount | Rear antenna mount for analogue video, used instead of the GPS and antenna mount | [Download]({{ "/assets/files/5-inch-fpv-quads/blueberry/analogue-antenna-mount.stl" | relative_url }}) |
| Motor guard | Protects a motor bell, one per arm | [Download]({{ "/assets/files/5-inch-fpv-quads/blueberry/motor-guard.stl" | relative_url }}) |
| Capacitor mount | Holds the ESC's low-ESR capacitor between the plates | [Download]({{ "/assets/files/5-inch-fpv-quads/blueberry/capacitor-mount.stl" | relative_url }}) |
| XR4 antenna mount | Holds the RadioMaster XR4's two receiver antennas out to the sides, under the bottom plate | [Download]({{ "/assets/files/5-inch-fpv-quads/blueberry/ant-mount.stl" | relative_url }}) |
