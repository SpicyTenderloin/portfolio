---
title: '5" FPV Quads'
description: "My 5-inch FPV quadcopters: the build spec for each quad, the mounts I've designed for them, and their Betaflight configuration backups."
category: personal
status: "In progress"
thumbnail: /assets/img/5-inch-fpv-quads/blueberry.jpg
skills:
  - FPV
  - Drone Building
  - Wiring
---

## Project overview

I keep each of my 5-inch FPV quads here: its parts list, the STL files for any mounts I've designed for it, and its Betaflight `diff all` and `dump all` backups, so I can rebuild or restore any of them from this page.

## Blueberry

Blueberry is a 6S build on a TBS Source One V5 frame, with a SpeedyBee F405 V4 stack and DJI O4 Pro video.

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

### GPS and compass

The GPS is a GEPRC GEP-M10-DQ: a u-blox M10 receiver on UART6 and a QMC5883L compass that shares the I²C1 bus with the flight controller's barometer. It sits at the rear on a 30° tilted mount with its arrow facing aft, so the compass alignment in Betaflight has to account for both the tilt and the reversed heading. Its leads run parallel to the battery power leads.
