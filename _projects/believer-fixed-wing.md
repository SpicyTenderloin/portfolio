---
title: Believer Fixed Wing Drone
description: Long-range fixed-wing UAV I revived and lead through QUT Aerospace Society, from avionics integration to a successful maiden flight.
category: club
status: "In progress"
thumbnail: /assets/img/believer-fixed-wing/believer-livery.jpg
skills:
  - PX4
  - UAV Systems
  - Flight Testing
  - Systems Engineering
  - CAD
  - 3D Printing
---

Believer is a long-range, V-tail, twin-motor UAV that I revived and lead through the QUT Aerospace Society (QUTAS), as a platform for beyond-visual-line-of-sight observation work such as shark spotting and ecosystem monitoring. I rebuilt it around a new avionics suite and took it from an inherited airframe to a 25-minute maiden flight that included a fully autonomous mission.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/believer-livery.jpg" | relative_url }}">
    <img src="{{ "/assets/img/believer-fixed-wing/believer-livery.jpg" | relative_url }}" alt="Concept art of Believer in its QUTAS livery, flying over red outback country at sunset">
  </a>
  <figcaption>Concept art: Believer in its QUTAS livery</figcaption>
</figure>

## The maiden flight

I wrote a phased test plan that built from basic airworthiness through cruise, glide and stall checks to auto-tune and an autonomous mission. A BNEMAC pilot flew while I ran the ground station, and Believer landed without damage after almost 25 minutes in the air.

<div class="gallery gallery-three">
  <figure>
    <video controls muted playsinline preload="metadata" src="{{ "/assets/video/believer-fixed-wing/maiden-flight-launch.mp4" | relative_url }}"></video>
    <figcaption>Launch</figcaption>
  </figure>
  <figure>
    <video controls muted playsinline preload="metadata" src="{{ "/assets/video/believer-fixed-wing/maiden-flight-launch-ground-view.mp4" | relative_url }}"></video>
    <figcaption>Launch, from the ground</figcaption>
  </figure>
  <figure>
    <video controls muted playsinline preload="metadata" src="{{ "/assets/video/believer-fixed-wing/maiden-flight-landing.mp4" | relative_url }}"></video>
    <figcaption>Landing</figcaption>
  </figure>
</div>

From the onboard logs:

- **Autonomous mission:** flew its planned waypoints with no failsafe, holding altitude to 1.3 m RMS.
- **Auto-tune:** PX4's in-flight PID tune succeeded and rate tracking improved.
- **Energy:** used about 30% of the battery, stayed under the 120 m geofence ceiling.
- **Next steps found:** a marginal hand launch, uneven roll response and a worn motor bearing.

<figure class="figure-narrow">
  <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/mission-planned-vs-actual.jpg" | relative_url }}">
    <img src="{{ "/assets/img/believer-fixed-wing/mission-planned-vs-actual.jpg" | relative_url }}" alt="Aerial map of the BNEMAC field comparing the planned mission waypoints with the track Believer flew in Mission mode, coloured by altitude">
  </a>
  <figcaption>Planned mission against the track flown in Mission mode</figcaption>
</figure>

## How it's built

I replaced the original flight controller with a Pixhawk 6X running PX4 and designed the system around it: ExpressLRS control, RFD900x long-range telemetry, dual GPS, an airspeed sensor, digital battery monitoring and a dedicated servo supply. I documented every connection in an interface control document and configured the system in QGroundControl, including the V-tail mixing, flight modes, failsafes and geofence.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/believer-avionics-diagram.svg" | relative_url }}">
    <img src="{{ "/assets/img/believer-fixed-wing/believer-avionics-diagram.svg" | relative_url }}" alt="Believer avionics block diagram: the Pixhawk 6X at the centre, wired to the DBR4 receiver, RFD900x modem, ZED-F9P and M8N GPS, MS4525DO airspeed sensor, servos and ESCs, powered from a 6S Li-ion pack through the PM03D and a dedicated servo UBEC">
  </a>
  <figcaption>Interface block diagram, with IDs from Believer's interface control document</figcaption>
</figure>

## Key decisions

### Testing the propulsion

I tested the motors on a dedicated thrust stand to characterise their thrust curve and current draw. I tried two different motors and several propeller sizes and pitches before finding a combination that gave enough thrust.

