---
title: Semantic Image Segmentation Software
description: Classical and machine-learning image segmentation compared head to head, from QUT's Digital Signals and Image Processing unit.
category: university
status: "Completed"
thumbnail: /assets/img/semantic-image-segmentation-software/sun-best-case.jpg
thumbnail_fit: contain
skills:
  - Image Processing
  - Computer Vision
  - Python
  - Critical Thinking
---

## Project overview

A small-team project from QUT's Digital Signals and Image Processing unit: build two very different approaches to splitting an image into its regions, a classical edge-based method and a machine-learning model, and compare them on the SUN RGB-D and NYU Depth v2 benchmark datasets. I built the classical pipeline and the scoring (IoU, Dice and pixel accuracy) used to evaluate every method; a teammate built the machine-learning model. Without any training data, the classical method reached about 70% pixel accuracy and an average IoU of about 0.65 to 0.68.

## How it works

The classical pipeline cleans up each image so real boundaries stand out and false ones fade, finds edges with thresholds that adapt to each image rather than one fixed setting, and closes those edges into enclosed regions.

## When the score disagrees with the picture

Looking at individual scenes, not just the averages, showed that the lowest-scoring result was actually segmented better than the highest-scoring one. The benchmark's own labels were coarse for that scene, so the prediction lost marks for finding real detail.

<div class="gallery">
  <figure class="wide">
    <a class="lightbox-trigger" href="{{ "/assets/img/semantic-image-segmentation-software/sun-worst-case.jpg" | relative_url }}">
      <img src="{{ "/assets/img/semantic-image-segmentation-software/sun-worst-case.jpg" | relative_url }}" alt="Lowest-IoU scene: the prediction actually captures more real detail than the coarse ground truth labels do">
    </a>
    <figcaption>Lowest IoU score, despite capturing more real detail than the coarse labels</figcaption>
  </figure>
  <figure class="wide">
    <a class="lightbox-trigger" href="{{ "/assets/img/semantic-image-segmentation-software/sun-best-case.jpg" | relative_url }}">
      <img src="{{ "/assets/img/semantic-image-segmentation-software/sun-best-case.jpg" | relative_url }}" alt="Highest-IoU scene, despite some real boundaries being missed by the edge detector">
    </a>
    <figcaption>Highest IoU score, despite some real boundaries being missed</figcaption>
  </figure>
</div>
