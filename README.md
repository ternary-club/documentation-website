# Ternary Club website

**A virtual ternary computer you can program.** The documentation, tutorials and live demo of Ternary Club.

Live at https://ternary.cdias.dev (goes live with the v1 release).

## What it is

The home of the Ternary Club project, for curious developers, students and readers of the 2021 thesis
that started it. It explains how a computer built on three-state digits works, documents the TAYLOR
processor and the TERRY and TRUMAN languages, and lets you run real ternary code in the page.

## Features

**Learn**
- A ternary primer: trits, balanced ternary, heptavintimal, three-valued logic and radix economy, with the
  numbers stated correctly and their limits.
- Tutorials from a first program to loops, subroutines and a structured TRUMAN program.

**Reference**
- The TAYLOR instruction set, truth tables, faults and host calls, generated from the same definition the
  processor executes.
- The `.ter` file format and the TERRY and TRUMAN languages.

**Try**
- A live demo on the home page that runs the real assembler and processor in your browser.
- Links to downloads, Docker images and the playground.

**Context**
- Thesis errata with sources, relation to prior art, the hardware track and the project's authors.
- English and Portuguese.

## Parts

| Part | What it is |
|---|---|
| `docs/` and `i18n/pt-BR/` | The documentation in English and Portuguese |
| `src/` | The home page, the live demo and the reference components |
| `programs/` | The example programs, checked against their expected output at build time |
| `scripts/` | Generation from TAYLOR's ISA definition and the toolchain sync |
| `e2e/` | Headless browser tests |

## Status

v1 in development, on the `v1` branch.

Building, testing and contributing: see [AGENTS.md](AGENTS.md).
