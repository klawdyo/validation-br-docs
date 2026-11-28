---
outline: deep
sidebar: false
title: "Validar CPF e CNPJ com value objects em TypeScript"
description: "Use as classes da validation-br para validar uma vez e carregar o documento já normalizado pelo sistema. As funções isCPF e isCNPJ continuam disponíveis."
date: 2026-09-17
cover: /blog/validar-cpf-cnpj-value-objects-typescript-cover.png
tags:
  - typescript
  - value-object
  - cpf
  - cnpj
aside: false
editLink: false
---

# Validar CPF e CNPJ com value objects em TypeScript

![Capa do post sobre value objects de CPF e CNPJ](/blog/validar-cpf-cnpj-value-objects-typescript-cover.png)

Na `validation-br` cada documento é uma classe que funciona como um value object, e é o meu jeito preferido de validar CPF e CNPJ. Se você prefere funções, o `isCPF` e o `isCNPJ` continuam lá, e falo deles no final.

## Criando um CPF

O construtor tira a pontuação e valida o número. Se o CPF for inválido, ele lança uma exceção e o objeto não é criado.

```ts
import { CPF } from 'validation-br/cpf'

const cpf = new CPF('906.259.666-51')

cpf.value // -> '90625966651'
cpf.toString() // -> '90625966651'
cpf.mask() // -> '906.259.666-51'
```

Então toda instância de `CPF` que chega ao seu código já foi validada. O `.value` é somente leitura. Para trabalhar com outro número, crie outra instância.

## Usando a classe nos tipos

Em vez de receber o CPF como `string`, a sua entidade pode pedir um `CPF`:

```ts
import { CPF } from 'validation-br/cpf'

class User {
  constructor(
    readonly name: string,
    readonly cpf: CPF,
  ) {}
}

function createUser(name: string, rawCpf: string): User {
  return new User(name, new CPF(rawCpf))
}
```

Assim a conversão fica na entrada do sistema, como em um controller. O restante do código recebe o CPF pronto e não precisa validar de novo.

No TypeScript há um porém: ele compara tipos pela estrutura, e as classes de documento são parecidas entre si. Não conte com o compilador para impedir que um documento seja passado no lugar de outro.

## Tratando os erros

As exceções de validação herdam de `ValidationBRError`. Algumas falhas têm uma classe própria, o que permite mostrar uma mensagem diferente para cada caso:

```ts
import { CPF } from 'validation-br/cpf'
import ValidationBRError, {
  EmptyValueException,
} from 'validation-br/_exceptions/ValidationBRError'

function parseCpf(input: string): CPF | { error: string } {
  try {
    return new CPF(input)
  } catch (error) {
    if (error instanceof EmptyValueException) {
      return { error: 'Informe o CPF' }
    }
    if (error instanceof ValidationBRError) {
      return { error: error.message }
    }
    throw error
  }
}
```

Estes são alguns exemplos:

| Entrada | Exceção | Mensagem |
| --- | --- | --- |
| `''` | `EmptyValueException` | Valor não preenchido |
| `'123'` | `TooShortException` | Número de caracteres muito curto |
| `'11111111111'` | `RepeatedSequenceException` | Sequência de números repetidos não permitida |
| `'90625966652'` | `InvalidChecksumException` | Dígito verificador inválido |

## O que mais a classe faz

Além de validar, a instância aplica a máscara. Os métodos estáticos calculam os dígitos verificadores e geram números para teste:

```ts
import { CNPJ } from 'validation-br/cnpj'

const cnpj = new CNPJ('12.ABC.345/01DE-35')

cnpj.value // -> '12ABC34501DE35' (para o banco)
cnpj.mask() // -> '12.ABC.345/01DE-35' (para a tela)

CNPJ.checksum('12ABC34501DE') // -> '35' (só os dígitos verificadores)
CNPJ.fake() // instância válida para testes
```

## Gravando no banco

Grave o `.value` e crie o objeto de novo quando ler o registro:

```ts
type UserRow = { name: string; cpf: string }

const toRow = (user: User): UserRow => ({
  name: user.name,
  cpf: user.cpf.value,
})

const fromRow = (row: UserRow): User => new User(row.name, new CPF(row.cpf))
```

Faça essa conversão de forma explícita. Se você passar a instância direto no `JSON.stringify`, o resultado são os campos internos da classe.

## isCPF e isCNPJ

Quando você só precisa de `true` ou `false`, como em um filtro ou na regra de uma biblioteca de formulários, importe as funções direto do pacote:

```ts
import { isCPF, isCNPJ } from 'validation-br'

isCPF('906.259.666-51') // -> true
isCNPJ('11222333000181') // -> true

const rows = ['90625966651', '12345678900']
const validRows = rows.filter(isCPF) // -> ['90625966651']
```

Elas usam as mesmas regras das classes. Por dentro, tentam criar a instância e devolvem `false` se der erro.

Para escolher entre os dois:

| Você precisa | Use |
| --- | --- |
| Guardar o documento ou passar adiante | `new CPF(value)` |
| Saber o motivo do erro | `new CPF(value)` com `try/catch` |
| Formatar o documento depois | `new CPF(value)` |
| Filtrar ou contar valores válidos | `isCPF(value)` |
| Criar uma regra no Joi, Zod ou Yup | `isCPF` |

Os outros documentos da biblioteca funcionam da mesma forma. Se você usava as funções antigas dos submódulos, veja o [guia de migração](/v2/migration).

## Links

- [Value objects na validation-br](/v2/value-object)
- [Documentação do validador de CPF](/v2/cpf)
- [Documentação do validador de CNPJ](/v2/cnpj)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
