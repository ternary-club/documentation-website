---
sidebar_position: 5
title: Linguagem TERRY
---

# Linguagem TERRY

A TERRY é a linguagem assembly da TAYLOR. A TERRYC monta código-fonte `.try` em programas `.ter`. A máquina
em si (registradores, instruções, falhas, chamadas ao hospedeiro) está descrita na
[visão geral da máquina](machine.mdx), e esta página cobre o que a TERRY acrescenta. O texto autoritativo é o
[`terry.md`](https://github.com/ternary-club/terryc/blob/main/spec/terry.md) do repositório da TERRYC, com uma
gramática executável e uma semântica de referência para os operadores.

## Estrutura do código

Um arquivo-fonte é texto UTF-8 formado por linhas. `#` inicia um comentário que vai até o fim da linha. As
linhas antes do primeiro rótulo formam a **área externa** e só podem conter declarações. As linhas depois
dele formam a **área interna** e só podem conter instruções e rótulos. Há uma declaração, rótulo ou
instrução por linha, exceto que um operador quaternário pode continuar nas linhas seguintes.

## Nomes

| Tipo | Forma | Observações |
|---|---|---|
| Rótulo | `[A-Z][A-Za-z0-9]*` | PascalCase. `Continue` e `End` são reservados. Um rótulo não pode ter a grafia de um mnemônico de instrução. |
| Variável ou constante | `[a-z_][a-z0-9_]*` | Não pode ser palavra-chave nem ter forma de registrador. |
| Registrador | `1a` a `1i`, `2a` a `2i`, `3a` a `3i`, `9a`, `9b`, `9c` | Visões como definidas pela TAYLOR. |
| Palavra-chave | `tryte word triple const store load call goto gosub return push pop` | |
| Mnemônico | Qualquer mnemônico de instrução ou apelido, em maiúsculas | Inicia uma instrução. |

## Literais

| Forma | Significado |
|---|---|
| `123` | Inteiro decimal. |
| `0t1202` | Inteiro sem sinal em base 3, dígitos `0 1 2`. |
| `0bN10` | Inteiro balanceado em base 3, dígitos `N 0 1` (`N` é -1). |
| `0hK7` | Inteiro sem sinal em base 27, no alfabeto de Jones, sem distinguir maiúsculas. |
| `'A'` | O ponto de código Unicode de um caractere. `\n`, `\t`, `\\`, `\'` e `\"` são escapes. |
| `"texto"` | Uma string, apenas como inicializador de vetor. |

Todo literal denota um inteiro, qualquer que seja a largura em que é guardado. Guardar um valor fora da
faixa do destino é um erro. Veja o [heptavintimal](../primer/heptavintimal.md) para o `0h`.

## Declarações

A área externa declara dados.

```text
tryte sugar = 0h5F9
word milk = 0t210 * 2
triple egg = 4
const flour = 0bN10N1
tryte message[] = "Hello"
word table[] = {1, 2, 3}
word buffer[100]
```

- `tryte`, `word` e `triple` reservam memória dessa largura, inicializada por uma expressão constante (zero
  por padrão). Vetores reservam `N` elementos, ou tantos quantos o inicializador tiver.
- `const` não reserva nada. O seu valor é uma expressão constante resolvida na hora da montagem.
- Expressões constantes podem usar literais, constantes, `@nome` e todos os operadores, exceto `<=>` e o
  operador quaternário.
- As variáveis ficam depois do código, na ordem de declaração.

## Instruções

| Instrução | Efeito |
|---|---|
| `Rótulo` | Marca o próximo endereço. |
| `alvo = expr` | Avalia `expr` na largura do alvo e guarda o resultado. |
| `alvo op= expr` | Igual a `alvo = alvo op (expr)` para todo operador diádico `op`. |
| `store endereço reg` | `[endereço] = reg` na largura do registrador (forma do TCC). |
| `load reg endereço` | `reg = [endereço]` na largura do registrador (forma do TCC). |
| `call serviço` | Chamada ao hospedeiro `SYS serviço`. O serviço deve ser uma expressão constante. |
| `goto alvo` | Salta para um rótulo. `alvo` pode ser uma expressão quaternária que resulta em rótulos. |
| `gosub Rótulo`, `return` | Chamada de sub-rotina (`JSR`) e retorno (`RET`). |
| `push reg`, `pop reg` | Empilhar e desempilhar na largura do registrador. |
| `MNEMÔNICO operandos` | Uma instrução de máquina. |

Os alvos são registradores, variáveis, elementos de vetor `nome[índice]` ou memória: `[endereço]` (um tryte),
`word[endereço]` ou `triple[endereço]`. `goto End` encerra o programa com status de saída 0. `Continue`
significa "a próxima instrução" e só faz sentido como desfecho quaternário.

## Expressões

Os operadores, do que liga mais forte ao que liga mais fraco. Todo nível diádico é associativo à esquerda, e
os operadores são lidos pela correspondência mais longa.

| Nível | Operadores | Significado |
|---|---|---|
| 1 | literais, nomes, registradores, `(e)`, `nome[e]`, `[e]`, `word[e]`, `triple[e]`, `@nome` | `@nome` é o endereço de uma variável. |
| 2 | prefixos `-` `~` `+/` `-/` `%\|` `%/` `%-` `/\` `\/` | negar, NOT trit a trit (igual a negar), incrementar, decrementar, é-verdadeiro, é-desconhecido, é-falso, limite inferior, limite superior |
| 3 | `*` `/` `%` | multiplicar, dividir (truncando), módulo (sinal do dividendo) |
| 4 | `+` `-` | somar, subtrair |
| 5 | `&` `\|` `^` `~&` `~\|` `**` `/%` `/+` e as formas lógicas `=&` `=\|` e assim por diante | mínimo, máximo, xor, nand, nor, aceita-qualquer, consenso e soma trit a trit. A forma com `=` produz o sinal do resultado trit a trit, um trileano. |
| 6 | `<=>` | o sinal da diferença exata |
| 7 | `cond ? desfechos` | o operador quaternário |

Toda operação calcula na largura do valor produzido (o alvo da atribuição, ou uma palavra em `goto`, `call`
e endereços), com a semântica da instrução correspondente da TAYLOR. Cada operando é ajustado a essa
largura.

### O operador quaternário

```text
x = a <=> b ?
    < 10
    == 20
    : 30
goto flag =& mask ? > Ready : Continue
```

A condição é avaliada e o seu sinal escolhe um desfecho. Os desfechos são `<`, `==`, `>`, `<=`, `>=`, `!=` e
`:` (o resto). Juntos, eles precisam cobrir cada um dos três sinais exatamente uma vez, e `:` só pode vir por
último. Em um `goto`, os desfechos são rótulos, `Continue` ou `End`. Nos demais casos são expressões. Os
desfechos podem ficar na mesma linha ou nas linhas seguintes.

## Instruções de máquina

Toda instrução também está disponível como um mnemônico simples, então nada da ISA fica inalcançável.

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

Os imediatos são expressões constantes, os destinos de desvio são rótulos, e os apelidos (`AND`, `OR`, `JMPN`
e outros) são aceitos. O assembler escolhe a forma de imediato curta ou longa.

## Tradução das expressões

- Os temporários de expressão usam as linhas de rascunho `g`, `h` e `i` e, para operandos à direita
  aninhados, a pilha, empilhados e desempilhados dentro da instrução. Uma instrução com expressão altera as
  linhas de rascunho, e `sp` é restaurado ao fim de cada instrução.
- Expressões de largura triple aceitam no máximo um operador, e os operandos dele precisam ser registradores
  triple ou constantes. Qualquer coisa maior é um erro.
- Um `BR3` cujos destinos saem da faixa de 9 trits passa por pequenos `JMP` próximos.
- `goto End` salta para um `HALT` colocado depois do código. Os dados vêm em seguida.

## Saída e diagnósticos

A TERRYC escreve um arquivo `.ter` com um segmento de carga (código, depois dados), um segmento de símbolos e
um segmento de mapa de fontes. Uma listagem opcional tem uma linha por instrução, com o endereço, as palavras
heptavintimais, o desmontado e a linha de origem.

Todo problema é informado como `arquivo:linha:coluna: error: mensagem`, todos em uma única execução, e o
status de saída é 1 quando há erros. Com `--json`, os diagnósticos saem como um vetor JSON de objetos com
`line`, `column` e `message`, que os editores e o playground usam.

```bash
terryc program.try -o program.ter --listing program.lst
```
