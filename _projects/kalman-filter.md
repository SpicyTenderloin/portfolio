---
title: Kalman Filter
description: See how a Kalman filter combines a motion model with noisy sensor readings to estimate position and velocity.
category: personal
status: "Completed"
thumbnail: /assets/img/kalman-filter/fusion.svg
favicon: /assets/img/kalman-filter/icon.svg
skills:
  - Kalman Filtering
  - State-Space Modelling
  - Mathematics
  - User Interface Design
---

I wanted to see how a Kalman filter decides how much to trust each sensor. This simulator lets you step through a prediction and see how each new set of readings changes the estimate.

Try the warehouse cart in Examples and choose Two position sensors. The laser and camera disagree about where the cart is. In Fusion, the narrower blue curve shows how much more certain the filter is after using both readings.

<div class="app-embed site-themed">
  <iframe src="{{ "/apps/kalman-filter/" | relative_url }}" title="Interactive Kalman filter simulator" allow="fullscreen" allowfullscreen></iframe>
</div>
