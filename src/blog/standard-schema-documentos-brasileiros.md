---
outline: deep
sidebar: false
title: "validation-br agora tem suporte ao Standard Schema v1"
description: "A validation-br implementa o Standard Schema v1. Passe cpfSchema e cnpjSchema direto para TanStack Form, tRPC ou Hono, sem escrever adapters manuais."
date: 2026-11-28
cover: /blog/standard-schema-documentos-brasileiros-cover.png
tags:
  - standard-schema
  - typescript
  - javascript
  - brasil
aside: false
editLink: false
---

# validation-br agora tem suporte ao Standard Schema v1

![Capa do post sobre Standard Schema](/blog/standard-schema-documentos-brasileiros-cover.png)

A versão 2.2.0 da `validation-br` saiu hoje com suporte ao Standard Schema v1, no subcaminho `validation-br/standard-schema`. Agora dá para passar um schema de CPF ou CNPJ direto para várias ferramentas, sem escrever um adapter.

## O que é o Standard Schema

O [Standard Schema](https://standardschema.dev/) é uma interface criada pelos autores do Zod, do Valibot e do ArkType. As ferramentas que a suportam aceitam qualquer validador que siga essa interface.

Entre elas estão TanStack Form, TanStack Router, React Hook Form (com `@hookform/resolvers/standard-schema`), VeeValidate, tRPC, Hono, ElysiaJS, oRPC e Next Safe Action. Você não precisa instalar o pacote da especificação, e a `validation-br` continua sem dependências de runtime.

```bash
npm install validation-br
```

## TanStack Form

```tsx
import { useForm } from '@tanstack/react-form'
import { cpfSchema, cnpjSchema } from 'validation-br/standard-schema'

const form = useForm({
  defaultValues: { cpf: '', cnpj: '' },
})

<form.Field
  name="cpf"
  validators={{ onChange: cpfSchema() }}
/>

<form.Field
  name="cnpj"
  validators={{ onChange: cnpjSchema({ message: 'CNPJ inválido' }) }}
/>
```

## Opção output

Os schemas aceitam a opção `output`, que define o que sai depois da validação:

| Valor | Resultado |
| --- | --- |
| `'value'` (padrão) | Texto sem pontuação, como `'90625966651'` |
| `'masked'` | Texto com máscara, como `'906.259.666-51'` |
| `'object'` | Instância da classe, como `CPF` ou `CNPJ` |

Com `'object'`, o TypeScript já sabe qual é a classe.

## tRPC

Neste exemplo uso `output: 'object'`, e o handler recebe um `CPF` pronto:

```ts
import { initTRPC } from '@trpc/server'
import { cpfSchema } from 'validation-br/standard-schema'

const t = initTRPC.create()

export const appRouter = t.router({
  findByCpf: t.procedure
    .input(cpfSchema({ output: 'object' }))
    .query(({ input }) => {
      // `input` chega tipado como instância de CPF
      return {
        normalized: input.value, // '90625966651'
        masked: input.mask(), // '906.259.666-51'
        redacted: input.redact(), // '***.259.666-**'
      }
    }),
})
```

Se você ainda não conhece as classes, veja o post sobre [value objects](/blog/validar-cpf-cnpj-value-objects-typescript).

## Hono

```ts
import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { cepSchema } from 'validation-br/standard-schema'

const app = new Hono()

app.post('/enderecos', sValidator('json', cepSchema()), (c) => {
  const cep = c.req.valid('json') // '59066090'
  return c.json({ cep })
})
```

Cada schema valida um texto. Por isso, nesse exemplo o corpo da requisição é uma string JSON, como `"59066-090"`. Se o corpo for um objeto com vários campos, use uma biblioteca para descrever o objeto ou valide um campo de cada vez.

## Mensagens de erro

Na opção `message` você pode passar um texto ou uma função. A função recebe o erro, então dá para tratar o campo vazio de um jeito e o documento inválido de outro:

```ts
import { EmptyValueException } from 'validation-br/_exceptions/ValidationBRError'
import { cpfSchema } from 'validation-br/standard-schema'

const cpf = cpfSchema({
  message: (error) =>
    error instanceof EmptyValueException
      ? 'O CPF é obrigatório'
      : `CPF inválido (${error.message})`,
})
```

Sem a opção, a mensagem é a da exceção, em português.

## Os 21 documentos

Os 21 validadores têm o seu schema, como `cpfSchema`, `cnpjSchema`, `cepSchema`, `phoneSchema` e `carPlateSchema`. A lista completa está na [documentação de Standard Schema](/v2/standard-schema).

## Validadores criados por você

A função `createSchema` recebe qualquer classe que estenda `Base`. Para o [validador de RG de São Paulo](/blog/criar-validador-rg-sp-typescript), fica assim:

```ts
import { createSchema } from 'validation-br/standard-schema'
import { RGSaoPaulo } from './rg-sao-paulo'

export const rgSchema = createSchema(RGSaoPaulo)
```

As opções `output` e `message` funcionam da mesma forma.

## Ferramentas sem suporte

Se a ferramenta não suporta Standard Schema, mas aceita uma função de validação, continue usando o `isCPF`. A [página de integrações](/v2/integrations) tem vários exemplos.

## Links

- [Documentação de Standard Schema v1](/v2/standard-schema)
- [Classe Base](/v2/base)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
