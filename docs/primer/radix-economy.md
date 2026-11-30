---
sidebar_position: 4
title: Radix economy
---

# Radix economy

Radix economy is the usual argument for ternary: three-state digits represent numbers with fewer
digit positions, and three is the best whole-number base. The argument is correct for the cost it
measures, and it says less about computers than it first seems to. This page states the metric and
its limits.

## The metric

Brian Hayes, in ["Third Base"](http://bit-player.org/extras/bph-publications/AmSci-2001-11-Hayes-ternary.pdf)
(American Scientist 89(6), 2001, pp. 490 to 494), poses the cost of a number system as the radix `r`
times the number of digits `w` needed, "minimize rw while holding r^w constant". Treating `r` and `w` as
continuous, the minimum is at `r = e`. Among whole radixes, three is best, then two. Wikipedia's
[Optimal radix choice](https://en.wikipedia.org/wiki/Optimal_radix_choice) writes the cost for a
specific number N as

`E(b, N) = b × floor(log_b N + 1)`.

Hayes's example: representing 0 to 999,999 costs 60 in decimal, 40 in binary, 39 in ternary and 38.056
in base e.

## What the numbers say

The figures below were computed for this project from the definition above and agree with Hayes's
published count. The scripts are described in the project's research notes.

| Numbers | Average E(2, N) | Average E(3, N) |
|---|---|---|
| 1 to 6 | 4.667 | 5.000 |
| 1 to 43 | 9.349 | 9.488 |
| 1 to 182 | 13.286 | 13.088 |
| 1 to 642 | 16.844 | 16.327 |
| 1 to 5,329 | 22.931 | 22.158 |

- Averaged over everything from 1 up, ternary overtakes binary at **147**. For every upper limit from 147
  on, the cumulative average of base 3 is lower.
- Looking at single values instead of averages, ternary is worse than binary for exactly **8,487**
  capacities, the last stretch being 59,049 to 65,535, and never worse above 65,535 (Hayes, Figure 2
  caption). Ternary is strictly better only above 134,217,727.
- Asymptotically binary costs about 5.7 percent more than ternary.

## Where 642 comes from

The thesis says base 3 beats base 2 "after 642". That number is right for one specific curve: the
smooth `b × (log_b N + 1)` with the floor removed, as drawn in its Figure 1. Those curves cross at
N = 642.7. Real digit counts are whole numbers, and with them the cumulative crossover is 147 and the
pointwise picture is the one above. When quoting a crossover, say which metric it belongs to. See the
[thesis errata](../project/thesis-errata.md).

## What the metric does not show

Radix economy counts digits times radix. It becomes a statement about hardware only if the cost of a
circuit grows in proportion to the radix, an assumption Hayes calls out himself. Real designs do not
bear it out.

- Setun's trits were stored in pairs of magnetic cores, so, in Hayes's words, "the ternary advantage
  was squandered".
- Etiemble, in ["Ternary circuits: why R=3 is not the Optimal Radix for Computation"](https://arxiv.org/abs/1908.06841)
  (2019), finds that with CNTFET technology the transistor-count ratio of ternary to binary circuits is
  generally larger than log(3)/log(2), and that for adders and multipliers the ternary circuits are
  always outperformed by binary ones in the same technology.
- Risto's 2020 master's thesis [on CNTFET ternary logic](https://hdl.handle.net/11250/2730022)
  concludes that the multi-trit adders it identified do not outperform binary adders for addition.

Ternary Club is therefore an educational and exploratory platform. It does not claim that ternary is
faster or more efficient than binary, and the [hardware track](../project/hardware.md) exists to test
the claim instead of assuming it.
