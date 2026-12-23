---
title: Solar Inverter Reverse Engineering Project
description: Reverse engineering and modelling of a commercial grid-connected solar inverter, from QUT's Power Electronics unit.
category: university
status: "Analytical design study"
thumbnail: /assets/img/solar-inverter-reverse-engineering/teardown-photo.jpg
skills:
  - LTspice
  - Power Electronics
  - Thermal Analysis
  - Reverse Engineering
---

## Project overview

A small-team project from QUT's Power Electronics unit: take apart a commercial 5 kW grid-connected solar inverter (an ABB UNO), then model and simulate its two power stages to predict efficiency, losses and temperatures at real operating points. The hand calculations and LTspice simulations agreed closely, giving efficiencies of 98 to 98.6% against the manufacturer's published 97.4% peak, and the thermal model showed every component staying within its safe temperature at full load.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/solar-inverter-reverse-engineering/teardown-photo.jpg" | relative_url }}">
    <img src="{{ "/assets/img/solar-inverter-reverse-engineering/teardown-photo.jpg" | relative_url }}" alt="The ABB UNO inverter, closed and opened up to show the internal boost and inverter stages">
  </a>
  <figcaption>The ABB UNO inverter, closed and opened up to show the internal boost and inverter stages</figcaption>
</figure>

## How it works

The teardown confirmed what the datasheet suggested: a DC-DC boost stage tracks the solar panels' maximum power point, and a full-bridge stage turns that into grid-compatible AC. We modelled each stage from component datasheets and inspection, then simulated the two together to check the whole power path end to end.

## Where the losses come from

A single efficiency figure doesn't explain how the converter behaves, so I grouped the boost stage's losses by how they grow with current: fixed losses, losses proportional to current, and resistive losses that grow with its square. That shows why efficiency peaks near 3.5 A and falls away either side, and why the customer's 8 A operating point sits past the peak, where the resistive losses take over (about 24 W lost from 2320 W in).

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/solar-inverter-reverse-engineering/boost-efficiency.png" | relative_url }}">
    <img src="{{ "/assets/img/solar-inverter-reverse-engineering/boost-efficiency.png" | relative_url }}" alt="Converter efficiency plotted against input current, peaking near 3.5A and declining on both sides, with the customer's operating point marked past the peak">
  </a>
  <figcaption>Efficiency peaks near 3.5 A; the customer's operating point sits past the peak</figcaption>
</figure>

## Gallery

<div class="gallery" style="--tile: 3 / 2">
  <figure class="wide">
    <a class="lightbox-trigger" href="{{ "/assets/img/solar-inverter-reverse-engineering/full-system-simulation.png" | relative_url }}">
      <img src="{{ "/assets/img/solar-inverter-reverse-engineering/full-system-simulation.png" | relative_url }}" alt="Combined boost-plus-inverter simulation showing a clean AC output from the PV input">
    </a>
    <figcaption>Both stages simulated together: clean AC out from the solar input</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/solar-inverter-reverse-engineering/datasheet-block-diagram.png" | relative_url }}">
      <img src="{{ "/assets/img/solar-inverter-reverse-engineering/datasheet-block-diagram.png" | relative_url }}" alt="Manufacturer datasheet block diagram of the inverter: dual MPPT DC-DC stages, bulk capacitors, a DC-AC inverter stage, line filter, grid-parallel relay, and a DSP-based control system">
    </a>
    <figcaption>The manufacturer's published block diagram</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/solar-inverter-reverse-engineering/boost-losses.png" | relative_url }}">
      <img src="{{ "/assets/img/solar-inverter-reverse-engineering/boost-losses.png" | relative_url }}" alt="Constant, linear, and quadratic loss components plus total loss plotted against input current, with the customer's specified operating point marked">
    </a>
    <figcaption>Boost-stage losses grouped by how they scale with current</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/solar-inverter-reverse-engineering/harmonic-sidebands.png" | relative_url }}">
      <img src="{{ "/assets/img/solar-inverter-reverse-engineering/harmonic-sidebands.png" | relative_url }}" alt="Simulated switching harmonic sidebands of the full-bridge inverter output">
    </a>
    <figcaption>Switching harmonics landing where predicted, clear of the 50 Hz output</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/solar-inverter-reverse-engineering/inductor-ripple-analysis.png" | relative_url }}">
      <img src="{{ "/assets/img/solar-inverter-reverse-engineering/inductor-ripple-analysis.png" | relative_url }}" alt="Boost converter inductor ripple analysis across the input current range">
    </a>
    <figcaption>Inductor ripple across the input current range</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/solar-inverter-reverse-engineering/buck-converter-practice-sim.png" | relative_url }}">
      <img src="{{ "/assets/img/solar-inverter-reverse-engineering/buck-converter-practice-sim.png" | relative_url }}" alt="LTspice buck converter schematic and transient simulation, showing the output voltage settling with switching ripple">
    </a>
    <figcaption>A practice buck-converter simulation, building the modelling technique used on the boost stage</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/solar-inverter-reverse-engineering/boost-converter-simulation.png" | relative_url }}">
      <img src="{{ "/assets/img/solar-inverter-reverse-engineering/boost-converter-simulation.png" | relative_url }}" alt="An online circuit simulator showing a boost converter schematic with a live output voltage waveform ramping up">
    </a>
    <figcaption>An early boost-converter simulation</figcaption>
  </figure>
</div>
