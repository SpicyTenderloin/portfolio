---
title: Backpropagation by Hand
description: I calculated how one training example changes all 18 weights and five biases in a small neural network.
category: personal
status: "Completed"
thumbnail: /assets/img/backpropagation-by-hand/network-architecture-diagram.svg
thumbnail_fit: contain
skills:
  - Machine Learning
  - Mathematics
---

I wanted to understand how convolutional neural networks learn, so I worked through a smaller, fully connected network by hand. I used the chain rule to calculate how each of its 18 weights and five biases affected the prediction error.

<figure class="figure-narrow">
  <a class="lightbox-trigger" href="{{ page.thumbnail | relative_url }}">
    <img src="{{ page.thumbnail | relative_url }}" alt="Four inputs connect to three hidden neurons. Each hidden neuron connects to both outputs.">
  </a>
</figure>

After one step of gradient descent, both outputs moved closer to their targets. The mean squared error for this example fell from 0.21803 to 0.21279.

{% assign notes = "/assets/pdf/backpropagation-by-hand/backpropagation-by-hand.pdf" | relative_url %}
<div class="pdf-embed">
  <iframe src="{{ notes }}" title="Backpropagation by Hand, worked example"></iframe>
</div>
<p><a href="{{ notes }}">Open the typeset example (PDF)</a></p>
<p><a href="{{ "/assets/pdf/backpropagation-by-hand/backprop-example-1-hidden-layer.pdf" | relative_url }}">View the original handwritten notes (PDF)</a></p>

