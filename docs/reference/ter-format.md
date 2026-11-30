---
sidebar_position: 4
title: ".ter format"
---

# The `.ter` format

A `.ter` file is a TAYLOR program. This is format version 1, a new format designed for this project
because no standard for ternary program files exists. Everything in the header is little-endian
binary. Everything after it is binary-coded ternary.

## Header

| Offset | Size | Field |
|---|---|---|
| 0 | 4 | Magic, the ASCII bytes `TERN`. |
| 4 | 1 | Format major version (1). |
| 5 | 1 | Format minor version (0). |
| 6 | 1 | ISA major version (1). |
| 7 | 1 | ISA minor version (0). |
| 8 | 8 | Entry point, a signed 64-bit tryte address. |
| 16 | 4 | Segment count. |
| 20 | | The segment table, then the payloads, then a CRC-32 (IEEE) of every preceding byte. |

## Segments

Each segment table entry is 32 bytes.

| Offset | Size | Field |
|---|---|---|
| 0 | 1 | Kind: `1` load, `2` symbols, `3` source map. |
| 1 | 7 | Reserved, zero. |
| 8 | 8 | Load address, a signed 64-bit tryte address. |
| 16 | 8 | Length in trytes, unsigned 64-bit. |
| 24 | 8 | Payload length in bytes, unsigned 64-bit. |

Payloads follow the table in order.

A **load** payload is the trit stream of its trytes, least significant trit first, packed four trits
per byte from the low bits up. The last byte is padded with `01`, which is a zero trit. Each trit uses
the encoding `00` for `-`, `01` for `0` and `10` for `+`. A `11` loads as an invalid tryte, which
faults only when it is read.

**Symbols** and **source map** payloads are UTF-8 JSON defined by TERRYC's contract, and runtimes
ignore them.

## Loading rules

A runtime rejects a bad magic or a bad CRC as a load error. A newer major version of the format or
the ISA raises the `VERSION` fault. Unknown segment kinds are ignored.
