---
title: Robotic Arm and Computer Vision
description: A vision-guided pick-and-place robot arm, from QUT's Introduction to Robotics unit.
category: university
status: "Completed"
thumbnail: /assets/img/robotic-arm-and-computer-vision/workspace-overview.png
thumbnail_fit: contain
skills:
  - Robotics
  - Computer Vision
  - Image Processing
  - Python
---

## Project overview

An individual assignment from QUT's Introduction to Robotics unit: a robot arm that looks at a workspace of scattered coloured blocks, works out what each one is, and picks it up and places it on the right target, all from a single camera image with no pre-programmed positions. The finished pipeline ran end to end, placing every block, including stacking onto targets that already held one.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/robotic-arm-and-computer-vision/workspace-overview.png" | relative_url }}">
    <img src="{{ "/assets/img/robotic-arm-and-computer-vision/workspace-overview.png" | relative_url }}" alt="Camera view of the workspace: coloured blocks scattered on a card, with a calibration target printed in the centre">
  </a>
  <figcaption>Camera view of the workspace, blocks scattered around a printed calibration target</figcaption>
</figure>

## How it works

The image is processed to find each block and sort it by colour, and a classifier I wrote decides its shape by comparing several measures rather than trusting one. Four markers on the board let the program convert pixel positions into millimetres on the table. Each block is matched to its target, falling back to the closest sensible match if a classification isn't perfect, and an inverse kinematics solver drives the arm there in small straight-line steps, lifting each block clear before it moves.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/robotic-arm-and-computer-vision/detected-objects.png" | relative_url }}">
    <img src="{{ "/assets/img/robotic-arm-and-computer-vision/detected-objects.png" | relative_url }}" alt="The workspace image annotated with each detected object's colour, shape, and classification">
  </a>
  <figcaption>Every block identified by colour and shape, ready for pick-and-place</figcaption>
</figure>

## Gallery

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/robotic-arm-and-computer-vision/colour-masks.png" | relative_url }}">
    <img src="{{ "/assets/img/robotic-arm-and-computer-vision/colour-masks.png" | relative_url }}" alt="Binary masks isolating the red, green, and blue objects in the workspace">
  </a>
  <figcaption>Colour masks isolating each block</figcaption>
</figure>
