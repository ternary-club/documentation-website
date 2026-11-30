---
sidebar_position: 3
title: Hardware track
---

# Hardware track

:::note In progress
This track is being built. This page describes what is planned and does not report results yet.
:::

The thesis imagined a physical ternary computer. The realistic form of that goal is two pieces of
work, and neither claims that ternary hardware is more efficient than binary hardware. The
[radix economy](../primer/radix-economy.md) page explains why that claim needs measurements instead
of an assumption.

## An FPGA core

A SystemVerilog implementation of the TAYLOR v1 core, in the repository `ternary-club/taylor-hdl`.

- Trits are binary-coded, using the same `00`, `01`, `10` encoding as `.ter` files, so the logic is ternary
  by construction even though the wires are binary.
- The instruction decoder is generated from `isa.json`, the same definition behind this
  documentation.
- The core runs the conformance corpus in simulation under Verilator.
- It is meant to synthesize with Yosys and nextpnr for an inexpensive board that the open toolchains
  support, and to run a hello-world program loaded as a `.ter` file.

Balanced-ternary FPGA cores exist, among them ART-9 and 5500FP. See
[prior art](prior-art.md).

## A CNTFET gate study

A SPICE study of ternary gates built from carbon nanotube field-effect transistors, using the
Stanford CNFET model: the standard ternary inverter, the positive and negative inverters, minimum and
maximum gates and a half adder.

- The study documents the model, its license and the simulator constraints. The model page recommends
  HSPICE, and whether open simulators can run it is something the study has to test.
- It compares the gates with binary equivalents, so the numbers can be read next to the claims.
- It builds on Risto (2020), Etiemble (2019) and the Lin, Kim and Lombardi gate designs, and reuses open
  tools from that community where possible.

No fabrication is planned. There is no public CNTFET fab, and Risto's own results show no adder
advantage.

## Status

Neither piece has results to report yet. This page will be rewritten with the measurements when they
exist.
