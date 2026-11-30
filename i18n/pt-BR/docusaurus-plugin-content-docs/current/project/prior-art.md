---
sidebar_position: 1
title: Relação com trabalhos anteriores
---

# Relação com trabalhos anteriores

A TAYLOR não é a primeira máquina ternária e não pretende substituir nenhuma delas. Ela mantém o seu próprio
conjunto de instruções e alinha as suas convenções com os trabalhos abaixo: inteiros balanceados, nomes e
tabelas de operadores de Jones, o heptavintimal de Jones, uma comparação que produz um trit e tamanhos de 9 e
27 trits. Esta página se baseia nas notas de pesquisa do projeto e diz onde uma fonte não pôde ser lida.

## Máquinas históricas

**Setun** (Universidade Estatal de Moscou, 1958). Descrito por Brusentsov e colegas
([visão geral em inglês](https://www.computer-museum.ru/english/setun.htm),
[o artigo original, em russo](https://www.computer-museum.ru/histussr/setun2.htm)). Ternário balanceado,
palavras de 9 e de 18 trits, instruções de 9 trits e 24 instruções, com três saltos condicionais sobre o
sinalizador de sinal ômega (`-1`, `0`, `+1`). Cerca de 50 máquinas foram construídas, e a produção parou em
1965. Não tinha assembler, e usavam-se interpretadores. O desvio de três vias da TAYLOR sobre um trit de
sinal tem aqui o seu precedente direto.

**Setun-70** (1970). Introduziu o tryte de 6 trits e um projeto de duas pilhas para a programação
estruturada, no estilo de Dijkstra. É o modelo histórico para a ideia por trás da TRUMAN, uma linguagem
estruturada para uma máquina ternária.

**TERNAC** (SUNY Buffalo, início dos anos 1970). Uma máquina ternária balanceada emulada em hardware binário,
o que a torna o precedente mais próximo da própria TAYLOR. Hayes data o projeto de 1973. As fontes divergem
sobre como foi emulada: a Wikipédia diz FORTRAN em um Burroughs B1700, e Jones diz microcódigo em um
microengine binário, com cada palavra ternária guardada em duas palavras binárias. O artigo de Frieder de
1972 não pôde ser lido para decidir.

## O trabalho de Jones

As [páginas de ternário](https://homepage.divms.uiowa.edu/~jones/ternary/) de Douglas W. Jones são a origem
de boa parte do vocabulário da TAYLOR: o conjunto de operadores e as suas tabelas-verdade, o alfabeto
heptavintimal, o ternário codificado em binário de 2 bits e a biblioteca `libtern`. O seu **Trillium** é uma
proposta preliminar de ISA com palavra de 9 trits, inteiros em complemento de 3 e um status com sinal,
overflow e vai-um. A TAYLOR escolheu inteiros balanceados, pelas razões dadas na
[introdução](../primer/numbers.md).

## Projetos modernos

| Projeto | O que é | Como a TAYLOR difere |
|---|---|---|
| ART-9 (POSTECH, DATE 2022) | Núcleo RISC de 9 trits com 24 instruções e um fluxo de compilação a partir de C para RISC-V. Balanceado. | Tamanho e ideia de comparação semelhantes, mas sem código público para alinhar. |
| REBEL-2 e REBEL-6 (Universidade do Sudeste da Noruega) | Núcleos ternários balanceados, com uma ULA de 2 trits fabricada no Tiny Tapeout e um projeto de instruções de 32 trits ainda não congelado. | Registradores e instruções bem maiores, e a especificação ainda muda. |
| 5500FP (La Rosa, 2026) | Uma ISA de 24 trits e 120 instruções em uma placa FPGA. | ISA não pública além de um artigo curto. |
| Máquinas virtuais amadoras | Tunguska, SBTCVM, Triador e outras. | Nenhuma define um contrato estável e testado; veja as notas de pesquisa para a lista. |

Nenhum deles é um padrão estável, completo e mantido, e é por isso que a TAYLOR mantém a sua própria ISA. O
REBEL e os seus autores formam a comunidade ativa mais próxima, e a trilha de hardware reutilizará o trabalho
aberto de síntese deles onde ajudar.

## Trabalhos da indústria e de dispositivos

O pedido de patente CN119652311A da Huawei e o artigo de CMOS ternário da UNIST e da Samsung são trabalhos de
dispositivo e de portas lógicas, e usam outras convenções de valores (a patente usa valores não balanceados).
Eles não são evidência de CPUs ternárias iminentes e não são tratados assim aqui. Só a parte descritiva da
patente e os metadados do artigo foram lidos.

## O que a TAYLOR acrescenta

- Um único contrato legível por máquina, com um modelo formal executável e um corpus de conformidade
  executado em todos os ambientes de execução.
- Um assembler, uma linguagem estruturada, um playground no navegador e a autoinicialização (bootstrapping)
  como partes de um mesmo toolchain.
- Uma documentação gerada a partir do contrato.
