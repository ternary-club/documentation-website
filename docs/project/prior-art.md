---
sidebar_position: 1
title: Relation to prior art
---

# Relation to prior art

TAYLOR is not the first ternary machine, and it does not try to replace any of them. It keeps its own
instruction set and aligns its conventions with the work below: balanced integers, Jones's operator
names and tables, Jones's heptavintimal, a trit-valued compare and 9 and 27 trit sizes. This page is
based on the project's research notes, and says where a source could not be read.

## Historical machines

**Setun** (Moscow State University, 1958). Described by Brusentsov and colleagues
([English overview](https://www.computer-museum.ru/english/setun.htm),
[the original paper in Russian](https://www.computer-museum.ru/histussr/setun2.htm)). Balanced ternary,
9-trit and 18-trit words, a 9-trit instruction and 24 instructions, with three conditional jumps on
the sign flag omega (`-1`, `0`, `+1`). About 50 machines were built, and production stopped in 1965. It
had no assembler, and interpreters were used instead. TAYLOR's three-way branch on a sign trit has its
direct precedent here.

**Setun-70** (1970). Introduced the 6-trit tryte and a two-stack design for structured, Dijkstra-style
programming. It is the historical model for the idea behind TRUMAN, a structured language for a ternary
machine.

**TERNAC** (SUNY Buffalo, early 1970s). A balanced ternary machine emulated on binary hardware, which
makes it the closest precedent for TAYLOR itself. Hayes dates the design to 1973. The sources
disagree on how it was emulated: Wikipedia says FORTRAN on a Burroughs B1700, and Jones says
microcode on a binary microengine, each ternary word held as two binary words. The 1972 Frieder
paper could not be read to settle it.

## Jones's work

Douglas W. Jones's [ternary pages](https://homepage.divms.uiowa.edu/~jones/ternary/) are the origin of much
of TAYLOR's vocabulary: the operator set and its truth tables, the heptavintimal alphabet, the 2-bit
binary-coded ternary and the `libtern` library. His **Trillium** is a preliminary ISA proposal with a
9-trit word, 3's complement integers and a sign, overflow and carry status. TAYLOR chose balanced
integers instead, for reasons given in the [primer](../primer/numbers.md).

## Modern designs

| Design | What it is | How TAYLOR differs |
|---|---|---|
| ART-9 (POSTECH, DATE 2022) | 9-trit RISC core with 24 instructions and a compiler flow from RISC-V C. Balanced. | Similar size and compare idea, no public code to align with. |
| REBEL-2 and REBEL-6 (University of South-Eastern Norway) | Balanced ternary cores, with a 2-trit ALU taped out on Tiny Tapeout and a 32-trit instruction design not yet frozen. | Much larger registers and instructions, and spec still moving. |
| 5500FP (La Rosa, 2026) | A 24-trit, 120-instruction ISA on an FPGA board. | ISA not public beyond a short paper. |
| Hobby virtual machines | Tunguska, SBTCVM, Triador and others. | None defines a stable, tested contract; see the research notes for the list. |

None of these is a stable, complete, maintained standard, which is why TAYLOR keeps its own ISA. REBEL
and its authors are the closest active community, and the hardware track will reuse their open
synthesis work where it helps.

## Industry and device work

Huawei's patent application CN119652311A and the UNIST and Samsung ternary CMOS paper are device and
gate-level work and use different value conventions (the patent uses unbalanced values). They are not
evidence of imminent ternary CPUs and are not treated as such here. Only the description part of the
patent and the paper's metadata were read.

## What TAYLOR adds

- A single machine-readable contract with an executable formal model and a conformance corpus run
  against every runtime.
- An assembler, a structured language, a browser playground and bootstrapping as part of one
  toolchain.
- A documentation set generated from the contract.
