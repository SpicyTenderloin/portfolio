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

## Project overview

An individual assignment: the classic Simon memory game, written from scratch in bare-metal C for QUT's ATtiny1626-based "QUTy" board, with four buttons, a buzzer, a 7-segment display and a potentiometer for playback speed. There were no Arduino-style libraries, only the datasheet and the chip's registers, and the finished game runs on the real board with game-over and high-score handling.

I built it before AI code generation was really a thing, so every register setting, interrupt and state transition came from reading the datasheet and working it out by hand. That is where much of my feel for how microcontrollers behave comes from.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/simon-says-microcontroller-game/quty-board-photo.webp" | relative_url }}">
    <img src="{{ "/assets/img/simon-says-microcontroller-game/quty-board-photo.webp" | relative_url }}" alt="The QUTy board running the Simon Says game, 7-segment display lit up">
  </a>
  <figcaption>The QUTy board running the game</figcaption>
</figure>

## How the firmware works

The game runs as a state machine on top of small driver modules for the buttons, buzzer, display, ADC and serial port, so the game rules never touch a register directly. Hardware timer interrupts handle the time-critical jobs in the background (keeping time, refreshing the display, debouncing the buttons and generating tones), and the main loop just reads what they've updated. The sequence comes from a linear feedback shift register seeded from my student number, which is QUT's way of making sure no two students' games play the same pattern.

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/simon-says-microcontroller-game/quty-schematic.png" | relative_url }}">
    <img src="{{ "/assets/img/simon-says-microcontroller-game/quty-schematic.png" | relative_url }}" alt="Schematic of the QUTy development board used for this project">
  </a>
  <figcaption>QUTy development board schematic (QUT's own board design, not mine, the hardware this firmware targets)</figcaption>
</figure>
