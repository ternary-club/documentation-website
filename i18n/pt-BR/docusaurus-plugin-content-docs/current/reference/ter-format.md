---
sidebar_position: 4
title: "Formato .ter"
---

# O formato `.ter`

Um arquivo `.ter` é um programa da TAYLOR. Esta é a versão 1 do formato, um formato novo, criado para este
projeto porque não existe padrão para arquivos de programas ternários. Tudo no cabeçalho é binário
little-endian. Tudo depois dele é ternário codificado em binário.

## Cabeçalho

| Deslocamento | Tamanho | Campo |
|---|---|---|
| 0 | 4 | Número mágico, os bytes ASCII `TERN`. |
| 4 | 1 | Versão maior do formato (1). |
| 5 | 1 | Versão menor do formato (0). |
| 6 | 1 | Versão maior da ISA (1). |
| 7 | 1 | Versão menor da ISA (0). |
| 8 | 8 | Ponto de entrada, um endereço de tryte de 64 bits com sinal. |
| 16 | 4 | Quantidade de segmentos. |
| 20 | | A tabela de segmentos, depois as cargas e depois um CRC-32 (IEEE) de todos os bytes anteriores. |

## Segmentos

Cada entrada da tabela de segmentos tem 32 bytes.

| Deslocamento | Tamanho | Campo |
|---|---|---|
| 0 | 1 | Tipo: `1` carga, `2` símbolos, `3` mapa de fontes. |
| 1 | 7 | Reservado, zero. |
| 8 | 8 | Endereço de carga, um endereço de tryte de 64 bits com sinal. |
| 16 | 8 | Comprimento em trytes, 64 bits sem sinal. |
| 24 | 8 | Comprimento da carga em bytes, 64 bits sem sinal. |

As cargas vêm depois da tabela, em ordem.

Uma carga do tipo **carga** é o fluxo de trits dos seus trytes, do trit menos significativo para o mais
significativo, empacotado em quatro trits por byte a partir dos bits baixos. O último byte é preenchido com
`01`, que é um trit zero. Cada trit usa a codificação `00` para `-`, `01` para `0` e `10` para `+`. Um `11`
é carregado como um tryte inválido, que só causa falha quando é lido.

As cargas de **símbolos** e de **mapa de fontes** são JSON em UTF-8 definido pelo contrato da TERRYC, e os
ambientes de execução as ignoram.

## Regras de carregamento

Um ambiente de execução rejeita um número mágico ou um CRC inválido como erro de carregamento. Uma versão
maior mais nova do formato ou da ISA causa a falha `VERSION`. Tipos de segmento desconhecidos são ignorados.
