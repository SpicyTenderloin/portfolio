---
title: Two-Tone Alarm Circuit
description: A two-tone siren circuit designed, simulated, and built from scratch, from QUT's Electronic Design unit.
category: university
status: "Completed"
thumbnail: /assets/img/two-tone-alarm-circuit/breadboard-prototype.jpg
skills:
  - LTspice
  - PCB Design
  - Analog Circuit Design
  - Oscilloscope Testing
---

## Project overview

An individual assignment from QUT's Electronic Design unit: a battery-powered alarm that alternates between two tones and flashes an LED, inside a tight power, cost and board-size budget. I took it from hand calculations through LTspice simulation to a working breadboard prototype and a PCB layout, and the real circuit matched the simulation at every point I measured.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/two-tone-alarm-circuit/breadboard-prototype.jpg" | relative_url }}">
    <img src="{{ "/assets/img/two-tone-alarm-circuit/breadboard-prototype.jpg" | relative_url }}" alt="Breadboard prototype of the two-tone alarm circuit">
  </a>
  <figcaption>Breadboard prototype</figcaption>
</figure>

## How it works

One hex Schmitt-trigger IC runs two relaxation oscillators. The slow one decides when the tone changes, and a transistor switches an extra capacitor into the second oscillator to flip it between two pitches. The LED also limits the transistor's base current, which saved a component on a design where every part counted.

<div class="gallery" style="--tile: 7 / 4">
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/two-tone-alarm-circuit/schematic.png" | relative_url }}">
      <img src="{{ "/assets/img/two-tone-alarm-circuit/schematic.png" | relative_url }}" alt="Full circuit schematic of the two-tone alarm">
    </a>
    <figcaption>Full circuit schematic</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/two-tone-alarm-circuit/pcb-layout.png" | relative_url }}">
      <img src="{{ "/assets/img/two-tone-alarm-circuit/pcb-layout.png" | relative_url }}" alt="PCB layout of the two-tone alarm">
    </a>
    <figcaption>PCB layout, sized to 50.8 x 36.8mm</figcaption>
  </figure>
</div>

## Simulation against the real circuit

The datasheet's oscillator equations gave the starting values, but they assume a supply voltage the circuit's 3 V battery doesn't provide, so I refined the values in LTspice and checked them on the bench with an oscilloscope. The measured tone switching, control oscillator and switching edge all matched the simulation.

<div class="gallery" style="--tile: 14 / 9">
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/two-tone-alarm-circuit/simulated-tone-change.png" | relative_url }}">
      <img src="{{ "/assets/img/two-tone-alarm-circuit/simulated-tone-change.png" | relative_url }}" alt="Simulated control and buzzer voltages. When the control goes high, the buzzer switches from about 2.2 kHz to 4.5 kHz">
    </a>
    <figcaption>The buzzer changing tone in the LTspice simulation</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/two-tone-alarm-circuit/scope-tone-switching.png" | relative_url }}">
      <img src="{{ "/assets/img/two-tone-alarm-circuit/scope-tone-switching.png" | relative_url }}" alt="Oscilloscope capture of the buzzer switching between tones on the real circuit">
    </a>
    <figcaption>The same behaviour measured on the real circuit</figcaption>
  </figure>
</div>

## Gallery

<div class="gallery" style="--tile: 14 / 9">
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/two-tone-alarm-circuit/simulated-control-oscillator.png" | relative_url }}">
      <img src="{{ "/assets/img/two-tone-alarm-circuit/simulated-control-oscillator.png" | relative_url }}" alt="Simulated control oscillator: a 3 V square wave at about 10 Hz">
    </a>
    <figcaption>Control oscillator, simulated</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/two-tone-alarm-circuit/scope-control-oscillator.png" | relative_url }}">
      <img src="{{ "/assets/img/two-tone-alarm-circuit/scope-control-oscillator.png" | relative_url }}" alt="Oscilloscope capture of the control oscillator frequency on the real circuit">
    </a>
    <figcaption>Control oscillator, measured</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/two-tone-alarm-circuit/simulated-falling-edge.png" | relative_url }}">
      <img src="{{ "/assets/img/two-tone-alarm-circuit/simulated-falling-edge.png" | relative_url }}" alt="Simulated control and buzzer voltages. When the control goes low, the buzzer drops from about 4.5 kHz back to 2.2 kHz">
    </a>
    <figcaption>The edge that triggers a tone change, simulated</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/two-tone-alarm-circuit/scope-falling-edge.png" | relative_url }}">
      <img src="{{ "/assets/img/two-tone-alarm-circuit/scope-falling-edge.png" | relative_url }}" alt="Oscilloscope capture of the same falling-edge tone change on the real circuit">
    </a>
    <figcaption>The same edge, measured</figcaption>
  </figure>
</div>
