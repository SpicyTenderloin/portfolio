---
title: Robot Point Control
description: An interactive robot simulator that shows how speed and turn rate change as the robot approaches a target.
category: personal
status: "Completed"
thumbnail: /assets/img/robot-point-control/trajectory.svg
skills:
  - Robotics
  - Control Systems
  - Mathematics
  - User Interface Design
---

I had this simulator developed to show how a mobile robot steers towards a target. You can follow the robot's path one step at a time and see how the controller calculates its speed and turn rate.

Try pointing the robot away from the target. It starts in reverse while it turns, then drives forwards once the target is in front of it. At each step, the simulator uses the forward Euler method to calculate the robot's next position and heading.

<div class="app-embed site-themed">
  <iframe src="{{ "/apps/robot-point-control/" | relative_url }}" title="Robot Point Control, live simulator" allow="fullscreen" allowfullscreen></iframe>
</div>
