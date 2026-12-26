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
      <a href="mailto:julianpwilliams07@gmail.com"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6.5 9 6.5 9-6.5"/></svg>Email</a>
      <a href="https://linkedin.com/in/jpw444"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>LinkedIn</a>
      <a href="https://github.com/SpicyTenderloin"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.08 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"/></svg>GitHub</a>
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
