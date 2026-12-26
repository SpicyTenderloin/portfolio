---
title: Drone PID Simulation Tool
description: An in-progress MATLAB/Simulink teaching tool for QUTAS, letting members interactively explore PID control on a simulated drone.
category: club
status: "In progress"
thumbnail: /assets/img/drone-pid-simulation-tool/pid-model-diagram.png
thumbnail_fit: contain
skills:
  - MATLAB
  - Simulink
  - Control Systems
  - PID Control
---

## Project overview

A teaching tool for QUT Aerospace Society (QUTAS) members, so they can learn Simulink and PID control by trying it rather than only reading about it. The first part is working: a Simulink model of a quadcopter's altitude control and a MATLAB Live Script where members change the PID gains and immediately see how the simulated drone responds. Next come more flight modes and a guided walkthrough for members new to control theory.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/drone-pid-simulation-tool/pid-model-diagram.png" | relative_url }}">
    <img src="{{ "/assets/img/drone-pid-simulation-tool/pid-model-diagram.png" | relative_url }}" alt="The Simulink block diagram: reference altitude compared against actual altitude through a PID controller, actuator/motor model, and plant dynamics, closed with a feedback loop">
  </a>
  <figcaption>The Simulink altitude loop: PID controller, motors and drone dynamics, closed with feedback</figcaption>
</figure>

Code: [github.com/SpicyTenderloin/PID_simulation_tool](https://github.com/SpicyTenderloin/PID_simulation_tool)
