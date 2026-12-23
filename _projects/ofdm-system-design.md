---
title: OFDM System Design
description: Team-designed and simulated OFDM communications system, from QUT's Advanced Telecommunications unit.
category: university
status: "Analytical design study"
thumbnail: /assets/img/ofdm-system-design/orthogonal-subcarriers.png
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
  <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/orthogonal-subcarriers.png" | relative_url }}">
    <img src="{{ "/assets/img/ofdm-system-design/orthogonal-subcarriers.png" | relative_url }}" alt="Five OFDM subcarriers in the frequency domain, each a sinc-shaped spectrum peaking exactly where every other subcarrier crosses zero">
  </a>
  <figcaption>Each subcarrier's spectrum peaks exactly where every other subcarrier crosses zero</figcaption>
</figure>

## Results worth trusting

Every result depends on the channel model, so before reading anything into the error rates I checked that the simulated fading really followed a Rayleigh distribution and that the guard interval was longer than the channel's delay spread. With the model confirmed, the simulated error rates sat on the theoretical curves, and LDPC coding pulled the fading-channel curve most of the way back toward the clean-channel baseline.

<div class="gallery" style="--tile: 4 / 3">
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/ber-awgn-vs-fading.png" | relative_url }}">
      <img src="{{ "/assets/img/ofdm-system-design/ber-awgn-vs-fading.png" | relative_url }}" alt="Simulated vs theoretical bit-error-rate for AWGN and fading channels">
    </a>
    <figcaption>Simulated against theoretical bit error rate, clean and fading channels</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/ber-with-ldpc.png" | relative_url }}">
      <img src="{{ "/assets/img/ofdm-system-design/ber-with-ldpc.png" | relative_url }}" alt="Bit-error-rate improvement after adding LDPC forward error correction">
    </a>
    <figcaption>The improvement from LDPC coding</figcaption>
  </figure>
</div>

## Gallery

<div class="gallery" style="--tile: 16 / 9">
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/qam-constellation.jpg" | relative_url }}">
      <img src="{{ "/assets/img/ofdm-system-design/qam-constellation.jpg" | relative_url }}" alt="64-QAM constellation before and after channel equalisation">
    </a>
    <figcaption>64-QAM constellation before and after channel equalisation</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/rayleigh-envelope.png" | relative_url }}">
      <img src="{{ "/assets/img/ofdm-system-design/rayleigh-envelope.png" | relative_url }}" alt="Histogram of simulated fading channel envelope amplitudes overlaid with the theoretical Rayleigh probability density function">
    </a>
    <figcaption>Simulated fading matching the theoretical Rayleigh distribution</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/channel-power-delay-profile.png" | relative_url }}">
      <img src="{{ "/assets/img/ofdm-system-design/channel-power-delay-profile.png" | relative_url }}" alt="Power delay profile of the multipath channel used for simulation, compared against the guard interval length">
    </a>
    <figcaption>The channel's delay spread against the guard interval</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/ofdm-system-design/channel-frequency-response.jpg" | relative_url }}">
      <img src="{{ "/assets/img/ofdm-system-design/channel-frequency-response.jpg" | relative_url }}" alt="Magnitude of the multipath channel's frequency response across the occupied bandwidth, showing deep frequency-selective nulls">
    </a>
    <figcaption>The multipath channel's frequency response, with the deep nulls OFDM is designed to cope with</figcaption>
  </figure>
</div>
