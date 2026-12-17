---
title: Believer Fixed Wing Drone
description: Long-range fixed-wing UAV I revived and lead through QUT Aerospace Society, from avionics integration to a successful maiden flight.
category: club
status: "In progress"
thumbnail: /assets/img/believer-fixed-wing/Believer.jpg
skills:
  - PX4
  - UAV Systems
  - Flight Testing
  - Systems Engineering
  - CAD
  - 3D Printing
---

Believer is a long-range, V-tail, twin-motor fixed-wing UAV that I revived and lead through the QUT Aerospace Society (QUTAS). The goal is a platform for beyond-visual-line-of-sight observation work, such as shark spotting, ecosystem monitoring and agricultural surveying.

I inherited the airframe in late 2025 with its original motors, servos and an older flight controller. Over 2026 I wrote the proposal and secured funding from the QUT EER school, matched by QUTAS, then designed and integrated a new avionics suite, tested the propulsion, modelled and printed every mount, and planned and analysed the flight tests. Believer flew its maiden flight in October 2026: almost 25 minutes, including a fully autonomous mission.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/Believer.jpg" | relative_url }}">
    <img src="{{ "/assets/img/believer-fixed-wing/Believer.jpg" | relative_url }}" alt="The Believer fixed-wing drone with ground control laptop and transmitter">
  </a>
  <figcaption>Believer with its ground control laptop and transmitter</figcaption>
</figure>

## The avionics suite

I replaced the original flight controller with a Holybro Pixhawk 6X running PX4 and built the system around it: ExpressLRS for control, an RFD900x modem for long-range telemetry, two GPS receivers (one RTK capable), an airspeed sensor, a digital power module and a dedicated servo supply. Every connection is recorded in an interface control document, and I configured and verified the whole system in PX4 and QGroundControl: sensor calibration, actuator mapping for the V-tail mix, flight modes, failsafes and a geofence.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/believer-avionics-diagram.svg" | relative_url }}">
    <img src="{{ "/assets/img/believer-fixed-wing/believer-avionics-diagram.svg" | relative_url }}" alt="Believer avionics block diagram: the Pixhawk 6X at the centre, wired to the DBR4 receiver, RFD900x modem, ZED-F9P and M8N GPS, MS4525DO airspeed sensor, servos and ESCs, powered from a 6S Li-ion pack through the PM03D and a dedicated servo UBEC">
  </a>
  <figcaption>Interface block diagram, with IDs from Believer's interface control document</figcaption>
</figure>

| ID | Interface | Type | Between | Detail |
|---|---|---|---|---|
| INT-01 | Power distribution | Power, I2C | 6S Li-ion, PM03D, UBEC | FC power and INA228 battery data; 5 V servo rail from a dedicated UBEC; 6S to the ESCs |
| INT-02a to f | Actuator outputs | PWM | FC MAIN 1 to 6 | V-tail servos, aileron servos and motor ESCs, one output each |
| INT-03 | RC control link | Serial | FC TELEM1, DBR4 | 460800 8N1, RC plus MAVLink |
| INT-04 | Telemetry link | Serial, 900 MHz RF | FC TELEM2, RFD900x, ground station | 57600 8N1, MAVLink to QGroundControl |
| INT-05 | GPS instance 1 | Serial | FC GPS2 port, ZED-F9P | u-blox, RTK capable |
| INT-06 | GPS instance 2 | Serial | FC GPS1 port, NEO-M8N | u-blox, blended with GPS 1 |
| INT-07 | Airspeed sensor | I2C | FC, MS4525DO | JST-GH 4-pin, address 0x28 |
| INT-08 | RC transmitter link | ExpressLRS RF | GX12, DBR4 | 2.4 GHz + 900 MHz, 100 Hz |

## Mounts designed in CAD

Nothing in the aircraft is glued in. I modelled each mount in Fusion and 3D printed it, so any module can be moved or swapped by reprinting a part, which matters with a companion computer and camera still to come. That covers the avionics bay, the GPS mast and an external telemetry antenna mount that keeps the antenna clear of the GPS.

<div class="gallery">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/avionics-bay-current.jpg" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/avionics-bay-current.jpg" | relative_url }}" alt="The avionics bay inside the airframe, labelled: flight computer, long range modem, radio receiver and GPS">
    </a>
    <figcaption>The printed avionics bay, populated</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/antenna-mount-cad-design.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/antenna-mount-cad-design.png" | relative_url }}" alt="CAD model of the custom antenna mount: a threaded bulkhead fitting on a mounting bracket">
    </a>
    <figcaption>The external antenna mount in CAD</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/external-antenna-and-sensor-mount.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/external-antenna-and-sensor-mount.png" | relative_url }}" alt="Rear view of the airframe with the external telemetry antenna and GPS mast fitted">
    </a>
    <figcaption>Fitted: antenna mount and GPS mast</figcaption>
  </figure>
