---
title: Search and Rescue UAS
description: A nine-person team's autonomous unmanned aircraft system for search and rescue, built over two semesters.
category: university
status: "Completed"
thumbnail: /assets/img/search-and-rescue-uas/team-photo.jpg
skills:
  - Path Planning
  - Autonomous Systems
  - ROS
  - Python
  - Systems Engineering
  - UAV Systems
---

## Project overview

A two-semester university project in which a nine-person team built a multirotor that searches an area for a missing person, recognises them with an onboard camera and flies an EpiPen to them, with no pilot once the mission starts. The final demonstration flew the whole mission autonomously: takeoff, an obstacle-avoiding search pattern, detection, and the delivery.

I worked on the Autopilot and Navigation subsystem, connecting the Pixhawk flight controller to the Raspberry Pi companion computer over MAVLink and getting the aircraft to follow the mission plan on its own. I came in with little ROS or Linux experience, so I broke the subsystem into small, testable steps (calibrate the Pixhawk, prove the Pi could talk to it, then build up to autonomous flight), which got me up to speed without slowing the team down.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/search-and-rescue-uas/team-photo.jpg" | relative_url }}">
    <img src="{{ "/assets/img/search-and-rescue-uas/team-photo.jpg" | relative_url }}" alt="The nine-person team, with the aircraft">
  </a>
  <figcaption>The team and the aircraft</figcaption>
</figure>

## How it worked

The Pixhawk handled flight control. The Pi ran ROS and the mission logic, took images from an OAK-D depth camera for a teammate's YOLOv5 person detector, kept an occupancy grid for avoiding obstacles, and streamed the mission state to a ground station so the team could watch a flight with nobody on the sticks.

<figure class="figure-tall">
  <a class="lightbox-trigger" href="{{ "/assets/img/search-and-rescue-uas/drone-closeup.jpg" | relative_url }}">
    <img src="{{ "/assets/img/search-and-rescue-uas/drone-closeup.jpg" | relative_url }}" alt="Close-up of the aircraft on the bench, with its companion computer, flight controller, and connectors visible">
  </a>
  <figcaption>The aircraft, with the Raspberry Pi and Pixhawk on the frame</figcaption>
</figure>

## Planning the search

A camera only sees a strip of ground at a time, so a hand-drawn flight path can easily leave gaps. I wrote a Python planner that spaces the passes from the camera's footprint at the planned altitude and a set overlap, so the whole area is covered, and builds the takeoff and return legs into the same plan.

<figure class="figure-tall" style="--tall: 700px">
  <a class="lightbox-trigger" href="{{ "/assets/img/search-and-rescue-uas/search-pattern.png" | relative_url }}">
    <img src="{{ "/assets/img/search-and-rescue-uas/search-pattern.png" | relative_url }}" alt="Top-down plot of the generated search pattern: five passes with overlapping camera footprints covering the whole search area, starting and finishing at the same point">
  </a>
  <figcaption>The generated search pattern: overlapping camera footprints with no gaps</figcaption>
</figure>

## Gallery

<div class="gallery" style="--tile: 16 / 10">
  <figure class="wide">
    <a class="lightbox-trigger" href="{{ "/assets/img/search-and-rescue-uas/gcs-visualisation.jpg" | relative_url }}">
      <img src="{{ "/assets/img/search-and-rescue-uas/gcs-visualisation.jpg" | relative_url }}" alt="RViz showing the detected target and occupancy grid with a planned path, next to a tmux session SSH'd into the onboard Pi showing live ROS logs">
    </a>
    <figcaption>A live test: the detected target and a planned path around obstacles in RViz, with ROS logs from the onboard Pi</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/search-and-rescue-uas/gcs-terminal.jpg" | relative_url }}">
      <img src="{{ "/assets/img/search-and-rescue-uas/gcs-terminal.jpg" | relative_url }}" alt="Ground control station terminal showing live ROS topic data during a test flight">
    </a>
    <figcaption>The ground station terminal during the same test</figcaption>
  </figure>
  <figure>
    <a class="lightbox-trigger" href="{{ "/assets/img/search-and-rescue-uas/aircraft-hardware.jpg" | relative_url }}">
      <img src="{{ "/assets/img/search-and-rescue-uas/aircraft-hardware.jpg" | relative_url }}" alt="The quadcopter on the test bench, showing the flight controller and companion computer mounted on the frame">
    </a>
    <figcaption>The aircraft on the test bench</figcaption>
  </figure>
</div>
