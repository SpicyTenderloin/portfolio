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
    <a class="lightbox-trigger" href="{{ "/assets/img/digital-lqr-maglev-controller/height-step.png" | relative_url }}">
      <img src="{{ "/assets/img/digital-lqr-maglev-controller/height-step.png" | relative_url }}" alt="Height against time for a step from 0.1 m to 0.3 m. The nonlinear plant and the linear model rise together and settle within about 1.5 seconds with very little overshoot">
    </a>
    <figcaption>A step from 0.1 m to 0.3 m: the nonlinear plant follows the linear model it was designed on</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/digital-lqr-maglev-controller/reference-tracking.png" | relative_url }}">
      <img src="{{ "/assets/img/digital-lqr-maglev-controller/reference-tracking.png" | relative_url }}" alt="Height and coil voltage on the noisy plant. The height follows the target from 0.1 m to 0.3 m while the voltage rises from about 245 V to 730 V">
    </a>
    <figcaption>Following the same step on the realistic plant, with noise</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/digital-lqr-maglev-controller/disturbance-recovery.png" | relative_url }}">
      <img src="{{ "/assets/img/digital-lqr-maglev-controller/disturbance-recovery.png" | relative_url }}" alt="Height after a sudden 1 m/s downward push. It dips to about 0.08 m, rises to 0.126 m and settles back at 0.1 m within about three seconds">
    </a>
    <figcaption>Recovering from a sudden 1 m/s downward push</figcaption>
  </figure>
</div>

## Gallery

<div class="gallery" style="--tile: 6 / 5">
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/digital-lqr-maglev-controller/operating-height.png" | relative_url }}">
      <img src="{{ "/assets/img/digital-lqr-maglev-controller/operating-height.png" | relative_url }}" alt="Power and stiffness ratio against operating height. Power grows from almost nothing at 0.1 m to 6.5 MW at 1 m, and the stiffness ratio climbs from 1000 to 1800">
    </a>
    <figcaption>Power use and stiffness both grow with height, which is why the design is centred on 0.1 m</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/digital-lqr-maglev-controller/kalman-estimates.png" | relative_url }}">
      <img src="{{ "/assets/img/digital-lqr-maglev-controller/kalman-estimates.png" | relative_url }}" alt="True and estimated velocity and coil current. The estimates follow the same shape with a small steady offset, about 0.02 m/s and 18 A">
    </a>
    <figcaption>The Kalman filter estimating the two states it cannot measure. The estimates follow the true values with a small steady offset</figcaption>
  </figure>
</div>
