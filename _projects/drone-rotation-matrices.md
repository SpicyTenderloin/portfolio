---
title: Drone Rotation Matrices
description: An interactive 3D drone that shows how yaw, pitch and roll become rotation matrices. Runs live on its project page.
category: personal
status: "Completed"
thumbnail: /assets/img/drone-rotation-matrices/app-overview.png
skills:
  - Mathematics
  - UAV Systems
  - User Interface Design
  - AI-Assisted Workflow
---

A drone measures its motion relative to its own body axes (forward, right and down), while navigation uses a fixed reference frame of north, east and down. Rotation matrices provide the mathematical link between these two coordinate systems. I had this interactive tool developed as a study aid to help visualise these transformations.

Rotate the drone, enter a vector and see how the rotation matrices and transformed vectors update in real time. The tool uses intrinsic Z-Y-X Euler angles, applying yaw, pitch and roll sequentially about the drone's evolving body axes.

<div class="app-embed site-themed">
  <iframe src="{{ "/apps/drone-rotation-matrices/" | relative_url }}" title="Drone Rotation Matrices, live app" allow="fullscreen" allowfullscreen></iframe>
</div>

## How it was made

I directed the design and tested it as a learner, and Claude wrote the code. Along the way I turned down a second drone's-eye view and a section of written-out arithmetic.

It is a single web page with no 3D library. The drone is a simplified [Sunchaser]({{ "/projects/5-inch-fpv-quads/" | relative_url }}), my 5-inch quad, sized from its CAD model and drawn as SVG using the same matrices that are shown beside it.
