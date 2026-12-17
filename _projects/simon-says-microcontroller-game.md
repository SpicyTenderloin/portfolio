---
title: Simon Says Microcontroller Game
description: An embedded implementation of the Simon memory game, from QUT's Microprocessors and Digital Systems unit.
category: university
status: "Completed"
thumbnail: /assets/img/simon-says-microcontroller-game/quty-board-photo.webp
skills:
  - Embedded C
  - Microcontrollers
  - PlatformIO
  - State Machines
---

The Simon memory game, written from scratch in bare-metal C for QUT's ATtiny1626 "QUTy" board as an individual assignment. The finished game runs on the real board: it plays a growing sequence of tones and lights, checks the player's presses, and keeps a named top-five high-score table over the serial port.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/simon-says-microcontroller-game/quty-board-photo.webp" | relative_url }}">
    <img src="{{ "/assets/img/simon-says-microcontroller-game/quty-board-photo.webp" | relative_url }}" alt="The QUTy board running the Simon Says game, 7-segment display lit up">
  </a>
  <figcaption>The QUTy board running the game</figcaption>
</figure>

## How it's built

There were no Arduino-style libraries, only the datasheet and the chip's registers. I wrote small drivers for the buttons, buzzer, 7-segment display, ADC and serial port, and ran the game itself as a state machine on top of them. Timer interrupts do the time-critical work in the background (the millisecond clock, display refresh, button debouncing and tone generation), so the main loop only deals with the rules. A potentiometer sets the playback speed, and the game can also be played and seeded from a serial terminal.

I built it before AI code generation was really a thing, so every register setting, interrupt and state transition came from reading the datasheet and working it out by hand. That is where much of my feel for how microcontrollers behave comes from.

## Gallery

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/simon-says-microcontroller-game/quty-schematic.png" | relative_url }}">
    <img src="{{ "/assets/img/simon-says-microcontroller-game/quty-schematic.png" | relative_url }}" alt="Schematic of the QUTy development board used for this project">
  </a>
  <figcaption>The QUTy board schematic (QUT's design, the hardware this firmware targets)</figcaption>
</figure>
