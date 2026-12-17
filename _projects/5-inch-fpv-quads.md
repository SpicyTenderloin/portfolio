---
title: '5" FPV Quads'
description: "My 5-inch FPV quadcopters: the build spec for each quad, the mounts I've designed for them, and their Betaflight configuration backups."
category: personal
status: "In progress"
skills:
  - FPV
  - Drone Building
  - Wiring
---

## Project overview

My 5-inch FPV quads, each with its own section below. This page is both the overview of each build and the home for its files: the STL files for mounts I've designed and the Betaflight `diff all` and `dump all` backups, so any quad can be rebuilt or restored from here.

## Blueberry

Blueberry is built on a TBS Source One V5 frame around a SpeedyBee F405 V4 stack, with DJI O4 Pro digital video, an ExpressLRS receiver and a GPS module with a built-in compass.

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

The GPS is a GEPRC GEP-M10-DQ: a u-blox M10 receiver on UART6 and a QMC5883L compass that shares the I²C1 bus with the flight controller's barometer. It sits at the rear of the quad on a 30° tilted mount with its arrow facing aft, and its leads run parallel to the battery power leads.
