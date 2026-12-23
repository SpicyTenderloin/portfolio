---
title: DC Motor
description: Analytical design, MATLAB simulation, construction, and experimental testing of a brushed DC motor, from QUT's Electromagnetics and Machines unit.
category: university
status: "Completed"
thumbnail: /assets/img/dc-motor/thumbnail.jpg
skills:
  - MATLAB
  - Motor Control
  - Fabrication
  - Electrical
  - Troubleshooting
---

## Project overview

A small-team project from QUT's Electromagnetics and Machines unit: design, simulate, build and test a permanent-magnet brushed DC motor from raw materials, as a prototype conveyor drive. The brief set speed and current limits and banned commercial brushes, so even the brushes and commutator had to be made from scratch. The finished motor reached about 1400 RPM at 19 V unloaded.

My part was the analysis. I wrote the MATLAB scripts that chose the wire gauge, number of turns and supply voltage, and the transient simulation that predicted the motor's behaviour before anything was built. My teammates led the construction.

<figure class="figure-tall">
  <a class="lightbox-trigger" href="{{ "/assets/img/dc-motor/test-bench-setup.jpg" | relative_url }}">
    <img src="{{ "/assets/img/dc-motor/test-bench-setup.jpg" | relative_url }}" alt="The full test bench: oscilloscopes and a multimeter wired up to the motor rig, with a drill clamped to its shaft">
  </a>
  <figcaption>The test bench: a drill spins the motor as a generator while the scopes record voltage and speed</figcaption>
</figure>

## What the testing showed

Spinning the finished motor as a generator gave its real motor constant. The magnetic circuit turned out far stronger than our model predicted, close to its physical limit. The real bottleneck was the home-made brushes and commutator: their resistance was many times the theoretical value, with visible arcing, and they kept peak efficiency below 1%.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/dc-motor/voltage-vs-speed.png" | relative_url }}">
    <img src="{{ "/assets/img/dc-motor/voltage-vs-speed.png" | relative_url }}" alt="Measured supply voltage against motor speed. The points climb from 5 V at 633 RPM to 19 V at 1416 RPM, far above the lines for the design prediction and the physical limit without losses">
  </a>
  <figcaption>Voltage needed to reach each speed. Everything above the lines was lost in the windings, brushes and commutator instead of turning into speed</figcaption>
</figure>

## Gallery

<div class="gallery">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/dc-motor/rotor-winding.jpg" | relative_url }}">
      <img src="{{ "/assets/img/dc-motor/rotor-winding.jpg" | relative_url }}" alt="The hand-wound rotor, six coils labelled to track winding order">
    </a>
    <figcaption>The hand-wound rotor</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/dc-motor/shaping-back-iron-poles.jpg" | relative_url }}">
      <img src="{{ "/assets/img/dc-motor/shaping-back-iron-poles.jpg" | relative_url }}" alt="Shaping the back-iron pole pieces from steel pipe with an angle grinder">
    </a>
    <figcaption>Shaping the back-iron pole pieces from steel pipe</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/dc-motor/commutator-iteration-wear.jpg" | relative_url }}">
      <img src="{{ "/assets/img/dc-motor/commutator-iteration-wear.jpg" | relative_url }}" alt="An early 3D-printed commutator iteration showing thermal wear after testing">
    </a>
    <figcaption>An early 3D-printed commutator, worn by brush heat (it took four iterations)</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/dc-motor/brass-brush-assembly.jpg" | relative_url }}">
      <img src="{{ "/assets/img/dc-motor/brass-brush-assembly.jpg" | relative_url }}" alt="Initial brush assembly built from brass plates soldered to copper pipe supports">
    </a>
    <figcaption>The first brushes: brass plates on copper pipe supports</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/dc-motor/magnetic-flux-circuit.png" | relative_url }}">
      <img src="{{ "/assets/img/dc-motor/magnetic-flux-circuit.png" | relative_url }}" alt="Magnetic circuit diagram of the two-pole permanent magnet machine, with the flux path through the magnets, air gap, and back-iron, and the magnetic-circuit equations relating flux, magnetomotive force, and reluctance">
    </a>
    <figcaption>The magnetic circuit behind the design</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/dc-motor/simulated-run-up.png" | relative_url }}">
      <img src="{{ "/assets/img/dc-motor/simulated-run-up.png" | relative_url }}" alt="Simulated motor speed against time for air gaps of 1, 5.5 and 10 mm, settling at about 3360, 3930 and 4370 RPM, above the 2000 RPM limit">
    </a>
    <figcaption>Simulated run-up at 5.3 V: a wider air gap weakens the field, so the motor spins faster</figcaption>
  </figure>
</div>
