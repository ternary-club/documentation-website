---
sidebar_position: 4
title: Economia de raiz
---

# Economia de raiz

A economia de raiz (radix economy) é o argumento usual a favor do ternário: dígitos de três estados
representam números com menos posições, e três é a melhor base inteira. O argumento é correto para o custo
que mede, e diz menos sobre computadores do que parece à primeira vista. Esta página declara a métrica e os
seus limites.

## A métrica

Brian Hayes, em ["Third Base"](http://bit-player.org/extras/bph-publications/AmSci-2001-11-Hayes-ternary.pdf)
(American Scientist 89(6), 2001, pp. 490 a 494), define o custo de um sistema de numeração como a raiz `r`
vezes o número `w` de dígitos necessários, "minimizar rw mantendo r^w constante". Tratando `r` e `w` como
contínuos, o mínimo está em `r = e`. Entre as raízes inteiras, três é a melhor, seguida de dois. A
[Optimal radix choice](https://en.wikipedia.org/wiki/Optimal_radix_choice), da Wikipedia, escreve o custo
para um número N específico como

`E(b, N) = b × floor(log_b N + 1)`.

O exemplo de Hayes: representar de 0 a 999.999 custa 60 em decimal, 40 em binário, 39 em ternário e 38,056
na base e.

## O que os números dizem

Os valores abaixo foram calculados para este projeto a partir da definição acima e coincidem com a contagem
publicada por Hayes. Os scripts estão descritos nas notas de pesquisa do projeto.

| Números | E(2, N) médio | E(3, N) médio |
|---|---|---|
| 1 a 6 | 4,667 | 5,000 |
| 1 a 43 | 9,349 | 9,488 |
| 1 a 182 | 13,286 | 13,088 |
| 1 a 642 | 16,844 | 16,327 |
| 1 a 5.329 | 22,931 | 22,158 |

- Na média acumulada de 1 em diante, o ternário passa o binário em **147**. Para todo limite superior a
  partir de 147, a média acumulada da base 3 é menor.
- Olhando valores isolados em vez de médias, o ternário é pior que o binário para exatamente **8.487**
  capacidades, sendo o último trecho de 59.049 a 65.535, e nunca é pior acima de 65.535 (legenda da Figura 2
  de Hayes). O ternário só é estritamente melhor acima de 134.217.727.
- No limite, o binário custa cerca de 5,7 por cento mais que o ternário.

## De onde vem o 642

O TCC diz que a base 3 supera a base 2 "após o valor 642". Esse número está certo para uma curva específica:
a curva suave `b × (log_b N + 1)` sem o piso, como desenhada na Figura 1 do TCC. Essas curvas se cruzam em
N = 642,7. Contagens reais de dígitos são inteiras, e com elas o cruzamento acumulado é 147 e o quadro
ponto a ponto é o acima. Ao citar um cruzamento, diga a qual métrica ele pertence. Veja o
[errata do TCC](../project/thesis-errata.md).

## O que a métrica não mostra

A economia de raiz conta dígitos vezes a raiz. Ela só vira uma afirmação sobre hardware se o custo de um
circuito crescer em proporção à raiz, uma hipótese que o próprio Hayes destaca. Os projetos reais não a
confirmam.

- Os trits do Setun eram guardados em pares de núcleos magnéticos, então, nas palavras de Hayes, "a
  vantagem ternária foi desperdiçada".
- Etiemble, em ["Ternary circuits: why R=3 is not the Optimal Radix for Computation"](https://arxiv.org/abs/1908.06841)
  (2019), constata que, com tecnologia CNTFET, a razão de transistores entre circuitos ternários e binários
  é em geral maior que log(3)/log(2), e que para somadores e multiplicadores os circuitos ternários são
  sempre superados pelos binários na mesma tecnologia.
- A dissertação de mestrado de Risto, de 2020, [sobre lógica ternária em CNTFET](https://hdl.handle.net/11250/2730022),
  conclui que os somadores de vários trits que ela identificou não superam os somadores binários na soma.

O Ternary Club é, portanto, uma plataforma educacional e exploratória. Ele não afirma que o ternário é mais
rápido ou mais eficiente que o binário, e a [trilha de hardware](../project/hardware.md) existe para testar
a afirmação em vez de supô-la.
