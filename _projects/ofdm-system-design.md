---
title: OFDM System Design
description: Team-designed and simulated OFDM communications system, from QUT's Advanced Telecommunications unit.
category: university
status: "Analytical design study"
thumbnail: /assets/img/ofdm-system-design/subcarrier-overlap.png
skills:
  - MATLAB
  - Telecommunications
  - OFDM
  - Channel Modelling
  - Error Correction Coding
---

## Project overview

A small-team project from QUT's Advanced Telecommunications unit: design an OFDM system to a given set of parameters, then simulate it in MATLAB over a realistic wireless channel with multipath fading and noise. It was a simulation study rather than a build. The simulated bit error rate matched theory for both clean and fading channels, and adding LDPC error-correction coding won back much of the performance that fading cost.

## How it works

OFDM splits the data across many narrow subcarriers that overlap in frequency without interfering, because each one peaks where all the others cross zero. Each subcarrier then sees a roughly flat slice of a channel that is far from flat overall, and a guard interval between symbols absorbs the multipath echoes.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/subcarrier-overlap.png" | relative_url }}">
    <img src="{{ "/assets/img/ofdm-system-design/subcarrier-overlap.png" | relative_url }}" alt="Three neighbouring OFDM subcarriers in the frequency domain, each peaking exactly where the others cross zero">
  </a>
  <figcaption>Each subcarrier's spectrum peaks exactly where every other subcarrier crosses zero</figcaption>
</figure>

## Results worth trusting

Every result depends on the channel model, so before reading anything into the error rates I checked that the simulated fading really followed a Rayleigh distribution and that the guard interval was longer than the channel's delay spread. With the model confirmed, the simulated error rates sat on the theoretical curves, and LDPC coding pulled the fading-channel curve most of the way back toward the clean-channel baseline.

<div class="gallery" style="--tile: 10 / 7">
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/error-rate-theory.png" | relative_url }}">
      <img src="{{ "/assets/img/ofdm-system-design/error-rate-theory.png" | relative_url }}" alt="Bit error rate against signal to noise ratio for clean and fading channels. Simulated points sit on the theoretical lines, scattering at the lowest error rates">
    </a>
    <figcaption>Simulated error rates against theory. The scatter at the far right comes from having very few errors to count</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/error-rate-ldpc.png" | relative_url }}">
      <img src="{{ "/assets/img/ofdm-system-design/error-rate-ldpc.png" | relative_url }}" alt="Bit error rate for a clean channel, a fading channel, and a fading channel with LDPC coding. Coding cuts the error rate more than a hundredfold at 30 dB">
    </a>
    <figcaption>LDPC coding pays off above about 16 dB. Below that the two fading curves overlap, so only one is drawn</figcaption>
  </figure>
</div>

## Gallery

<div class="gallery" style="--tile: 10 / 7">
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/qam-constellation.jpg" | relative_url }}">
      <img src="{{ "/assets/img/ofdm-system-design/qam-constellation.jpg" | relative_url }}" alt="64-QAM constellation before and after channel equalisation">
    </a>
    <figcaption>64-QAM constellation before and after channel equalisation</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/fading-distribution.png" | relative_url }}">
      <img src="{{ "/assets/img/ofdm-system-design/fading-distribution.png" | relative_url }}" alt="Histogram of simulated channel gain lying along the theoretical Rayleigh curve">
    </a>
    <figcaption>Simulated fading matching the theoretical Rayleigh distribution</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/channel-echoes.png" | relative_url }}">
      <img src="{{ "/assets/img/ofdm-system-design/channel-echoes.png" | relative_url }}" alt="Power and delay of each echo in the channel. The last arrives at about 250 ns, well before the guard interval ends at 1167 ns">
    </a>
    <figcaption>Every echo arrives well inside the guard interval</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/channel-gain.png" | relative_url }}">
      <img src="{{ "/assets/img/ofdm-system-design/channel-gain.png" | relative_url }}" alt="Channel gain across the occupied band around 24 GHz, varying from +5 dB down to two deep nulls near -20 dB">
    </a>
    <figcaption>The channel across the occupied band, with the deep nulls OFDM is designed to cope with</figcaption>
  </figure>
</div>
