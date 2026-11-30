---
sidebar_position: 2
title: Heptavintimal
---

# Heptavintimal

Hexadecimal packs four bits into a digit because 16 = 2^4. **Heptavintimal** does the same for
ternary: it is base 27, so one digit holds a trybble (three trits, 27 values) and three digits hold
a tryte. Douglas W. Jones defines it in
[Heptavintimal](https://homepage.divms.uiowa.edu/~jones/ternary/hept.shtml), and TAYLOR and TERRY use
his alphabet.

## The alphabet

The 27 digits, for the values 0 to 26 in order:

```text
0 1 2 3 4 5 6 7 8 9 A B C D E F G H K M N P R T V X Z
```

The letters `I`, `J`, `L`, `O`, `Q`, `S`, `U`, `W` and `Y` are left out because they are easy to
confuse with digits or with each other, an idea Jones took from Crockford's base 32. Input is case
insensitive. TERRYC rejects the omitted letters instead of guessing what was meant.

## Two ways hept appears

The same alphabet is used in two different readings, and they should not be mixed up.

**Literals.** In TERRY, `0hK7` is the unsigned integer 18 × 27 + 7 = 493. The digits are
the values above, and the prefix `0h` marks base 27, as `0t` marks unsigned base 3. The literal is
an integer, whatever width it is stored at.

**Machine values in dumps and listings.** A balanced value is shown as the unsigned reading of its
trit pattern, where each trit is biased by one (`-` is 0, `0` is 1, `+` is 2). Jones's convention then
gives `0` for `---`, `D` for `000` (a zero trybble) and `Z` for `+++`. The word 5 is
`+--` in its low trybble, which reads as digits 2, 0, 0 = 18 = `K`, so a 27-trit word holding 5 prints as
`DDDDDDDDK`, and minus one prints as `DDDDDDDDC`. The `WRITE_INT` host call with format 2 and the
assembler listing both use this reading. It identifies a trit pattern and is not a literal you would type.

## The thesis alphabet

The thesis used the digits 0 to 9 and the letters A to Q. Its table skipped `N`, which leaves 26
listed digits, and it kept letters that are easy to confuse with digits. TAYLOR and TERRY v1 replace
it with Jones's alphabet on purpose. See the [thesis errata](../project/thesis-errata.md).
