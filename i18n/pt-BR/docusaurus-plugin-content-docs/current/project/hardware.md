---
sidebar_position: 3
title: Trilha de hardware
---

# Trilha de hardware

:::note Em andamento
Esta trilha está sendo construída. Esta página descreve o que está planejado e ainda não relata resultados.
:::

O TCC imaginava um computador ternário físico. A forma realista desse objetivo são dois trabalhos, e nenhum
deles afirma que o hardware ternário é mais eficiente que o binário. A página de
[economia de raiz](../primer/radix-economy.md) explica por que essa afirmação pede medições em vez de uma
suposição.

## Um núcleo FPGA

Uma implementação em SystemVerilog do núcleo TAYLOR v1, no repositório `ternary-club/taylor-hdl`.

- Os trits são codificados em binário, com a mesma codificação `00`, `01`, `10` dos arquivos `.ter`, então a
  lógica é ternária por construção, ainda que os fios sejam binários.
- O decodificador de instruções é gerado a partir do `isa.json`, a mesma definição por trás desta
  documentação.
- O núcleo executa o corpus de conformidade em simulação com o Verilator.
- A ideia é sintetizá-lo com Yosys e nextpnr para uma placa barata que as ferramentas abertas suportem, e
  executar nela um programa hello world carregado como arquivo `.ter`.

Já existem núcleos FPGA ternários balanceados, entre eles o ART-9 e o 5500FP. Veja os
[trabalhos anteriores](prior-art.md).

## Um estudo de portas CNTFET

Um estudo em SPICE de portas ternárias feitas de transistores de efeito de campo de nanotubo de carbono, com
o modelo CNFET de Stanford: o inversor ternário padrão, os inversores positivo e negativo, as portas de
mínimo e de máximo e um meio-somador.

- O estudo documenta o modelo, a sua licença e as restrições do simulador. A página do modelo recomenda o
  HSPICE, e se simuladores abertos conseguem executá-lo é algo que o estudo precisa testar.
- Ele compara as portas com equivalentes binários, para que os números possam ser lidos ao lado das
  afirmações.
- Ele se apoia em Risto (2020), Etiemble (2019) e nos projetos de portas de Lin, Kim e Lombardi, e reaproveita
  ferramentas abertas dessa comunidade sempre que possível.

Não há fabricação planejada. Não existe fábrica pública de CNTFET, e os próprios resultados de Risto não
mostram vantagem em somadores.

## Situação

Nenhuma das duas partes tem resultados para relatar ainda. Esta página será reescrita com as medições quando
elas existirem.