</div>

## Learning from experienced pilots

I took Believer to two model aero clubs, BNEMAC and TMAC, for reviews with experienced members before it flew. They found an inverted V-tail, servos not using their full travel, motors that started unevenly, a servo supply too small for the load and a tail-heavy balance. I worked through each finding, including adding a dedicated 10 A servo supply, and BNEMAC became Believer's flying site, with one of its pilots flying the maiden flight while I ran the ground station.

## Propulsion testing

The club reviews also flagged the original T-Motor U5 KV400 motors as short on thrust, so I fitted higher-KV MN3110 motors and characterised them on a thrust stand, setting a throttle ceiling that kept each motor inside its current rating. When one MN3110 failed during bench testing, I put the original U5 on the same stand with a 12 inch propeller. It gave more thrust per amp than the MN3110 at every point and about 1.9 kgf at full throttle well inside its rating, so the U5s went back in.

A custom 6S4P Li-ion pack replaced the LiPo, which also moved the balance point forward and removed the need for about 350 g of nose ballast.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/thrust-u5-vs-mn3110.png" | relative_url }}">
    <img src="{{ "/assets/img/believer-fixed-wing/thrust-u5-vs-mn3110.png" | relative_url }}" alt="Thrust stand plot of thrust against current for the U5 KV400 and MN3110 KV700 motors on the same propeller">
  </a>
  <figcaption>Thrust stand results: the U5 KV400 gives more thrust per amp than the MN3110</figcaption>
</figure>

## The maiden flight

I wrote a phased test plan for the first flight, from basic airworthiness through cruise, glide and stall checks to auto-tune and an autonomous mission. On 11 October 2026 Believer flew for 24 minutes 47 seconds at BNEMAC, across Manual, Acro, Stabilized, Position Hold and Mission modes, and landed without damage.

From the onboard logs:

- The autonomous mission flew its planned waypoints with no failsafe or rejection, holding altitude to 1.3 m RMS.
- PX4's in-flight PID auto-tune succeeded, and rate tracking improved afterwards.
- It used about 30% of the battery (3.9 Ah) and stayed below the 120 m geofence ceiling.

The analysis also gave the next steps: the hand launch left little margin above stall, the aircraft rolled more readily one way than the other, and the right motor had a worn bearing.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/mission-planned-vs-actual.jpg" | relative_url }}">
    <img src="{{ "/assets/img/believer-fixed-wing/mission-planned-vs-actual.jpg" | relative_url }}" alt="Aerial map of the BNEMAC field comparing the planned mission waypoints with the track Believer flew in Mission mode, coloured by altitude">
  </a>
  <figcaption>Planned mission against the track flown in Mission mode</figcaption>
</figure>

## A launch dolly to replace the hand launch

To get rid of the marginal hand launch, I wrote requirements for and designed a PVC launch dolly with printed fittings. The aircraft sits on angled wing trays and pushes the dolly down a grass runway under its own thrust, then lifts off and leaves it behind. Its first trial carried the aircraft through to takeoff; a clean, repeatable release is the next thing to prove.

<div class="gallery">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/launch-dolly-render.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/launch-dolly-render.png" | relative_url }}" alt="Render of the PVC launch dolly">
    </a>
    <figcaption>The launch dolly, modelled in Fusion</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/launch-dolly-conops.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/launch-dolly-conops.png" | relative_url }}" alt="Launch dolly concept of operations: set-up, ground roll, tail rise, lift-off and separation">
    </a>
    <figcaption>How the launch works, from ground roll to separation</figcaption>
  </figure>
</div>

## Gallery

<div class="gallery">
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/avionics-bay-initial-design.jpg" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/avionics-bay-initial-design.jpg" | relative_url }}" alt="An early avionics mounting layout on a flat bracket, before installation in the airframe">
    </a>
    <figcaption>An early mounting layout, worked out on the bench</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/rfd900-gui-tool.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/rfd900-gui-tool.png" | relative_url }}" alt="RFDesign's configuration tool showing the RFD900 telemetry radio settings">
    </a>
    <figcaption>Configuring the RFD900x telemetry link</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/actuator-output-config.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/actuator-output-config.png" | relative_url }}" alt="PX4 actuator output configuration mapping six channels to the V-tail, ailerons and motors">
    </a>
    <figcaption>PX4 actuator mapping for the V-tail, ailerons and motors</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/believer-fixed-wing/early-ground-test-qgc.png" | relative_url }}">
      <img src="{{ "/assets/img/believer-fixed-wing/early-ground-test-qgc.png" | relative_url }}" alt="QGroundControl map view during an early ground test with GPS position acquired">
    </a>
    <figcaption>Early ground test in QGroundControl</figcaption>
  </figure>
</div>
