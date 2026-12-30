---
title: Understand Kinematic Motion Controllers
description: Compare how a mobile robot reaches a point and how its path changes when it also needs to face a particular direction.
category: personal
status: "Completed"
thumbnail: /assets/img/robot-point-control/trajectory.svg
skills:
  - Robotics
  - Control Systems
  - Mathematics
  - User Interface Design
---

{% include controller-nav.html %}

I had this simulator developed to show how a mobile robot steers towards a target. In Point Control, the robot can finish facing any direction. Step through its path to see how the controller calculates speed and turn rate.

Try pointing the robot away from the target. It starts in reverse while it turns, then drives forwards once the target is in front of it.

<div class="app-embed site-themed">
  <iframe src="{{ "/apps/robot-point-control/" | relative_url }}" title="Point Control simulator" allow="fullscreen" allowfullscreen></iframe>
</div>
