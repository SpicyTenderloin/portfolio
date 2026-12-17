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

There were no Arduino-style libraries, only the datasheet and the chip's registers. I wrote small drivers for the buttons, buzzer, 7-segment display, ADC and serial port, and ran the game itself as a state machine on top of them, so the game rules never touch a register directly. A potentiometer, read through the ADC, sets the playback speed, and the whole game can also be played, reset and reseeded from a serial terminal.

I built it before AI code generation was really a thing, so every register setting, interrupt and state transition came from reading the datasheet and working it out by hand. That is where much of my feel for how microcontrollers behave comes from.

<figure class="figure-narrow">
  <a class="lightbox-trigger" href="{{ "/assets/img/simon-says-microcontroller-game/attiny1626-tca-register-map.webp" | relative_url }}">
    <img src="{{ "/assets/img/simon-says-microcontroller-game/attiny1626-tca-register-map.webp" | relative_url }}" alt="A page of the ATtiny1626 datasheet: the register summary table for Timer/Counter A, a dense grid of register names, offsets and bit fields">
  </a>
  <figcaption>One of the datasheet's 522 pages, mapping the registers of just the timer that drives the buzzer (Microchip ATtiny1624/1626/1627 datasheet, p. 199)</figcaption>
</figure>

## Key decisions

### Interrupts keep time, a state machine runs the game

Two hardware timers interrupt in the background. One ticks every millisecond to keep game time. The other fires every 5 ms to switch between the two 7-segment digits and to debounce all four buttons at once with a vertical counter, which only accepts a change once it has held for three samples in a row. A third timer drives the buzzer as PWM, with each tone set by its period.

Because nothing in the main loop waits on hardware, the game logic is a ten-state machine that just reads the clock and button flags and moves on: the board plays its sequence, the player repeats it, a right or wrong press is shown, and a loss leads to the score and, if it made the top five, a name prompt over serial.

### A sequence that is random but repeatable

The sequence comes from a 32-bit linear feedback shift register, with the lowest two bits of each step choosing one of the four buttons. The register is seeded from my student number, which is QUT's way of making sure no two students' games play the same pattern. Each round the firmware replays the register from the seed to rebuild the sequence one step longer, and after a loss it moves the starting point on by the length just played, so the next game starts on a fresh pattern.

## Gallery

<figure>
  <a class="lightbox-trigger" href="{{ "/assets/img/simon-says-microcontroller-game/quty-schematic.png" | relative_url }}">
    <img src="{{ "/assets/img/simon-says-microcontroller-game/quty-schematic.png" | relative_url }}" alt="Schematic of the QUTy development board used for this project">
  </a>
  <figcaption>The QUTy board schematic (QUT's design, the hardware this firmware targets)</figcaption>
</figure>
