---
sidebar_position: 3
title: Three-valued logic
---

# Three-valued logic

A trit can carry a number, and it can also carry a truth value with a third state. TAYLOR calls such
a value a **trilean**: `-` is false, `0` is unknown and `+` is true. The logic over them is Kleene's
strong three-valued logic, which Stephen Kleene introduced for partial recursive functions, where the
middle value means "undefined". Douglas Jones adopts exactly this encoding in
[Standard Ternary Logic](https://homepage.divms.uiowa.edu/~jones/ternary/logic.shtml).

## The Kleene connectives

Negation swaps `+` and `-` and leaves `0` alone. Conjunction is the minimum of its inputs and
disjunction is the maximum, with `-` below `0` below `+`. Implication is derived as the maximum of the
negated antecedent and the consequent. In the Stanford Encyclopedia of Philosophy's
[Many-Valued Logic](https://plato.stanford.edu/entries/logic-manyvalued/), section 2.2, the only
designated value of this logic is true.

| a | b | NOT a | a AND b | a OR b | a implies b |
|---|---|---|---|---|---|
| `-` | `-` | `+` | `-` | `-` | `+` |
| `-` | `0` | `+` | `-` | `0` | `+` |
| `-` | `+` | `+` | `-` | `+` | `+` |
| `0` | `-` | `0` | `-` | `0` | `0` |
| `0` | `0` | `0` | `0` | `0` | `0` |
| `0` | `+` | `0` | `0` | `+` | `+` |
| `+` | `-` | `-` | `-` | `+` | `-` |
| `+` | `0` | `-` | `0` | `+` | `0` |
| `+` | `+` | `-` | `+` | `+` | `+` |

Implication is not an instruction in TAYLOR; it is `MAX` of the negation of the first operand and the
second.

## Jones's operator set

TAYLOR executes Jones's operators, trit by trit across a whole register. The groups below follow
the classification in the project's research notes, which checked each operator against the Kleene
connectives.

- **Kleene connectives:** `NEG` (also called NOT), `MIN` (AND), `MAX` (OR), `NMIN` (NAND), `NMAX` (NOR)
  and `XOR`. Their output never turns a known answer into an unknown one.
- **Clamps:** `CLD` and `CLU` are `MIN` and `MAX` with a constant `0`. Together with `CONS` they behave as
  logic over partial information once the constant `0` is allowed.
- **Consensus and accept-anything:** `CONS` keeps a trit only where the inputs agree. `ANY` is the sign of
  the sum. Jones uses them to build balanced adders. `ANY` is not monotone: `ANY(+, 0)` is `+` but
  `ANY(+, -)` is `0`, so it is arithmetic and not a Kleene connective.
- **Modular:** `SUM` adds trits modulo 3.
- **Decoders:** `ISF`, `ISU` and `IST` answer whether a trit is false, unknown or true, always with a
  two-valued output (`+` or `-`).

The complete truth tables, generated from TAYLOR's definition, are in the
[instruction reference](../reference/isa.mdx#truth-tables). The names `AND`, `OR`, `NAND`, `NOR` and
`NOT` are accepted by the assembler as aliases of `MIN`, `MAX`, `NMIN`, `NMAX` and `NEG`.

## From numbers to trileans

TERRY connects numbers and logic through the sign. A logical operator, written with a leading `=`
such as `=&`, performs the tritwise operation and then yields the sign of the resulting value: a
positive result is true, zero is unknown and a negative result is false. The thesis defines the same
implicit conversion of a number to a trilean by its sign. See the [TERRY reference](../reference/terry.md).

The three-way comparison `<=>` produces such a sign directly, and the quaternary operator selects
among three outcomes by it.
