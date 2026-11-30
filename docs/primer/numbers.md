---
sidebar_position: 1
title: Trits and balanced ternary
---

# Trits and balanced ternary

A **bit** has two states. A **trit** has three. A machine built on trits needs a number system for
them, and the one TAYLOR uses is balanced ternary.

## Balanced ternary

In ordinary (unbalanced) ternary the digits are 0, 1 and 2. In **balanced ternary** they are `-`
(minus one), `0` and `+` (plus one). The value of a digit string is the sum of each digit times a
power of three, exactly as in any positional system:

`+--` is 1 × 9 + (-1) × 3 + (-1) × 1 = 5.

| Value | Balanced | Value | Balanced |
|---|---|---|---|
| 0 | `0` | -1 | `-` |
| 1 | `+` | -2 | `-+` |
| 2 | `+-` | -3 | `-0` |
| 3 | `+0` | -4 | `--` |
| 4 | `++` | -5 | `-++` |
| 5 | `+--` | -6 | `-+0` |
| 9 | `+00` | -9 | `-00` |
| 13 | `+++` | -13 | `---` |

Balanced ternary has properties that make it pleasant for a machine and for a reader. Jones compares
it with the other signed ternary representations in
[Number Representations for Ternary Computers](https://homepage.divms.uiowa.edu/~jones/ternary/numbers.shtml),
and Brusentsov describes the same advantages for the Setun computer.

- **There is no separate sign.** The sign of a number is the sign of its leading nonzero trit, so
  there is no difference between signed and unsigned numbers.
- **Negation is free.** Swap `+` and `-` in every trit. `+--` is 5, so `-++` is -5.
- **Rounding is truncation.** Dropping the low trits of a balanced number rounds it to the nearest
  multiple of the power of three. TAYLOR's right shift divides by a power of three rounded to
  nearest, not floored.
- **Ranges are symmetric.** `n` trits hold every integer from -(3^n - 1)/2 to +(3^n - 1)/2.

## Units

TAYLOR names its units after their size in trits.

| Unit | Trits | Values | Range |
|---|---|---|---|
| trit | 1 | 3 | -1 to +1 |
| trybble | 3 | 27 | -13 to +13 |
| tryte | 9 | 19,683 | -9,841 to +9,841 |
| word | 27 | 3^27 | about ±3.8 × 10^12 (±3,812,798,742,493) |
| triple | 81 | 3^81 | about ±2.2 × 10^38 |

A tryte is the smallest addressable unit. A triple is wider than a signed 128-bit integer, so
triple arithmetic is multi-word.

Memory sizes use the thesis's names with the exponents written out: a **kitri** is 3^7 trytes
(2,187), a **metri** is 3^14 (4,782,969), a **gitri** is 3^21 (10,460,353,203) and a **tetri** is
3^28 (22,876,792,454,961). TAYLOR's default memory is three metri.

## Arithmetic

Addition goes trit by trit from the least significant end. At each position the sum of the two trits
and the incoming carry lies between -3 and 3. A sum above 1 subtracts 3 and carries `+`, a sum below
-1 adds 3 and carries `-`, and anything else carries nothing. The carry out of the top position is
the overflow trit TAYLOR reports. Jones gives the full adder and its minimal logic in
[Ternary Arithmetic](https://homepage.divms.uiowa.edu/~jones/ternary/arith.shtml).

Multiplication needs no multiplication table: each trit of the multiplier selects minus the
multiplicand, zero or the multiplicand, shifted by the position of the trit. Division and modulo in
TAYLOR truncate toward zero, so the remainder has the sign of the dividend, as in C.

## Binary-coded ternary

On binary hardware a trit takes two bits. Jones's binary-coded ternary, used by TAYLOR for files,
dumps and the hardware interface, is:

| Trit | Code |
|---|---|
| `-` | `00` |
| `0` | `01` |
| `+` | `10` |
| invalid | `11` |

This order lets ordinary unsigned binary comparison order the values correctly. The pattern `11` is
never valid, and reading it as machine state raises the `BADTRIT` fault. The format of `.ter` files is
described in [.ter format](../reference/ter-format.md).

Trits are stored and numbered from the least significant end: trit 0 is the units trit, within a
tryte, within a word, and trytes within a word are little-endian.