<div class="gallery" style="--tile: 7 / 5">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/thrust-stand-jig.jpg" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/thrust-stand-jig.jpg" | relative_url }}" alt="MN3110 motor and propeller on an RCbenchmark thrust stand clamped to a table edge, with the stand's control box and laptop behind" style="object-position: 50% 62%">
    </a>
    <figcaption>The test jig: an RCbenchmark thrust stand clamped to a table</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/mn3110-static-thrust.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/mn3110-static-thrust.png" | relative_url }}" alt="Thrust stand plot of static thrust against ESC command for the MN3110 KV700 with 11x7 and 12x6 propellers">
    </a>
    <figcaption>MN3110 static thrust against throttle: the 12x6 gives more thrust at every setting</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/mn3110-motor-current.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/mn3110-motor-current.png" | relative_url }}" alt="Thrust stand plot of motor current against ESC command for the MN3110 KV700 with 11x7 and 12x6 propellers">
    </a>
    <figcaption>MN3110 current draw against throttle, 11x7 and 12x6 propellers</figcaption>
  </figure>
  <figure class="plot plot-dark">
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/mn3110-thrust-efficiency.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/mn3110-thrust-efficiency.png" | relative_url }}" alt="Thrust stand plot of thrust per watt against ESC command for the MN3110 KV700 with 11x7 and 12x6 propellers">
    </a>
    <figcaption>Thrust per watt against throttle: the 12x6 is slightly more efficient, peaking at low throttle</figcaption>
  </figure>
</div>

### Printed mounts, so the avionics can keep changing

Nothing is glued in. I modelled every mount in Fusion and 3D printed it, including the avionics bay, GPS mast and an external antenna mount that keeps the telemetry antenna clear of the GPS. Any module can be moved or swapped by reprinting a part, ready for a companion computer and camera.


Click a mount to rotate and zoom it in 3D; the links below each one download its STL files.

<div class="gallery gallery-three">
  <figure>
    <a href="#" data-model="{{ "/assets/models/believer-fixed-wing/avionics-bay-v4/" | relative_url }}" data-title="Avionics bay plate">
      <img src="{{ "/assets/img/believer-fixed-wing/cad-avionics-bay-v3.png" | relative_url }}" alt="Render of the avionics bay plate: the 142 x 148 mm plate that carries the flight controller, modem, receiver and GPS">
    </a>
    <figcaption>Avionics bay plate: the 142 x 148 mm plate that carries the flight controller, modem, receiver and GPS (<a href="{{ "/assets/files/believer-fixed-wing/avionics-bay-v4.zip" | relative_url }}" download>STL</a>)</figcaption>
  </figure>
  <figure>
    <a href="#" data-model="{{ "/assets/models/believer-fixed-wing/power-distribution-mount/" | relative_url }}" data-title="Power distribution mount">
      <img src="{{ "/assets/img/believer-fixed-wing/cad-power-distribution-mount-v3.png" | relative_url }}" alt="Render of the power distribution mount: a PM03D tier over a Raspberry Pi 4 tier, ready for a companion computer">
    </a>
    <figcaption>Power distribution mount: a PM03D tier over a Raspberry Pi 4 tier, ready for a companion computer (<a href="{{ "/assets/files/believer-fixed-wing/power-distribution-mount.zip" | relative_url }}" download>STL</a>)</figcaption>
  </figure>
  <figure>
    <a href="#" data-model="{{ "/assets/models/believer-fixed-wing/power-board-cover/" | relative_url }}" data-title="Power board cover">
      <img src="{{ "/assets/img/believer-fixed-wing/cad-power-board-cover-v3.png" | relative_url }}" alt="Render of the power board cover: a cover for the power board">
    </a>
    <figcaption>Power board cover: a cover for the power board (<a href="{{ "/assets/files/believer-fixed-wing/power-board-cover.zip" | relative_url }}" download>STL</a>)</figcaption>
  </figure>
  <figure>
    <a href="#" data-model="{{ "/assets/models/believer-fixed-wing/antenna-mount/" | relative_url }}" data-title="Telemetry antenna mount">
      <img src="{{ "/assets/img/believer-fixed-wing/cad-antenna-mount-v3.png" | relative_url }}" alt="Render of the telemetry antenna mount: a threaded bulkhead that holds the antenna outside the fuselage">
    </a>
    <figcaption>Telemetry antenna mount: a threaded bulkhead that holds the antenna outside the fuselage (<a href="{{ "/assets/files/believer-fixed-wing/antenna-mount.zip" | relative_url }}" download>STL</a>)</figcaption>
  </figure>
  <figure>
    <a href="#" data-model="{{ "/assets/models/believer-fixed-wing/gps-antenna-mount/" | relative_url }}" data-title="GPS antenna mount">
      <img src="{{ "/assets/img/believer-fixed-wing/cad-gps-antenna-mount-v3.png" | relative_url }}" alt="Render of the gps antenna mount: a taller version that raises the GPS antenna">
    </a>
    <figcaption>GPS antenna mount: a taller version that raises the GPS antenna (<a href="{{ "/assets/files/believer-fixed-wing/gps-antenna-mount.zip" | relative_url }}" download>STL</a>)</figcaption>
  </figure>
  <figure>
    <a href="#" data-model="{{ "/assets/models/believer-fixed-wing/motor-mount/" | relative_url }}" data-title="Motor mount">
      <img src="{{ "/assets/img/believer-fixed-wing/cad-motor-mount-v3.png" | relative_url }}" alt="Render of the motor mount: printed in PETG for the wing motors">
    </a>
    <figcaption>Motor mount: printed in PETG for the wing motors (<a href="{{ "/assets/files/believer-fixed-wing/motor-mount.zip" | relative_url }}" download>STL</a>)</figcaption>
  </figure>
