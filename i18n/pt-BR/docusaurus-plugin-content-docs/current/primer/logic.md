---
sidebar_position: 3
title: Lógica de três valores
---

# Lógica de três valores

Um trit pode carregar um número, e também um valor de verdade com um terceiro estado. A TAYLOR chama esse
valor de **trileano**: `-` é falso, `0` é desconhecido e `+` é verdadeiro. A lógica sobre eles é a lógica
forte de três valores de Kleene, que Stephen Kleene introduziu para funções recursivas parciais, em que o
valor do meio quer dizer "indefinido". Douglas Jones adota exatamente essa codificação em
[Standard Ternary Logic](https://homepage.divms.uiowa.edu/~jones/ternary/logic.shtml).

## Os conectivos de Kleene

A negação troca `+` por `-` e deixa o `0` como está. A conjunção é o mínimo das entradas e a disjunção é o
máximo, com `-` abaixo de `0` e `0` abaixo de `+`. A implicação é derivada como o máximo da negação do
antecedente com o consequente. Na [Many-Valued Logic](https://plato.stanford.edu/entries/logic-manyvalued/)
da Stanford Encyclopedia of Philosophy, seção 2.2, o único valor designado dessa lógica é o verdadeiro.

| a | b | NOT a | a AND b | a OR b | a implica b |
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

A implicação não é uma instrução da TAYLOR; ela é `MAX` entre a negação do primeiro operando e o segundo.

## O conjunto de operadores de Jones

A TAYLOR executa os operadores de Jones, trit a trit em um registrador inteiro. Os grupos abaixo seguem a
classificação das notas de pesquisa do projeto, que conferiram cada operador contra os conectivos de
Kleene.

- **Conectivos de Kleene:** `NEG` (também chamado de NOT), `MIN` (AND), `MAX` (OR), `NMIN` (NAND), `NMAX`
  (NOR) e `XOR`. A saída deles nunca transforma uma resposta conhecida em desconhecida.
- **Limites:** `CLD` e `CLU` são `MIN` e `MAX` com uma constante `0`. Junto com `CONS`, comportam-se como
  lógica sobre informação parcial quando a constante `0` é permitida.
- **Consenso e aceita-qualquer:** `CONS` mantém um trit apenas onde as entradas concordam. `ANY` é o sinal da
  soma. Jones os usa para construir somadores balanceados. `ANY` não é monótono: `ANY(+, 0)` é `+`, mas
  `ANY(+, -)` é `0`, então é aritmética e não um conectivo de Kleene.
- **Modular:** `SUM` soma trits módulo 3.
- **Decodificadores:** `ISF`, `ISU` e `IST` respondem se um trit é falso, desconhecido ou verdadeiro, sempre
  com saída de dois valores (`+` ou `-`).

As tabelas-verdade completas, geradas da definição da TAYLOR, estão na
[referência de instruções](../reference/isa.mdx#truth-tables). Os nomes `AND`, `OR`, `NAND`, `NOR` e `NOT`
são aceitos pelo assembler como apelidos de `MIN`, `MAX`, `NMIN`, `NMAX` e `NEG`.

## De números para trileanos

A TERRY liga números e lógica pelo sinal. Um operador lógico, escrito com um `=` na frente, como `=&`,
faz a operação trit a trit e depois produz o sinal do valor resultante: um resultado positivo é
verdadeiro, zero é desconhecido e um resultado negativo é falso. O TCC define a mesma conversão implícita
de um número em trileano pelo sinal. Veja a [referência da TERRY](../reference/terry.md).

A comparação de três vias `<=>` produz esse sinal diretamente, e o operador quaternário escolhe entre três
desfechos a partir dele.
