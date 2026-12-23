---
title: Audio Signal Visualiser
description: An EESS project giving members hands-on exposure to analog circuit design and embedded systems.
category: club
status: "In progress"
thumbnail: /assets/img/audio-signal-visualiser/AudioSignalVisualiser.jpg
skills:
  - Op-Amp Design
  - Filter Design
  - PCB Design
  - Soldering
  - Python
---

## Project overview

I launched and lead this project with the Electrical Engineering Student Society (EESS) at QUT. It is a low-cost, hot-swappable demo that takes live audio, conditions it through an analog front end and draws the waveform on a screen in real time, giving members hands-on analog and embedded experience beyond their core units. The breadboard prototype runs end to end, and I've designed and built two custom boards for it, a signal pre-conditioning PCB and a microphone board. Members keep building on it as an ongoing club project.

<figure class="figure-tall">
  <a class="lightbox-trigger" href="{{ "/assets/img/audio-signal-visualiser/AudioSignalVisualiser.jpg" | relative_url }}">
    <img src="{{ "/assets/img/audio-signal-visualiser/AudioSignalVisualiser.jpg" | relative_url }}" alt="Breadboard prototype showing live audio waveform on the display">
  </a>
  <figcaption>The breadboard prototype, signal path running end to end</figcaption>
</figure>

## How it works

A microphone feeds an analog filter and amplifier, which prepares the signal for a microcontroller that samples it and draws it live on a small LCD.

<div class="gallery" style="--tile: 16 / 9">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/audio-signal-visualiser/what-is-it-slide.jpg" | relative_url }}">
      <img src="{{ "/assets/img/audio-signal-visualiser/what-is-it-slide.jpg" | relative_url }}" alt="Labelled diagram of the breadboard prototype: electret microphone, signal conditioning filter, microcontroller, and TFT LCD screen showing the live waveform">
    </a>
    <figcaption>The signal path: microphone, filter, microcontroller, live display</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/audio-signal-visualiser/pcb-render.jpg" | relative_url }}">
      <img src="{{ "/assets/img/audio-signal-visualiser/pcb-render.jpg" | relative_url }}" alt="3D render of the signal pre-conditioning circuit PCB, showing the pre-amp, filter, and final amplifier stages">
    </a>
    <figcaption>My signal pre-conditioning PCB: pre-amp, filter and output amplifier</figcaption>
  </figure>
</div>

## A tool for designing the filter

Choosing real resistor and capacitor values for a multi-stage active filter is slow by hand, so I wrote a Python tool that does it. For this project's filter, the textbook design called for one stage far too sharp to build reliably, so the tool retunes the stages slightly until every one is buildable while the overall response stays close to the target. It works for any future filter of the same type, not just this one.

## Gallery

<div class="gallery" style="--tile: 16 / 9">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/audio-signal-visualiser/reflow-microphone-pcb.jpg" | relative_url }}">
      <img src="{{ "/assets/img/audio-signal-visualiser/reflow-microphone-pcb.jpg" | relative_url }}" alt="An SMD microphone IC being reflow-soldered onto the custom microphone PCB using a hot-air rework station">
    </a>
    <figcaption>Reflow-soldering the microphone chip onto the custom microphone board</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/audio-signal-visualiser/motivation-slide.jpg" | relative_url }}">
      <img src="{{ "/assets/img/audio-signal-visualiser/motivation-slide.jpg" | relative_url }}" alt="Motivation and inspiration slide: contributes to EESS, self-guided and collaborative, engaging interactive demonstrations, accessibility and scalability, signals processing, extends core units, hot-swappable and low-cost">
    </a>
    <figcaption>Why it exists, from the EESS presentation</figcaption>
  </figure>
</div>
