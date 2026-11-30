---
sidebar_position: 5
title: TERRY language
---

# TERRY language

TERRY is the assembly language of TAYLOR. TERRYC assembles `.try` source into `.ter` programs. The
machine itself (registers, instructions, faults, host calls) is described in the
[machine overview](machine.mdx), and this page covers what TERRY adds. The authoritative text is
[`terry.md`](https://github.com/ternary-club/terryc/blob/main/spec/terry.md) in the TERRYC repository,
with an executable grammar and a reference semantics for the operators.

## Source structure

A source file is UTF-8 text made of lines. `#` starts a comment that runs to the end of the line. Lines
before the first label are the **external area** and may only hold declarations. Lines after it are the
**internal area** and may only hold statements and labels. There is one declaration, label or statement
per line, except that a quaternary operator may continue on the following lines.

## Names

| Kind | Form | Notes |
|---|---|---|
| Label | `[A-Z][A-Za-z0-9]*` | PascalCase. `Continue` and `End` are reserved. A label may not be spelled like an instruction mnemonic. |
| Variable or constant | `[a-z_][a-z0-9_]*` | Not a keyword and not register-shaped. |
| Register | `1a` to `1i`, `2a` to `2i`, `3a` to `3i`, `9a`, `9b`, `9c` | Views as defined by TAYLOR. |
| Keyword | `tryte word triple const store load call goto gosub return push pop` | |
| Mnemonic | Any instruction mnemonic or alias, upper case | Starts an instruction statement. |

## Literals

| Form | Meaning |
|---|---|
| `123` | Decimal integer. |
| `0t1202` | Unsigned base 3 integer, digits `0 1 2`. |
| `0bN10` | Balanced base 3 integer, digits `N 0 1` (`N` is -1). |
| `0hK7` | Unsigned base 27 integer in Jones's alphabet, case-insensitive. |
| `'A'` | The Unicode code point of one character. `\n`, `\t`, `\\`, `\'` and `\"` are escapes. |
| `"text"` | A string, only as an array initializer. |

Every literal denotes an integer, whatever width it is stored at. Storing a value outside the target's
range is an error. See [heptavintimal](../primer/heptavintimal.md) for `0h`.

## Declarations

The external area declares data.

```text
tryte sugar = 0h5F9
word milk = 0t210 * 2
triple egg = 4
const flour = 0bN10N1
tryte message[] = "Hello"
word table[] = {1, 2, 3}
word buffer[100]
```

- `tryte`, `word` and `triple` reserve memory of that width, initialized from a constant expression
  (zero by default). Arrays reserve `N` elements, or as many as the initializer has.
- `const` reserves nothing. Its value is a constant expression folded at assembly time.
- Constant expressions may use literals, constants, `@name` and every operator except `<=>` and the
  quaternary operator.
- Variables live after the code, in declaration order.

## Statements

| Statement | Effect |
|---|---|
| `Label` | Marks the next address. |
| `target = expr` | Evaluates `expr` at the target's width and stores it. |
| `target op= expr` | Same as `target = target op (expr)` for every dyadic operator `op`. |
| `store address reg` | `[address] = reg` at the register's width (thesis form). |
| `load reg address` | `reg = [address]` at the register's width (thesis form). |
| `call service` | Host call `SYS service`. The service must be a constant expression. |
| `goto target` | Jumps to a label. `target` may be a quaternary expression yielding labels. |
| `gosub Label`, `return` | Subroutine call (`JSR`) and return (`RET`). |
| `push reg`, `pop reg` | Stack push and pop at the register's width. |
| `MNEMONIC operands` | One machine instruction. |

Targets are registers, variables, array elements `name[index]`, or memory: `[address]` (one tryte),
`word[address]` or `triple[address]`. `goto End` stops the program with exit status 0. `Continue` means
"the next statement" and is only meaningful as a quaternary outcome.

## Expressions

Operators from tightest to loosest binding. Every dyadic level is left-associative, and operators are
read by longest match.

| Level | Operators | Meaning |
|---|---|---|
| 1 | literals, names, registers, `(e)`, `name[e]`, `[e]`, `word[e]`, `triple[e]`, `@name` | `@name` is the address of a variable. |
| 2 | prefix `-` `~` `+/` `-/` `%\|` `%/` `%-` `/\` `\/` | negate, tritwise not (same as negate), increment, decrement, is-true, is-unknown, is-false, clamp up, clamp down |
| 3 | `*` `/` `%` | multiply, divide (truncating), modulo (sign of the dividend) |
| 4 | `+` `-` | add, subtract |
| 5 | `&` `\|` `^` `~&` `~\|` `**` `/%` `/+` and their logical forms `=&` `=\|` and so on | tritwise min, max, xor, nand, nor, any, consensus, sum. The `=` form yields the sign of the tritwise result, a trilean. |
| 6 | `<=>` | the sign of the exact difference |
| 7 | `cond ? outcomes` | the quaternary operator |

Every operation computes at the width of the value being produced (the assignment target, or a word for
`goto`, `call` and addresses), with the semantics of the matching TAYLOR instruction. Each operand is
wrapped to that width.

### The quaternary operator

```text
x = a <=> b ?
    < 10
    == 20
    : 30
goto flag =& mask ? > Ready : Continue
```

The condition is evaluated and its sign selects an outcome. The outcomes are `<`, `==`, `>`, `<=`,
`>=`, `!=` and `:` (the rest). Together they must cover each of the three signs exactly once, and `:`
may only come last. In a `goto` the outcomes are labels, `Continue` or `End`. Otherwise they are
expressions. Outcomes may sit on the same line or on the following lines.

## Instruction statements

Every instruction is also available as a plain mnemonic, so nothing in the ISA is unreachable.

```text
ADD 3a, 3b
LDI 3c, 0h3K
LD 1a, [3b + 4]
ST 3a, [@buffer]
BRT <=, Loop
BR3 Less, Equal, Greater
JMP Loop
SYS 1
```

Immediates are constant expressions, branch targets are labels, and aliases (`AND`, `OR`, `JMPN` and so
on) are accepted. The assembler picks the short or long immediate form.

## Lowering

- Expression temporaries use the scratch rows `g`, `h` and `i` and, for nested right operands, the
  stack, pushed and popped within the statement. A statement with an expression clobbers the scratch
  rows, and `sp` is restored by the end of every statement.
- Triple-width expressions accept at most one operator, and its operands must be triple registers or
  constants. Anything larger is an error.
- A `BR3` whose targets are out of its 9-trit range goes through nearby `JMP` stubs.
- `goto End` jumps to a `HALT` placed after the code. Data follows it.

## Output and diagnostics

TERRYC writes a `.ter` file with one load segment (code, then data), a symbols segment and a source
map segment. An optional listing has one line per instruction with its address, heptavintimal words,
disassembly and source line.

Every problem is reported as `file:line:column: error: message`, all of them in one run, and the exit
status is 1 when there are errors. With `--json` the diagnostics are printed as a JSON array of
`line`, `column` and `message` objects, which editors and the playground use.

```bash
terryc program.try -o program.ter --listing program.lst
```