</div>

<div class="download-row">
  <a class="download-all" href="{{ "/assets/files/believer-fixed-wing/believer-mounts-all.zip" | relative_url }}" download>Download all mounts (STL)</a>
</div>

### A launch dolly to replace the hand launch

The flight logs showed the hand launch left little margin above stall, so I wrote requirements for and designed a PVC launch dolly with printed fittings. The aircraft pushes it down a grass runway under its own thrust, lifts off and leaves it behind. Its first trial carried Believer through to takeoff; a clean, repeatable release is next.

<figure>
  <a href="#" data-model="{{ "/assets/models/believer-fixed-wing/launch-dolly/" | relative_url }}" data-title="Launch dolly" data-ground>
    <img src="{{ "/assets/img/believer-fixed-wing/launch-dolly-render-v2.png" | relative_url }}" alt="Render of the PVC launch dolly">
  </a>
  <figcaption>The launch dolly, modelled in Fusion (click to rotate it in 3D)</figcaption>
</figure>

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/launch-dolly-conops.png" | relative_url }}">
    <img src="{{ "/assets/img/believer-fixed-wing/launch-dolly-conops.png" | relative_url }}" alt="Launch dolly concept of operations: set-up, ground roll, tail rise, lift-off and separation">
  </a>
  <figcaption>Concept of operations, from set-up to separation</figcaption>
</figure>

<div class="download-row">
  <a class="download-all" href="{{ "/assets/files/believer-fixed-wing/launch-dolly-all.zip" | relative_url }}" download>Download all dolly parts (STL)</a>
</div>

### A livery in the QUTAS colours

I designed a decal set in the society's navy and orange so Believer reads as a QUTAS aircraft at the field and in photos: wingtip roundels, a "QA BLV" side identification, tail flashes and CG marks. Each decal is sized from measurements of the airframe, with a 1:1 paper template to test-fit the tail flash before printing. The roundels and side identification are printed and applied, and the mockup sets out the rest of the set.

<div class="gallery" style="--tile: 4 / 3">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/livery-applied.jpg" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/livery-applied.jpg" | relative_url }}" alt="Believer on a deck table with its orange and navy decals applied, sitting on the launch dolly">
    </a>
    <figcaption>The decals applied, with Believer on its launch dolly</figcaption>
  </figure>
  <figure class="plot">
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/livery-mockup.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/livery-mockup.png" | relative_url }}" alt="Livery mockup showing top, underside and side views with every numbered decal position">
    </a>
    <figcaption>Livery mockup: where every decal goes</figcaption>
  </figure>
</div>

## Gallery

<div class="gallery gallery-showcase">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/Believer.jpg" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/Believer.jpg" | relative_url }}" alt="The Believer fixed-wing drone with ground control laptop and transmitter">
    </a>
    <figcaption>Believer with its ground control laptop and transmitter</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/avionics-bay-initial-design.jpg" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/avionics-bay-initial-design.jpg" | relative_url }}" alt="The early avionics suite on a Matek flight controller, with the RFD900 modem and GPS on a flat bracket">
    </a>
    <figcaption>Early avionics suite, before adopting the Pixhawk 6X and PX4</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/actuator-output-config.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/actuator-output-config.png" | relative_url }}" alt="PX4 actuator output configuration mapping six channels to the V-tail, ailerons and motors">
    </a>
    <figcaption>PX4 actuator mapping for the V-tail mix</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/rfd900-gui-tool.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/rfd900-gui-tool.png" | relative_url }}" alt="RFDesign's configuration tool showing the RFD900 telemetry radio settings">
    </a>
    <figcaption>Configuring the RFD900x telemetry link</figcaption>
  </figure>
</div>

<script type="module" src="{{ "/assets/js/model-modal.js" | relative_url }}?v=5"></script>
