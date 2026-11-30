---
sidebar_position: 2
title: Thesis errata
---

# Thesis errata

The 2021 thesis, "Virtualização de uma Arquitetura Ternária" (IESB, approved 2021-11-29), is the origin of
this project. It stays as submitted, and this page lists what it got wrong, the correct statement and
the source. Table and section numbers refer to the thesis.

:::note
Items 1 to 3 are about the arguments for ternary (sections 2.1 and 2.2). Items 4 to 8 are about
details of the notation, tables and code. The radix economy figures were computed for this project and
agree with Hayes's published count, and the rest come from reading the thesis against its own tables and
the 2021 code.
:::

## 1. Moore's 1965 prediction (section 2.2)

**Thesis:** Gordon Moore predicted in 1965 that transistors on a chip would double every eighteen
months.

**Correct statement:** Moore's 1965 article predicted a doubling every year. He revised the period to
two years in 1975, and eighteen months is usually attributed to David House.

**Status: needs a check.** The project's research did not cover this. Verify it against Moore's
[1965 article](https://web.archive.org/web/20090126170054/http://download.intel.com/museum/Moores_Law/Articles-Press_Releases/Gordon_Moore_1965_Article.pdf)
("Cramming more components onto integrated circuits", Electronics) before relying on it.

## 2. "Base 3 beats base 2 after 642" (section 2.1, Figure 1)

**Thesis:** the exact point where base 3 becomes more economical than base 2 is after 642.

**Correct statement:** 642 is the crossover of the floor-free curves b(log_b N + 1) drawn in Figure 1,
and the text does not say so. With whole-number digit counts the cumulative crossover is 147, and base 3
still loses for 8,487 capacities below 65,536 (Hayes). The thesis's Table 1 values are right.

**Source:** Hayes, ["Third Base"](http://bit-player.org/extras/bph-publications/AmSci-2001-11-Hayes-ternary.pdf),
American Scientist 89(6), 2001, pp. 490 to 494 (Figure 2 caption for the count). See
[radix economy](../primer/radix-economy.md).

## 3. Radix economy and hardware efficiency (sections 2.1 and 2.2)

**Thesis:** base 3 is "consequently more effective" as the basis of a computer's atomic blocks, and
base 3 systems consume less energy and occupy less space.

**Correct statement:** radix economy is a statement about a cost model, not about circuits. It
assumes that circuit cost scales with the radix, which Hayes flags himself. Etiemble (2019) and
Risto (2020) found that CNTFET ternary adders do not outperform binary ones.

**Sources:** Etiemble, ["Ternary circuits: why R=3 is not the Optimal Radix for Computation"](https://arxiv.org/abs/1908.06841);
Risto, [master's thesis, University of South-Eastern Norway, 2020](https://hdl.handle.net/11250/2730022), chapter 7.

## 4. Size units (section 2.8, Table 4)

**Thesis:** the sizes of the kitri, metri, gitri and tetri are written as stacked exponents (3^7 and
3^7 with a further 2, 3 and 4 above it).

**Correct statement:** read as stacked exponents they mean 3^49 and larger. The intended sizes are
3^7 (2,187), 3^14 (4,782,969), 3^21 (10,460,353,203) and 3^28 (22,876,792,454,961) trytes. The decimal
values printed in the table are the intended ones.

## 5. Heptavintimal digits (section 2.5 and Table 6)

**Thesis:** the digits are 0 to 9 and A to Q, and the table of literal prefixes lists them without `N`.

**Correct statement:** the list skips `N`, so only 26 digits are shown. v1 replaces the alphabet on
purpose with Jones's `0123456789ABCDEFGHKMNPRTVXZ`, which leaves out the confusable letters.

**Source:** Jones, [Heptavintimal](https://homepage.divms.uiowa.edu/~jones/ternary/hept.shtml).
See [heptavintimal](../primer/heptavintimal.md).

## 6. Balanced literal example (section 4.4)

**Thesis:** the example `const flour 0b!10!1` uses `!` for the negative digit.

**Correct statement:** the digit of the balanced base is `N`, as Table 6 itself says (`0bN10N1`).
In v1 the declaration is `const flour = 0bN10N1`.

## 7. The opcode table (section 3.3, Table 5)

**Thesis:** Table 5 lists 31 operations with register operands.

**Correct statement:** the table differs from the 2021 TAYLOR opcode list in the code (18 operations,
one address operand) and from the defense slides. For example, HALT is 13 in the table and 014 in
the playground mock of the time. v1 replaces all of them with a single definition, the
[TAYLOR instruction set](../reference/isa.mdx).

## 8. LOAD (section 3.3, Table 5)

**Thesis:** LOAD "loads the value into memory".

**Correct statement:** LOAD moves a value from memory into a register. The v1 instruction is `LD`,
with `ST` for the other direction.
