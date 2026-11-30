---
sidebar_position: 2
title: Errata do TCC
---

# Errata do TCC

O TCC de 2021, "Virtualização de uma Arquitetura Ternária" (IESB, aprovado em 29/11/2021), é a origem deste
projeto. Ele permanece como foi entregue, e esta página lista o que ele errou, a afirmação correta e a fonte.
Os números de tabelas e seções se referem ao TCC.

:::note
Os itens 1 a 3 tratam dos argumentos a favor do ternário (seções 2.1 e 2.2). Os itens 4 a 8 tratam de
detalhes de notação, tabelas e código. Os valores da economia de raiz foram calculados para este projeto e
coincidem com a contagem publicada por Hayes, e o resto vem da leitura do TCC contra as suas próprias tabelas
e contra o código de 2021.
:::

## 1. A previsão de Moore de 1965 (seção 2.2)

**TCC:** Gordon Moore previu em 1965 que os transistores de um chip dobrariam a cada dezoito meses.

**Afirmação correta:** o artigo de Moore de 1965 previa que o número dobraria a cada ano. Ele revisou o
período para dois anos em 1975, e os dezoito meses costumam ser atribuídos a David House.

**Situação: precisa de conferência.** A pesquisa do projeto não cobriu este ponto. Confira no
[artigo de 1965](https://web.archive.org/web/20090126170054/http://download.intel.com/museum/Moores_Law/Articles-Press_Releases/Gordon_Moore_1965_Article.pdf)
de Moore ("Cramming more components onto integrated circuits", Electronics) antes de se apoiar nele.

## 2. "A base 3 supera a base 2 após o 642" (seção 2.1, Figura 1)

**TCC:** o ponto exato em que a base 3 se torna mais econômica que a base 2 é após o valor 642.

**Afirmação correta:** 642 é o cruzamento das curvas sem piso b(log_b N + 1) desenhadas na Figura 1, e o texto
não diz isso. Com contagens inteiras de dígitos, o cruzamento acumulado é 147, e a base 3 ainda perde em
8.487 capacidades abaixo de 65.536 (Hayes). Os valores da Tabela 1 do TCC estão certos.

**Fonte:** Hayes, ["Third Base"](http://bit-player.org/extras/bph-publications/AmSci-2001-11-Hayes-ternary.pdf),
American Scientist 89(6), 2001, pp. 490 a 494 (legenda da Figura 2 para a contagem). Veja a
[economia de raiz](../primer/radix-economy.md).

## 3. Economia de raiz e eficiência do hardware (seções 2.1 e 2.2)

**TCC:** a base 3 é "consequentemente mais eficaz" como base dos blocos atômicos de um computador, e sistemas
de base 3 consomem menos energia e ocupam menos espaço.

**Afirmação correta:** a economia de raiz é uma afirmação sobre um modelo de custo, não sobre circuitos. Ela
supõe que o custo do circuito cresce com a raiz, o que o próprio Hayes ressalva. Etiemble (2019) e Risto
(2020) constataram que somadores CNTFET ternários não superam os binários.

**Fontes:** Etiemble, ["Ternary circuits: why R=3 is not the Optimal Radix for Computation"](https://arxiv.org/abs/1908.06841);
Risto, [dissertação de mestrado, Universidade do Sudeste da Noruega, 2020](https://hdl.handle.net/11250/2730022),
capítulo 7.

## 4. Unidades de tamanho (seção 2.8, Tabela 4)

**TCC:** os tamanhos do kitri, do metri, do gitri e do tetri são escritos como expoentes empilhados (3^7 e
3^7 com mais um 2, 3 e 4 acima).

**Afirmação correta:** lidos como expoentes empilhados, eles significam 3^49 e maiores. Os tamanhos
pretendidos são 3^7 (2.187), 3^14 (4.782.969), 3^21 (10.460.353.203) e 3^28 (22.876.792.454.961) trytes. Os
valores decimais impressos na tabela são os pretendidos.

## 5. Dígitos heptavintimais (seção 2.5 e Tabela 6)

**TCC:** os dígitos são de 0 a 9 e de A a Q, e a tabela de prefixos de literais os lista sem o `N`.

**Afirmação correta:** a lista pula o `N`, então só 26 dígitos aparecem. A v1 troca o alfabeto de propósito
pelo de Jones, `0123456789ABCDEFGHKMNPRTVXZ`, que deixa de fora as letras confundíveis.

**Fonte:** Jones, [Heptavintimal](https://homepage.divms.uiowa.edu/~jones/ternary/hept.shtml). Veja o
[heptavintimal](../primer/heptavintimal.md).

## 6. Exemplo de literal balanceado (seção 4.4)

**TCC:** o exemplo `const flour 0b!10!1` usa `!` para o dígito negativo.

**Afirmação correta:** o dígito da base balanceada é `N`, como a própria Tabela 6 diz (`0bN10N1`). Na v1, a
declaração é `const flour = 0bN10N1`.

## 7. A tabela de opcodes (seção 3.3, Tabela 5)

**TCC:** a Tabela 5 lista 31 operações com operandos de registrador.

**Afirmação correta:** a tabela difere da lista de opcodes da TAYLOR de 2021 no código (18 operações, um
operando de endereço) e dos slides da defesa. Por exemplo, o HALT é 13 na tabela e 014 no mock do playground
da época. A v1 substitui tudo isso por uma única definição, o
[conjunto de instruções da TAYLOR](../reference/isa.mdx).

## 8. LOAD (seção 3.3, Tabela 5)

**TCC:** o LOAD "carrega o valor na memória".

**Afirmação correta:** o LOAD move um valor da memória para um registrador. A instrução da v1 é `LD`, com
`ST` para o sentido oposto.
