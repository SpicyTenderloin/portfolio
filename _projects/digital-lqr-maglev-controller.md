---
title: Digital LQR Maglev Controller
description: Digital control system design for a magnetic levitation module, from QUT's Modern Control unit.
category: university
status: "Completed"
thumbnail: /assets/img/digital-lqr-maglev-controller/maglev-train.jpg
skills:
  - MATLAB
  - Simulink
  - Control Systems
  - State-Space Modelling
  - Kalman Filtering
---

## Project overview

A Modern Control assignment: a digital controller that holds a magnetic levitation module at a set height. The system is unstable without control and strongly nonlinear, and the brief asked for a fast settling time with very little overshoot, since a real carriage that overshoots can strike the track. My design settles in under two seconds with about 2% overshoot and rides out large disturbances, tested against the full nonlinear model with noise rather than only the simplified model it was designed on.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/digital-lqr-maglev-controller/maglev-train.jpg" | relative_url }}">
    <img src="{{ "/assets/img/digital-lqr-maglev-controller/maglev-train.jpg" | relative_url }}" alt="The Shanghai Transrapid maglev train, an example of the full-scale technology this lab-scale control problem relates to">
  </a>
  <figcaption>The Shanghai Transrapid, a full-scale maglev train (illustrative photo, not the lab-scale module this project actually controlled). Photo: Wikimedia Commons, CC BY-SA 3.0</figcaption>
</figure>

## How it works

I modelled the system from first principles and linearised it at an operating height chosen by sweeping how power use and stiffness change with height. The controller is a discrete-time LQR with integral action. The hardware only measures position, so a Kalman filter estimates the velocity and coil current the controller also needs. The whole design runs in Simulink against the nonlinear plant at 50 Hz.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/digital-lqr-maglev-controller/simulink-model.jpg" | relative_url }}">
    <img src="{{ "/assets/img/digital-lqr-maglev-controller/simulink-model.jpg" | relative_url }}" alt="Simulink model of the maglev system used for validation">
  </a>
  <figcaption>Simulink model of the maglev system used for validation</figcaption>
</figure>

## Results

Beyond the step response, the controller tracked height changes well away from its design point and recovered from a disturbance equivalent to a sudden 10 kN force without the carriage touching the track.

<div class="gallery" style="--tile: 6 / 5">
  <figure class="wide">
    <a class="lightbox-trigger" href="{{ "/assets/img/digital-lqr-maglev-controller/step-response.jpg" | relative_url }}">
      <img src="{{ "/assets/img/digital-lqr-maglev-controller/step-response.jpg" | relative_url }}" alt="Closed-loop step response, position and velocity">
    </a>
    <figcaption>Closed-loop step response</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/digital-lqr-maglev-controller/reference-tracking-test.jpg" | relative_url }}">
      <img src="{{ "/assets/img/digital-lqr-maglev-controller/reference-tracking-test.jpg" | relative_url }}" alt="Controller tracking a large reference step on the full nonlinear plant">
    </a>
    <figcaption>Tracking a large reference step on the full nonlinear plant</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/digital-lqr-maglev-controller/perturbation-response.jpg" | relative_url }}">
      <img src="{{ "/assets/img/digital-lqr-maglev-controller/perturbation-response.jpg" | relative_url }}" alt="Controller response to a large disturbance impulse">
    </a>
    <figcaption>Recovering from a large disturbance</figcaption>
  </figure>
</div>

## Gallery

<div class="gallery" style="--tile: 7 / 5">
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/digital-lqr-maglev-controller/system-characteristics.jpg" | relative_url }}">
      <img src="{{ "/assets/img/digital-lqr-maglev-controller/system-characteristics.jpg" | relative_url }}" alt="Power consumption, pole locations, and stiffness across the operating range, used to choose the linearisation point">
    </a>
    <figcaption>Power, pole locations and stiffness across the operating range, used to choose where to linearise</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/digital-lqr-maglev-controller/kalman-filter-performance.jpg" | relative_url }}">
      <img src="{{ "/assets/img/digital-lqr-maglev-controller/kalman-filter-performance.jpg" | relative_url }}" alt="Kalman filter observer tracking the true plant states">
    </a>
    <figcaption>The Kalman filter tracking the true states under realistic noise</figcaption>
  </figure>
</div>
