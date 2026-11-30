---
sidebar_position: 1
title: Trits e ternário balanceado
---

# Trits e ternário balanceado

Um **bit** tem dois estados. Um **trit** tem três. Uma máquina feita de trits precisa de um sistema de
numeração para eles, e o que a TAYLOR usa é o ternário balanceado.

## Ternário balanceado

No ternário comum (não balanceado) os dígitos são 0, 1 e 2. No **ternário balanceado** eles são `-`
(menos um), `0` e `+` (mais um). O valor de uma sequência de dígitos é a soma de cada dígito vezes uma
potência de três, como em qualquer sistema posicional:

`+--` é 1 × 9 + (-1) × 3 + (-1) × 1 = 5.

| Valor | Balanceado | Valor | Balanceado |
|---|---|---|---|
| 0 | `0` | -1 | `-` |
| 1 | `+` | -2 | `-+` |
| 2 | `+-` | -3 | `-0` |
| 3 | `+0` | -4 | `--` |
| 4 | `++` | -5 | `-++` |
| 5 | `+--` | -6 | `-+0` |
| 9 | `+00` | -9 | `-00` |
| 13 | `+++` | -13 | `---` |

O ternário balanceado tem propriedades que o tornam agradável para uma máquina e para quem lê. Jones o
compara com as outras representações ternárias com sinal em
[Number Representations for Ternary Computers](https://homepage.divms.uiowa.edu/~jones/ternary/numbers.shtml),
e Brusentsov descreve as mesmas vantagens para o computador Setun.

- **Não há sinal separado.** O sinal de um número é o sinal do seu primeiro trit diferente de zero, então
  não existe diferença entre números com e sem sinal.
- **Negar é de graça.** Troque `+` por `-` em cada trit. `+--` é 5, então `-++` é -5.
- **Arredondar é truncar.** Descartar os trits baixos de um número balanceado o arredonda para o múltiplo
  mais próximo da potência de três. O deslocamento à direita da TAYLOR divide por uma potência de três
  arredondando para o mais próximo, e não para baixo.
- **As faixas são simétricas.** `n` trits guardam todos os inteiros de -(3^n - 1)/2 a +(3^n - 1)/2.

## Unidades

A TAYLOR dá nome às unidades conforme o tamanho em trits.

| Unidade | Trits | Valores | Faixa |
|---|---|---|---|
| trit | 1 | 3 | -1 a +1 |
| trybble | 3 | 27 | -13 a +13 |
| tryte | 9 | 19.683 | -9.841 a +9.841 |
| palavra (word) | 27 | 3^27 | cerca de ±3,8 × 10^12 (±3.812.798.742.493) |
| triple | 81 | 3^81 | cerca de ±2,2 × 10^38 |

O tryte é a menor unidade endereçável. Um triple é maior que um inteiro de 128 bits com sinal, então a
aritmética de triples usa várias palavras.

Os tamanhos de memória usam os nomes do TCC, com os expoentes escritos por extenso: um **kitri** são 3^7
trytes (2.187), um **metri** são 3^14 (4.782.969), um **gitri** são 3^21 (10.460.353.203) e um **tetri**
são 3^28 (22.876.792.454.961). A memória padrão da TAYLOR é de três metris.

## Aritmética

A soma percorre os trits do menos significativo para o mais significativo. Em cada posição, a soma dos dois
trits com o vai-um que chega fica entre -3 e 3. Uma soma acima de 1 subtrai 3 e leva `+`, uma soma abaixo
de -1 soma 3 e leva `-`, e qualquer outra não leva nada. O vai-um que sai da posição mais alta é o trit
de overflow que a TAYLOR informa. Jones apresenta o somador completo e a sua lógica mínima em
[Ternary Arithmetic](https://homepage.divms.uiowa.edu/~jones/ternary/arith.shtml).

A multiplicação dispensa tabuada: cada trit do multiplicador escolhe menos o multiplicando, zero ou o
multiplicando, deslocado conforme a posição do trit. A divisão e o módulo da TAYLOR truncam em direção a
zero, então o resto tem o sinal do dividendo, como em C.

## Ternário codificado em binário

Em hardware binário, um trit ocupa dois bits. O ternário codificado em binário de Jones, usado pela
TAYLOR em arquivos, despejos de memória e na interface de hardware, é:

| Trit | Código |
|---|---|
| `-` | `00` |
| `0` | `01` |
| `+` | `10` |
| inválido | `11` |

Essa ordem faz a comparação binária sem sinal ordenar os valores corretamente. O padrão `11` nunca é
válido, e lê-lo como estado da máquina causa a falha `BADTRIT`. O formato dos arquivos `.ter` está em
[formato .ter](../reference/ter-format.md).

Os trits são guardados e numerados a partir do menos significativo: o trit 0 é o trit das unidades, dentro
de um tryte, dentro de uma palavra, e os trytes de uma palavra ficam em ordem little-endian.
