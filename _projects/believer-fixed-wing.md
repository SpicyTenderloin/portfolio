---
title: Believer Fixed Wing Drone
description: Long-range fixed-wing UAV I lead through QUT Aerospace Society, flight testing toward BVLOS observation missions.
category: club
status: "In progress"
thumbnail: /assets/img/believer-fixed-wing/Believer.jpg
skills:
  - PX4
  - UAV Systems
  - Flight Testing
  - Systems Engineering
  - RC Aircraft
  - 3D Printing
---

Believer is a long-range, V-tail, twin-motor fixed-wing UAV that I revived and lead through the QUT Aerospace Society (QUTAS). The goal is a platform for beyond-visual-line-of-sight observation work, such as shark spotting, ecosystem monitoring and agricultural surveying.

I inherited the airframe in late 2025 and rebuilt it around a Holybro Pixhawk 6X running PX4, with ExpressLRS control, RFD900x long-range telemetry, dual GPS, an airspeed sensor and a custom 6S Li-ion battery. I run the project end to end: the avionics, configuration, test planning, flight-log analysis and funding.

Believer flew its maiden flight in October 2026: almost 25 minutes across Manual, Stabilized, Position Hold and a full autonomous mission, with a successful in-flight PID auto-tune. Its second flight, an unplanned takeoff during a December launch dolly test, ended in a crash. It is now being repaired.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/Believer.jpg" | relative_url }}">
    <img src="{{ "/assets/img/believer-fixed-wing/Believer.jpg" | relative_url }}" alt="The Believer fixed-wing drone with ground control laptop and transmitter">
  </a>
  <figcaption>Believer with its ground control laptop and transmitter</figcaption>
</figure>

## How it works

The Pixhawk 6X sits at the centre of the avionics, wired to every sensor, radio and actuator through a documented interface control document. A 3D-printed bay holds the modules mechanically so any of them can be swapped, which matters because a companion computer and camera come next.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/icd-block-diagram-preview.png" | relative_url }}">
    <img src="{{ "/assets/img/believer-fixed-wing/icd-block-diagram-preview.png" | relative_url }}" alt="Believer ICD block diagram: the Pixhawk 6X at the centre, wired to the receiver, telemetry radio, GPS modules, airspeed sensor, servos and motors">
  </a>
  <figcaption>The avionics architecture from Believer's interface control document</figcaption>
</figure>

## Learning from the flight logs

Every test gets a written plan and a report built from the onboard logs. The maiden flight log showed that the aircraft rolls left under power: thrust yaws the nose left and the sideslip rolls it. Counter-rotating propellers didn't cure it, and the same tendency showed up again before the crash, so finding its cause is now the main gate before Believer flies again.

The hand launch left little margin above stall, so I designed a PVC launch dolly. Its first test showed it can carry the aircraft to takeoff; clean release and repeatability are still to be proven.

<div class="gallery">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/roll-tendency-maiden-flight.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/roll-tendency-maiden-flight.png" | relative_url }}" alt="Maiden flight log plot relating throttle, sideslip and roll, showing the left roll tendency under power">
    </a>
    <figcaption>Maiden flight log: power, sideslip and the left roll tendency</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/launch-dolly-render.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/launch-dolly-render.png" | relative_url }}" alt="Render of the PVC launch dolly designed to carry Believer to takeoff speed">
    </a>
    <figcaption>The launch dolly that replaced the hand launch</figcaption>
  </figure>
</div>

## Gallery

<div class="gallery">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/avionics-bay-current.jpg" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/avionics-bay-current.jpg" | relative_url }}" alt="The avionics bay inside the airframe, labelled: flight computer, long range modem, radio receiver and GPS">
    </a>
    <figcaption>The 3D-printed avionics bay, populated</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/external-antenna-and-sensor-mount.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/external-antenna-and-sensor-mount.png" | relative_url }}" alt="Rear view of the airframe with the external telemetry antenna mount and GPS mast">
    </a>
    <figcaption>A custom external antenna mount, keeping the telemetry antenna clear of the GPS</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/rfd900-gui-tool.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/rfd900-gui-tool.png" | relative_url }}" alt="RFDesign's configuration tool showing the RFD900 telemetry radio settings">
    </a>
    <figcaption>Tuning the RFD900x telemetry link</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/actuator-output-config.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/actuator-output-config.png" | relative_url }}" alt="PX4 actuator output configuration mapping six channels to the V-tail, ailerons and motors">
    </a>
    <figcaption>PX4 actuator mapping for the V-tail, ailerons and motors</figcaption>
  </figure>
</div>
