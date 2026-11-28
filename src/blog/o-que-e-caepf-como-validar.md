---
outline: deep
sidebar: false
title: "O que é CAEPF e como validar em JavaScript e TypeScript"
description: "Entenda o CAEPF, cadastro de atividade econômica da pessoa física, veja como os 14 dígitos são formados e valide o número com a validation-br."
date: 2026-10-13
cover: /blog/o-que-e-caepf-como-validar-cover.png
tags:
  - caepf
  - typescript
  - javascript
  - brasil
aside: false
editLink: false
---

# O que é CAEPF e como validar em JavaScript e TypeScript

![Capa do post sobre o CAEPF](/blog/o-que-e-caepf-como-validar-cover.png)

CAEPF é a sigla de Cadastro de Atividade Econômica da Pessoa Física. É o cadastro da Receita Federal para quem exerce uma atividade econômica como pessoa física, sem CNPJ, e a `validation-br` valida o número dele.

## Quem usa

Os casos mais comuns são o produtor rural e o segurado especial, que é quem trabalha na agricultura em regime de economia familiar. O CAEPF substituiu o antigo CEI e é usado em declarações à Receita Federal e em sistemas como o eSocial.

## Como o número é formado

São 14 dígitos, no formato `000.000.000/000-00`:

| Parte | Tamanho | Conteúdo |
| --- | --- | --- |
| Primeira | 9 | Os 9 primeiros dígitos do CPF do titular |
| Segunda | 3 | Número de ordem da atividade |
| Terceira | 2 | Dígitos verificadores do CAEPF |

Uma pessoa pode ter mais de uma atividade, e o número de ordem diferencia os cadastros. Os dois últimos dígitos são calculados sobre as 12 primeiras posições e não têm relação com os dígitos do CPF.

## Validando

```bash
npm install validation-br
```

```ts
import { isCAEPF } from 'validation-br'

isCAEPF('411.422.600/001-01') // -> true
isCAEPF('41142260000102') // -> false
```

Com a classe `CAEPF`, você tem o valor sem pontuação e a máscara:

```ts
import { CAEPF } from 'validation-br/caepf'

const caepf = new CAEPF('411.422.600/001-01')

caepf.value // -> '41142260000101'
caepf.mask() // -> '411.422.600/001-01'
```

## Como os dígitos verificadores são calculados

O CAEPF usa uma soma ponderada, como o CPF e o CNPJ, com duas diferenças.

Primeiro, o dígito é o próprio resto da divisão por 11, sem a subtração. Se o resto for 10, o dígito é 0.

Depois vem um ajuste. Os dois dígitos são juntados em um número, somados a 12, e o resultado volta para o intervalo de 00 a 99:

```ts
const adjusted = (dv1 * 10 + dv2 + 12) % 100
```

### Um exemplo com números

Vou usar o `411.422.600/001-01`. Para o primeiro dígito, cada uma das 12 primeiras posições é multiplicada por um peso:

| Dígito | 4 | 1 | 1 | 4 | 2 | 2 | 6 | 0 | 0 | 0 | 0 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Peso | 6 | 7 | 8 | 9 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |

A soma dos produtos é 118, e o resto de 118 por 11 é 8.

No segundo dígito, o 8 entra no fim da sequência e os pesos passam a ser `5, 6, 7, 8, 9, 2, 3, 4, 5, 6, 7, 8, 9`. A soma dá 185, com resto 9.

Juntando os dois, temos 89. Com o ajuste, 89 + 12 = 101. Como passou de 99, subtraímos 100 e sobra 1, escrito como `01`.

Por causa disso, a função que calcula o CNPJ não serve para o CAEPF, mesmo os dois tendo 14 dígitos. A [página do validador](/v2/caepf) mostra a conta passo a passo.

Para calcular só os verificadores, passe as 12 primeiras posições sem máscara:

```ts
import { CAEPF } from 'validation-br/caepf'

CAEPF.checksum('411422600001') // -> '01'
```

## Conferindo se o CAEPF é da mesma pessoa

Como o número começa com os 9 primeiros dígitos do CPF, dá para comparar o CAEPF com o CPF informado no cadastro:

```ts
import { CAEPF } from 'validation-br/caepf'
import { CPF } from 'validation-br/cpf'

function belongsTo(caepf: CAEPF, cpf: CPF): boolean {
  return caepf.value.slice(0, 9) === cpf.value.slice(0, 9)
}
```

Essa comparação ajuda quando alguém digita o CAEPF de um parente, por exemplo.

## Gerando um CAEPF para teste

```ts
const sample = CAEPF.fake()
sample.mask()
```

## Onde ele entra no formulário

| Quem | Documento |
| --- | --- |
| Pessoa física | CPF |
| Pessoa jurídica | CNPJ |
| Atividade econômica de pessoa física sem CNPJ | CAEPF |

Se o seu sistema atende produtores rurais, crie um campo para o CAEPF com a validação dele. Nem todos terão CNPJ.

## Links

- [Documentação do validador de CAEPF](/v2/caepf)
- [Documentação do validador de CPF](/v2/cpf)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
