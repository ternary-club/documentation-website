---
sidebar_position: 2
title: Heptavintimal
---

# Heptavintimal

O hexadecimal agrupa quatro bits em um dígito porque 16 = 2^4. O **heptavintimal** faz o mesmo para o
ternário: é a base 27, então um dígito guarda um trybble (três trits, 27 valores) e três dígitos guardam
um tryte. Douglas W. Jones o define em
[Heptavintimal](https://homepage.divms.uiowa.edu/~jones/ternary/hept.shtml), e a TAYLOR e a TERRY usam o
alfabeto dele.

## O alfabeto

Os 27 dígitos, para os valores de 0 a 26 em ordem:

```text
0 1 2 3 4 5 6 7 8 9 A B C D E F G H K M N P R T V X Z
```

As letras `I`, `J`, `L`, `O`, `Q`, `S`, `U`, `W` e `Y` ficam de fora porque é fácil confundi-las com
dígitos ou entre si, uma ideia que Jones tomou do base 32 de Crockford. A entrada não diferencia
maiúsculas de minúsculas. A TERRYC rejeita as letras omitidas em vez de adivinhar o que se queria dizer.

## Duas formas de aparecer

O mesmo alfabeto é usado em duas leituras diferentes, que não devem ser confundidas.

**Literais.** Na TERRY, `0hK7` é o inteiro sem sinal 18 × 27 + 7 = 493. Os dígitos são os valores acima, e
o prefixo `0h` indica a base 27, assim como `0t` indica a base 3 sem sinal. O literal é um inteiro,
qualquer que seja a largura em que for guardado.

**Valores da máquina em despejos e listagens.** Um valor balanceado é mostrado como a leitura sem sinal do
seu padrão de trits, em que cada trit é deslocado de um (`-` vale 0, `0` vale 1 e `+` vale 2). A convenção
de Jones dá então `0` para `---`, `D` para `000` (um trybble zero) e `Z` para `+++`. A palavra 5 tem
`+--` no trybble baixo, que se lê como os dígitos 2, 0, 0 = 18 = `K`, então uma palavra de 27 trits com o
valor 5 é impressa como `DDDDDDDDK`, e o menos um como `DDDDDDDDC`. A chamada `WRITE_INT` com formato 2 e
a listagem do assembler usam essa leitura. Ela identifica um padrão de trits e não é um literal para
digitar.

## O alfabeto do TCC

O TCC usou os dígitos de 0 a 9 e as letras de A a Q. A sua tabela pulou o `N`, o que deixa 26 dígitos
listados, e manteve letras fáceis de confundir com dígitos. A TAYLOR e a TERRY v1 o substituem pelo
alfabeto de Jones de propósito. Veja o [errata do TCC](../project/thesis-errata.md).
