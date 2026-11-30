---
sidebar_position: 6
title: Linguagem TRUMAN
---

# Linguagem TRUMAN

A TRUMAN (Ternary stRUctured prograMming lANguage) é uma linguagem estruturada para a TAYLOR. O compilador
transforma código-fonte `.tru` em código TERRY legível e o monta com a biblioteca da TERRYC em um programa
`.ter`. A semântica da máquina vem da [visão geral da máquina](machine.mdx) e a das expressões da
[referência da TERRY](terry.md). Esta página cobre o que a TRUMAN acrescenta, seguindo o contrato em
[`truman.md`](https://github.com/ternary-club/truman/blob/main/spec/truman.md).

## Estrutura léxica

O código é UTF-8. `#` inicia um comentário que vai até o fim da linha. As quebras de linha terminam as
instruções e a indentação é livre. Uma instrução também pode terminar onde a palavra-chave que fecha o seu
bloco (`end`, `elif`, `else` ou um braço de `when`) aparece na mesma linha. Os nomes seguem
`[a-z_][a-z0-9_]*`, com no máximo 48 caracteres, e as palavras-chave e os nomes das funções embutidas são
reservados. Os literais usam as formas da TERRY (decimal, `0t`, `0b`, `0h`, `'c'`), mais `"strings"` e `true`,
`false` e `unknown`. Um literal numérico pode ter no máximo 162 trits. As colunas nos diagnósticos contam
pontos de código Unicode, como as da TERRYC.

As palavras-chave são `const var func end return if then elif else while do for to step when is less equal
greater break continue and or not xor true false unknown trit tryte word triple`.

## Tipos

| Tipo | Largura | Observações |
|---|---|---|
| `trit` | 1 trit, guardado em um tryte | |
| `tryte` | 9 trits | |
| `word` | 27 trits | O tipo padrão das expressões e das constantes sem tipo. |
| `triple` | 81 trits | Apenas armazenamento, atribuição, `+`, `-`, `*`, comparações (incluindo `<=>`) e `print`. |
| `T[N]` | `N` elementos de `T` (exceto `triple`) | Vetores de tamanho fixo. |
| `T[]` | uma palavra com um endereço | Parâmetros de vetor, passados por referência. |

Os trileanos são trits: `false` é -1, `unknown` é 0 e `true` é 1. A atribuição ajusta o valor à largura do
alvo, como a máquina faz, e a aritmética é calculada na largura do valor produzido, exatamente como na TERRY:

- Um alvo `tryte`, `word` ou `triple` calcula a expressão na sua própria largura.
- Um alvo `trit` calcula na largura de tryte e depois ajusta o resultado a um trit.
- Passar um argumento é uma atribuição ao parâmetro, e devolver um valor é uma atribuição ao resultado da
  função.
- Em um contexto `triple`, `+`, `-` e `*` trabalham com 81 trits. Todo outro operador recebe operandos que
  não são triples e trabalha na largura de word.
- Os operandos de `<`, `<=`, `>`, `>=`, `==` e `!=` são calculados como words, ou como triples quando algum
  deles é triple. `<=>` trabalha na largura produzida, ou com 81 trits quando algum operando é triple.
- As condições e os sujeitos de `when` são words, ou triples quando a expressão é triple. Os índices e os
  argumentos das funções embutidas são words, exceto que `print` também aceita um triple.

Um vetor nunca é um valor: ele é indexado, passado a um parâmetro `T[]` ou entregue a uma função embutida.

## Declarações

```text
const limit = 100
var total: word = 0
var name: tryte[16] = "TRUMAN"
var table: word[4] = {1, 2, 3, 4}

func square(x: word): word
    return x * x
end
```

- `const` é resolvido em tempo de compilação, como word. A sua expressão pode usar literais, constantes
  anteriores, todos os operadores e `len`.
- `var` precisa de um tipo. No nível superior é global, e o seu inicializador deve ser uma expressão
  constante. Dentro de uma função é local e é inicializado toda vez que a sua declaração executa (zero por
  padrão). O inicializador de um vetor é uma lista de constantes, ou uma string para um vetor `tryte`, e os
  demais elementos são zero.
- Uma variável local é visível da sua declaração até o fim do seu bloco. Dentro de uma função, um nome não
  pode ser declarado de novo enquanto estiver visível. Uma local pode esconder uma global.
- As funções recebem até quatro parâmetros e podem devolver um `trit`, `tryte` ou `word`. Os parâmetros são
  escalares que não sejam `triple`, ou referências `T[]`. Passar um vetor onde se espera `T[]` passa o seu
  endereço, e um literal string passa o endereço de um vetor `tryte` constante.
- Chegar ao fim de uma função que devolve valor devolve 0.
- A execução começa em `func main()`, que não recebe parâmetros e não devolve valor. Retornar de `main`
  encerra com status 0, e `exit(n)` encerra com `n`.

## Instruções

| Instrução | Significado |
|---|---|
| `x = e`, `x op= e` | Atribuição a uma variável, elemento de vetor ou parâmetro. `x op= e` é `x = x op (e)`, com o índice do elemento avaliado uma vez. |
| `f(args)` | Chamada, descartando o resultado. |
| `return [e]` | Retorna da função. |
| `if c then ... elif c then ... else ... end` | Executa o primeiro ramo cuja condição é `true`. `false` e `unknown` pulam o ramo. |
| `when e is less: ... equal: ... greater: ... end` | Desvio de três vias pelo sinal de `e`. Os braços podem ser omitidos e vir em qualquer ordem, cada um no máximo uma vez. `false:`, `unknown:` e `true:` são sinônimos. |
| `while c do ... end` | Repete enquanto `c` é `true`. |
| `for i = a to b [step s] do ... end` | Laço contado. `i` deve ser uma variável word já declarada, e `s` uma constante diferente de zero (padrão 1). `a` e depois `b` são avaliados uma vez, antes do primeiro teste. Executa enquanto `i <= b`, ou `i >= b` para passo negativo, somando `s` após cada passada, de modo que no fim `i` guarda o primeiro valor que falhou no teste. |
| `break`, `continue` | Sai do laço mais interno ou o reinicia. `continue` em um laço `for` vai para o passo. |

Uma condição é `true` quando o seu valor é positivo, então uma condição trileana executa só em `true`, e um
número executa quando é maior que zero.

## Expressões

A TRUMAN usa os operadores e a precedência da TERRY, sem o operador quaternário, `@`, memória e registradores
(`when` é o desvio de três vias), mais os seguintes, que ligam mais fraco que `<=>`, em ordem.

| Operadores | Resultado |
|---|---|
| `<` `<=` `>` `>=` `==` `!=` | Trileano `true` ou `false` (nunca `unknown`), a partir da comparação exata. |
| `not` | Negação de Kleene de um trileano. |
| `and` | AND de Kleene (mínimo). |
| `or` `xor` | OR de Kleene (máximo) e XOR. |

As comparações não encadeiam: `a < b < c` é um erro. `not`, `and`, `or` e `xor` são o `-`, `&`, `|` e `^` da
TERRY: em trileanos são os conectivos de Kleene, e em valores mais largos trabalham trit a trit.

As chamadas de função são expressões, `f(a, b)`. Os argumentos são avaliados da esquerda para a direita, e as
chamadas dentro de uma mesma expressão também. Um valor lido à esquerda de uma chamada é lido antes de a
chamada executar.

## Funções embutidas

| Função | Efeito |
|---|---|
| `print(e)` | Escreve `e` em decimal (`WRITE_INT`, formato 0). Um triple é escrito em decimal um caractere por vez (`WRITE_CHAR`). |
| `print_trits(e)` | Escreve os trits balanceados de `e` (formato 1). |
| `print_char(c)` | Escreve um caractere. |
| `print_str(a)`, `print_str(a, n)` | Escreve os caracteres de um vetor de trytes, todos ou os primeiros `n`. Um literal string ou uma variável vetor `tryte` dispensa `n`, um parâmetro `T[]` não. |
| `read_char()`, `read_int()` | Lê a entrada. No fim da entrada devolvem 0, e a partir daí `eof()` devolve `true`. |
| `eof()` | `false` até uma leitura encontrar o fim da entrada. |
| `open(path, n, mode)` | Abre o arquivo nomeado pelos primeiros `n` trytes de `path` (modo 0 leitura, 1 escrita). Devolve um identificador ou um erro negativo. |
| `read(h, a, n)`, `write(h, a, n)` | Move até `n` bytes entre um arquivo e um vetor de trytes. Devolve a quantidade ou um erro negativo. |
| `close(h)` | Fecha um arquivo. Devolve 0 ou um erro negativo. |
| `len(a)` | A quantidade de elementos de uma variável vetor, uma constante. Um parâmetro `T[]` não tem comprimento conhecido. |
| `exit(n)` | Encerra o programa com status `n`. |

Os erros são os códigos de erro do hospedeiro do contrato da TAYLOR. Veja as [chamadas ao hospedeiro](host-calls.mdx).

## Convenção de chamada e quadros

- Os argumentos vão de `3a` a `3d` e o resultado em `3a`, como o contrato da TAYLOR define. Um argumento ou
  resultado `trit` ou `tryte` é passado como word. As linhas `e` e `f` são preservadas pela função chamada, e
  a linha `f` guarda o ponteiro do quadro atual. O código TRUMAN nunca escreve na linha `e`.
- As variáveis locais e os parâmetros ficam em um quadro em uma pilha de quadros da TRUMAN: uma região de
  6.561 trytes reservada depois dos dados (`truman_frames`), com o próximo endereço livre na palavra
  `truman_top`. A pilha de hardware guarda endereços de retorno, o `3f` de quem chama e temporários de
  expressão.
- Um quadro guarda os parâmetros, depois as variáveis locais, depois os temporários que carregam resultados de
  chamadas e valores lidos antes de uma chamada. Todo quadro ocupa pelo menos uma palavra.
- Na entrada, uma função salva `3f`, toma da pilha de quadros um quadro do seu tamanho e copia os parâmetros
  para ele. No retorno, libera o quadro e restaura `3f`. A recursão funciona, então, até a profundidade que a
  pilha de quadros permitir. Um quadro que terminaria além da região encerra o programa com status de saída
  98. Cada chamada também ocupa seis trytes da pilha de hardware (o endereço de retorno e o `3f` salvo), então
  uma memória de hospedeiro pequena demais para isso falha com `STACK` antes de a pilha de quadros encher.
- A função `name` é o rótulo TERRY `F` seguido do nome com cada `_` escrito como `U` (`read_line` vira
  `FreadUline`), e a global `name` é a variável TERRY `v_name`. O TERRY escrito à mão combinado com a saída da
  TRUMAN pode chamar funções TRUMAN, e o inverso, seguindo a mesma convenção.

## Saída

O TERRY gerado é legível e estável, e o bloco de TERRY de cada instrução TRUMAN começa com um comentário `#`
que cita a linha de origem. Os diagnósticos usam o formato da TERRYC, `arquivo:linha:coluna: error: mensagem`,
todos de uma vez, ou JSON com `--json`. O status de saída é 1 quando há erros.

```sh
truman prog.tru [-o prog.ter] [--emit-terry prog.try] [--json] [--check]
```

Para um passeio pela tradução, veja [Um programa TRUMAN](../tutorials/truman-program.mdx).
