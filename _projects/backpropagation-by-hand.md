---
title: Backpropagation by Hand
description: A hand-worked numerical example of backpropagation through a small neural network, done to understand the mechanics behind how CNNs learn.
category: personal
status: "Completed"
thumbnail: /assets/img/backpropagation-by-hand/network-architecture-diagram.png
thumbnail_fit: contain
skills:
  - Machine Learning
  - Mathematics
---

To understand how convolutional neural networks actually learn, I worked through backpropagation by hand on a small network instead of taking a framework's automatic gradients on faith. Every term in the chain rule ends up tied to a real number, which is what made the same mechanism make sense later in a CNN's convolutional layers.

The network has four inputs, one hidden layer of three neurons and two outputs. The worked example goes through the forward pass and the loss, then applies the chain rule layer by layer to get the gradient for every weight and bias, and finishes with the updated weights after one step of gradient descent.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/backpropagation-by-hand/network-architecture-diagram.png" | relative_url }}">
    <img src="{{ "/assets/img/backpropagation-by-hand/network-architecture-diagram.png" | relative_url }}" alt="Diagram of the small fully-connected network used for the worked example: a 4-element input, a 3-neuron hidden layer, and a 2-element output">
  </a>
  <figcaption>The small network used for the worked example: 4 inputs, one 3-neuron hidden layer, 2 outputs</figcaption>
</figure>

<div class="pdf-embed">
  <iframe src="{{ "/assets/pdf/backpropagation-by-hand/backprop-example-1-hidden-layer.pdf" | relative_url }}" title="Backpropagation by hand: forward pass and backpropagation derivation"></iframe>
</div>
<p class="pdf-embed-caption">Can't see the PDF? <a href="{{ "/assets/pdf/backpropagation-by-hand/backprop-example-1-hidden-layer.pdf" | relative_url }}">Open it directly</a>.</p>

