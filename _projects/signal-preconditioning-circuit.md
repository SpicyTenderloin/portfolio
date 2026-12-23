---
title: Signal Pre-Conditioning Circuit
description: An analog front-end for a microphone-based digital voice recorder, from QUT's Electronic Design unit.
category: university
status: "Completed"
thumbnail: /assets/img/signal-preconditioning-circuit/breadboard-prototype.jpg
skills:
  - LTspice
  - MATLAB
  - Analog Circuit Design
  - Op-Amp Design
  - Filter Design
---

## Project overview

An individual assignment from QUT's Electronic Design unit: the analog front end for a digital voice recorder built around a microcontroller's ADC. The circuit takes a microphone signal and centres, filters and amplifies it so it uses the ADC's full input range without clipping or aliasing, while keeping the frequencies that matter most for speech. I designed it, simulated it in LTspice, and built and tested it on a breadboard, ending with a live voice signal sitting cleanly across most of the ADC's range.

<figure class="figure-tall">
  <a class="lightbox-trigger" href="{{ "/assets/img/signal-preconditioning-circuit/breadboard-prototype.jpg" | relative_url }}">
    <img src="{{ "/assets/img/signal-preconditioning-circuit/breadboard-prototype.jpg" | relative_url }}" alt="Breadboard prototype of the signal pre-conditioning circuit">
  </a>
  <figcaption>Breadboard prototype</figcaption>
</figure>

## How it works

Four op-amp stages in a row: a microphone interface, a buffer and pre-amplifier, a multi-stage anti-aliasing filter and a final gain stage. I calculated the component values with my own MATLAB scripts and checked each stage in LTspice before building it.

<figure class="figure-tall" style="--tall: 780px">
  <a class="lightbox-trigger" href="{{ "/assets/img/signal-preconditioning-circuit/schematic.png" | relative_url }}">
    <img src="{{ "/assets/img/signal-preconditioning-circuit/schematic.png" | relative_url }}" alt="Full circuit schematic, broken into its four cascaded op-amp stages">
  </a>
  <figcaption>Full schematic, broken into its four cascaded op-amp stages</figcaption>
</figure>

## Results

The measured frequency response tracked the simulation, and with someone speaking into the microphone the output sat centred and used most of the ADC's input range, as designed.

<div class="gallery" style="--tile: 14 / 9">
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/signal-preconditioning-circuit/simulated-gain.png" | relative_url }}">
      <img src="{{ "/assets/img/signal-preconditioning-circuit/simulated-gain.png" | relative_url }}" alt="Simulated gain from microphone to output: about 30 dB across the speech band, falling steeply above 3 kHz">
    </a>
    <figcaption>Simulated gain of the full circuit: about 30 dB for speech, then a steep drop above 3 kHz</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/signal-preconditioning-circuit/scope-bode-plot.png" | relative_url }}">
      <img src="{{ "/assets/img/signal-preconditioning-circuit/scope-bode-plot.png" | relative_url }}" alt="Measured bode plot of a filter stage on the bench">
    </a>
    <figcaption>Measured bode plot of a filter stage on the bench</figcaption>
  </figure>
  <figure class="wide">
    <a class="lightbox-trigger" href="{{ "/assets/img/signal-preconditioning-circuit/scope-voice-signal.png" | relative_url }}">
      <img src="{{ "/assets/img/signal-preconditioning-circuit/scope-voice-signal.png" | relative_url }}" alt="Oscilloscope capture of the conditioned signal while speaking into the microphone">
    </a>
    <figcaption>The conditioned output while speaking into the microphone</figcaption>
  </figure>
</div>

## Gallery

<div class="gallery" style="--tile: 14 / 9">
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/signal-preconditioning-circuit/scope-no-decoupling.png" | relative_url }}">
      <img src="{{ "/assets/img/signal-preconditioning-circuit/scope-no-decoupling.png" | relative_url }}" alt="Power supply noise without a decoupling capacitor">
    </a>
    <figcaption>Supply-rail noise before adding a decoupling capacitor at the op-amp</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/signal-preconditioning-circuit/scope-with-decoupling.png" | relative_url }}">
      <img src="{{ "/assets/img/signal-preconditioning-circuit/scope-with-decoupling.png" | relative_url }}" alt="Power supply noise with a decoupling capacitor added">
    </a>
    <figcaption>The same rail with the decoupling capacitor in place</figcaption>
  </figure>
</div>
