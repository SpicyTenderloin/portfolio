---
layout: project
title: Understand Kinematic Motion Controllers
browser_title: Pose Control | Understand Kinematic Motion Controllers
permalink: /projects/robot-point-control/pose-control/
pose_control: true
status: "Completed"
---

{% include controller-nav.html %}

Pose Control gives the robot a final heading as well as a destination. Drag the blue arrow and replay the same run to see how the approach changes.

The controller uses β to compare the bearing to the target with the desired heading. Once the robot is within the position tolerance, it turns in place until its own heading is within tolerance too.

<div class="app-embed site-themed">
  <iframe src="{{ "/apps/robot-point-control/" | relative_url }}?mode=pose" title="Pose Control simulator" allow="fullscreen" allowfullscreen></iframe>
</div>
