---
title: Super Heterodyne Receiver
description: Team-designed conceptual RF receiver covering a 3 to 5 GHz band, from QUT's Telecommunications and RF unit.
category: university
status: "Analytical design study"
thumbnail: /assets/img/super-heterodyne-receiver/architecture-diagram.png
skills:
  - RF Design
  - MATLAB
  - Link Budget Analysis
  - Mixer Design
  - Filter Design
---

## Project overview

A small-team design of a super-heterodyne receiver covering 3 to 5 GHz, written against a client-style specification for channel bandwidth, image and spurious rejection, sensitivity and signal-to-noise ratio. It was an analytical design rather than a build, and the final design met every target, with a minimum discernible signal of -98 dBm and close to 40 dB of dynamic range. My part was the conceptual design and the MATLAB analysis behind it: choosing the intermediate frequency (IF) and checking what a real mixer would produce.

## How it works

The receiver splits the band into four channels, each with its own switched filter, then mixes the signal down to the IF in two steps to balance image rejection against selectivity. An automatic gain control loop near the end of the chain protects the detector from strong signals without costing sensitivity for weak ones.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/super-heterodyne-receiver/architecture-diagram.png" | relative_url }}">
    <img src="{{ "/assets/img/super-heterodyne-receiver/architecture-diagram.png" | relative_url }}" alt="Super-heterodyne receiver architecture: filter bank, two mixer stages, local oscillators, and IF filters">
  </a>
  <figcaption>Receiver architecture: filter bank, two mixer stages, local oscillators and IF filters</figcaption>
</figure>

## Choosing the intermediate frequency

The IF decides how close the two biggest threats, the image band and third-order mixer spurs, get to the wanted signal. Instead of picking it by rule of thumb, I wrote a MATLAB sweep that scored every candidate IF on its worst-case distance from both, across all four channels, and chose the best one. I then modelled a real mixer's unwanted products and confirmed none of them lands on the IF anywhere in the local oscillator's tuning range.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/super-heterodyne-receiver/if-sweep.png" | relative_url }}">
    <img src="{{ "/assets/img/super-heterodyne-receiver/if-sweep.png" | relative_url }}" alt="Distance to the image band and distance to the nearest third-order spur band plotted against candidate IF, with the chosen IF marked at the crossover point">
  </a>
  <figcaption>Distance to the image band rises with IF while distance to the nearest spur band falls; the chosen IF sits where the worst case is best</figcaption>
</figure>

## Gallery

<div class="gallery" style="--tile: 2 / 1">
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/super-heterodyne-receiver/spurs-channel1-max.jpg" | relative_url }}">
      <img src="{{ "/assets/img/super-heterodyne-receiver/spurs-channel1-max.jpg" | relative_url }}" alt="Mixer output spurious products with the local oscillator at its maximum value">
    </a>
    <figcaption>Mixer spurs on the lowest channel, local oscillator at its maximum</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/super-heterodyne-receiver/spurs-channel1-min.jpg" | relative_url }}">
      <img src="{{ "/assets/img/super-heterodyne-receiver/spurs-channel1-min.jpg" | relative_url }}" alt="Mixer output spurious products with the local oscillator at its minimum value">
    </a>
    <figcaption>The same channel, local oscillator at its minimum</figcaption>
  </figure>
  <figure class="wide">
    <a class="lightbox-trigger" href="{{ "/assets/img/super-heterodyne-receiver/spurs-channel4-max.jpg" | relative_url }}">
      <img src="{{ "/assets/img/super-heterodyne-receiver/spurs-channel4-max.jpg" | relative_url }}" alt="Mixer output spurious products for the top channel, with the local oscillator at its maximum value">
    </a>
    <figcaption>The top channel of the band</figcaption>
  </figure>
</div>
