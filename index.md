---
layout: default
---

{% comment %} Each download button shows once its PDF is in assets/files. Check it for private details first. {% endcomment %}
{% assign cv = site.static_files | where: "path", "/assets/files/julian-williams-cv.pdf" | first %}
{% assign transcript = site.static_files | where: "path", "/assets/files/julian-williams-academic-transcript.pdf" | first %}
<section class="hero">
  <div>
    <h1>{{ site.description }}</h1>
    {% if site.current_role %}<p class="hero-now">{{ site.current_role }}</p>{% endif %}
    <p class="hero-buttons">
      <a class="button button-main" href="{{ "/projects/" | relative_url }}">See my projects</a>
      {% if cv %}<a class="button" href="{{ cv.path | relative_url }}" download>Download CV</a>{% endif %}
      {% if transcript %}<a class="button" href="{{ transcript.path | relative_url }}" download>Download academic transcript</a>{% endif %}
    </p>
    <p class="hero-links">
      <a href="mailto:julianpwilliams07@gmail.com">Email</a>
      <a href="https://linkedin.com/in/jpw444">LinkedIn</a>
      <a href="https://github.com/SpicyTenderloin">GitHub</a>
    </p>
  </div>
  <img src="{{ "/assets/img/headshot.jpg" | relative_url }}" alt="Julian Williams" class="headshot">
</section>

<section class="about">
  <h2>About Me</h2>
  <div class="about-text">
    <p>I'm a motorcycle mechanic by trade, now studying engineering at Queensland University of Technology in Brisbane.</p>
    <p>As a mechanic, I loved working with my hands and particularly enjoyed the challenge of fault-finding. As I progressed through my apprenticeship, I found myself wanting to delve deeper into the mathematics and physics behind the systems I worked on. That desire for a more fundamental understanding was a large part of what drew me to engineering.</p>
    <p>My lifelong fascination with aviation made QUT's Electrical and Aerospace Engineering major a natural choice. Along the way, I discovered a love of electrical engineering and chose to specialise in radio frequency (RF) engineering and control systems.</p>
    <p>I'm particularly fascinated by electromagnetism, both for its mathematical elegance and the extraordinary range of physical phenomena it describes. I find it remarkable that the same four equations underpin everything from the operation of an electric motor to wireless communication and the very nature of light itself.</p>
    <p>I have a similar appreciation for signal processing. One of the things I've particularly enjoyed throughout my degree is discovering how mathematical concepts I first encountered in telecommunications lend themselves to seemingly unrelated problems in image processing. More recently, this has sparked an interest in computer vision and how convolutional neural networks learn to recognise features and patterns in images.</p>
    <p>For my honours project with RFDesign, I'm designing a 900 MHz power amplifier and investigating how impedance matching networks can improve its efficiency.</p>
    <p>Alongside my studies, I lead the QUT Aerospace Society's UAS program, where I mentor fellow students and oversee the development, integration and flight testing of unmanned aircraft. It's also where many of my interests in electronics, telecommunications, control systems and aviation come together.</p>
    <p>I'm also increasingly interested in where AI fits into everyday engineering practice. Across both my research and project work, I've been experimenting with ways to use AI to accelerate my work while ensuring that others can follow my reasoning, reproduce my results and pick up where I left off.</p>
    <p>Outside of university, I build and fly FPV drones and fixed-wing aircraft, tinker with motorcycles, and find increasingly elaborate ways to turn my interests into engineering projects.</p>
  </div>
</section>
