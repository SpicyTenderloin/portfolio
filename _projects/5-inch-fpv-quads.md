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

Blueberry is a 6S build on a TBS Source One V5 frame, with Xing2 2207 1855 KV motors, a SpeedyBee F405 V4 stack and DJI O4 Pro video.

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
| Props | HQProp R31 (5.1 × 3.1, tri-blade) on the front motors, R38 (5.1 × 3.8, tri-blade) on the rear |
| Batteries | 6S, 1300 and 1480 mAh packs |
| GPS | GEPRC GEP-M10-DQ: u-blox M10 GPS, rear-mounted on a 30° tilted mount |

### Betaflight configuration

Betaflight 2026.6.2 on the SpeedyBee F405 V4. Pasting `diff all` into the CLI restores my setup; `dump all` lists every setting, defaults included.

<div class="download-row">
  <a class="download-all" href="{{ "/assets/files/5-inch-fpv-quads/betaflight/blueberry-diff-all.txt" | relative_url }}" download>Download diff all</a>
  <a class="download-all" href="{{ "/assets/files/5-inch-fpv-quads/betaflight/blueberry-dump-all.txt" | relative_url }}" download>Download dump all</a>
</div>

### Parts on Blueberry

I designed the blue parts in Fusion. The green ones (the camera cover, the stack and VTX guards, and v2 of the GPS and antenna mount) are AI-assisted designs, made with Claude. The guards and the v2 mount are prototypes and haven't been printed yet. The orange camera mount and the frame (the open-source TBS Source One V5) aren't my designs, and are shown so the parts sit where they mount.

{% include assembly-viewer.html src="/assets/models/5-inch-fpv-quads/blueberry-assembly.glb" exclusive="GPS and antenna mount v1|GPS and antenna mount v2 (AI enhanced, prototype)" caption="Drag to rotate, scroll to zoom. Click a name to show or hide it, or its arrow to list its parts. The GPS and antenna mount shows one version at a time." %}

| Part | What it does | STL |
|---|---|---|
| GPS and antenna mount v1 | My original, and the one on the quad now. Clamps onto the rear standoffs between the plates, holding the GPS low at the back and both DJI O4 Pro antennas angled up and back. Two parts, in one zip. | [Download]({{ "/assets/files/5-inch-fpv-quads/gps-and-antenna-mount.zip" | relative_url }}) |
| GPS and antenna mount v2 (AI enhanced, prototype) | A reworked version of my v1, made with Claude, that carries on from the VTX guard in one rounded shape. It keeps v1's antenna angle and GPS position. The antennas go in first, then the GPS slides into a closed pod that fixes on with the two rear bolts, which need to be 2 mm longer. The battery leads and antenna cables pass between the tubes. Print both parts in TPU, no supports. Not test printed yet. | [Download]({{ "/assets/files/5-inch-fpv-quads/gps-and-antenna-mount-v2.zip" | relative_url }}) |
| XR4 antenna mount | Holds the RadioMaster XR4's two receiver antennas out to the sides, under the bottom plate | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/xr4-antenna-mount.stl" | relative_url }}) |
| Capacitor mount | Holds the ESC's low-ESR capacitor between the plates | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/capacitor-mount.stl" | relative_url }}) |
| Motor guard | Protects the motor bells | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/motor-guard.stl" | relative_url }}) |
| Camera cover | Slips over the DJI O4 Pro camera to protect it, held on by straps that clip over the heads of the front eight frame bolts, with a JW logo engraved in the front. Print in PETG, front face down, no supports. | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/camera-cover.stl" | relative_url }}) |
| Stack and VTX guards (prototype) | Side panels that keep grass, dust and rain off the flight stack and video transmitter, with some protection in a crash. Slim gills let a little air through to the transmitter, and flush press-in covers close the openings for the USB-C ports and microSD card. The top tabs sit in the battery pad's cut-outs and are held by M3x12 pan head screws. The motor wires need tying flat against the ESC, within about 2 mm of its sides. Print the guards in PETG and the three covers in TPU, no supports. Not test printed yet, and the fit is worked out from the makers' drawings and measurements on the quad. Eight parts in one zip, including a camera cover with shorter straps to fit beside them. | [Download]({{ "/assets/files/5-inch-fpv-quads/electronics-guards-prototype.zip" | relative_url }}) |
| O4 Pro camera mount (not my design) | Holds the DJI O4 Pro camera, in place of the frame's carbon camera plates and front two standoffs | [Download](https://cults3d.com/en/3d-model/game/tbs-source-one-v5-o4-pro-camera-gps-airnunit-sma){:target="_blank" rel="noopener"} |

<a class="download-all" href="{{ "/assets/files/5-inch-fpv-quads/blueberry-stls.zip" | relative_url }}" download>Download all of my Blueberry STLs (zip)</a>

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

SpeedyBee shares Blueberry's XR4 antenna mount and motor guards, and carries the analogue antenna mount and its own GPS mount at the rear.

{% include assembly-viewer.html src="/assets/models/5-inch-fpv-quads/speedybee-assembly.glb" caption="Drag to rotate, scroll to zoom. Click a name to show or hide it, or its arrow to list its parts." %}

| Part | What it does | STL |
|---|---|---|
| GPS mount | Slides over the rear standoffs and holds the GPS out behind the frame, tilted up. Two parts, in one zip. | [Download]({{ "/assets/files/5-inch-fpv-quads/speedybee-gps-mount.zip" | relative_url }}) |
| Analogue Antenna Mount | Holds the analogue video antenna upright at the rear, on the top plate | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/analogue-antenna-mount.stl" | relative_url }}) |
| XR4 antenna mount | Holds the receiver's two antennas out to the sides, under the bottom plate | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/xr4-antenna-mount.stl" | relative_url }}) |
| Motor guard | Protects the motor bells | [Download]({{ "/assets/files/5-inch-fpv-quads/stl/motor-guard.stl" | relative_url }}) |

<a class="download-all" href="{{ "/assets/files/5-inch-fpv-quads/speedybee-stls.zip" | relative_url }}" download>Download all SpeedyBee STLs (zip)</a>

</div>

<script src="{{ "/assets/js/quad-tabs.js" | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
