---
title: Battery Monitor
description: An ESP32-based battery current/voltage monitor built to verify the capacity and quality of second-hand battery cells.
category: personal
status: "Completed"
thumbnail: /assets/img/battery-monitor/discharge-test-plot.jpg
skills:
  - Embedded C
  - Microcontrollers
  - Python
  - Op-Amp Design
  - Power Electronics
---

## Project overview

At Second Life Battery Sales, part of the job was deciding whether a used battery was still good enough to resell. That depends on its real capacity and the health of its cells, not a quick voltage check, so I built a tool accurate enough to make that call. It has two parts, an ESP32 current and voltage logger and a harness that reads the voltage at several points along the pack, and both were built and used in practice.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/battery-monitor/discharge-test-plot.jpg" | relative_url }}">
    <img src="{{ "/assets/img/battery-monitor/discharge-test-plot.jpg" | relative_url }}" alt="The Python logger's live plot of discharge current versus elapsed time, alongside the running amp-hour total and raw serial output">
  </a>
  <figcaption>A real logged discharge test: live current, running amp-hour total and raw serial output</figcaption>
</figure>

## How it works

The ESP32 measures discharge current through a shunt and current-sense amplifier, calibrates out its own offset at start-up and locks that calibration for the rest of the test, then streams readings to a Python app that plots the current live, totals the amp-hours and logs everything to a file. A pack can show a healthy total voltage while one group of cells inside it is weak, so the harness buffers several tap points along the pack and reads each one through the same ADC during charge and discharge.

<figure class="figure-tall">
  <a class="lightbox-trigger" href="{{ "/assets/img/battery-monitor/voltage-tap-harness-schematic.jpg" | relative_url }}">
    <img src="{{ "/assets/img/battery-monitor/voltage-tap-harness-schematic.jpg" | relative_url }}" alt="Schematic of the voltage tap harness: a resistor divider and op-amp buffer for each battery voltage tap, feeding separate ADC channels">
  </a>
  <figcaption>The voltage tap harness: a buffered divider for each tap point</figcaption>
</figure>

Code: [github.com/SpicyTenderloin/battery_monitor](https://github.com/SpicyTenderloin/battery_monitor)
