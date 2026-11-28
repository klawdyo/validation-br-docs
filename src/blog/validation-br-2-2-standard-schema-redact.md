---
outline: deep
sidebar: false
title: "validation-br 2.2: suporte nativo ao Standard Schema v1, método .redact() para LGPD e 16 integrações prontas"
description: "Conheça as novidades da validation-br v2.1 e v2.2: suporte nativo ao Standard Schema v1 sem adapters, ocultação de dados sensíveis com .redact(), validação de e-mail segura contra ReDoS e exemplos com 16 bibliotecas."
date: 2026-11-28
tags:
  - typescript
  - javascript
  - opensource
  - brasil
cover: /blog/validation-br-2-2-cover.png
---

# validation-br 2.2: suporte nativo ao Standard Schema v1, método `.redact()` para LGPD e 16 integrações prontas

Conheça tudo o que chegou nas versões 2.1 e 2.2 da `validation-br` e como aproveitar no seu projeto TypeScript e JavaScript.

<img src="/blog/validation-br-2-2-cover.png" alt="Capa do lançamento validation-br 2.2" style="width: 100%; border-radius: 14px; margin: 16px 0 28px;" />

A [**validation-br**](https://github.com/klawdyo/validation-br) acabou de receber duas atualizações importantes (**v2.1.0** e **v2.2.0**) que levam a validação de documentos brasileiros para outro nível no ecossistema JavaScript/TypeScript — mantendo **zero dependências de runtime**, build duplo (**ESM + CommonJS**) e cobertura completa para **21 documentos e formatos brasileiros** (incluindo CPF, CNPJ numérico e alfanumérico, Chave Pix, Pix Copia e Cola, Boleto, CAEPF, CEP, Certidão CNJ, CIB/SINTER, Processo Judicial, NUP17, RENAVAM, entre outros).

Neste post, resumo tudo o que chegou de novo e como aproveitar no seu projeto.

---

## 1. Suporte nativo ao Standard Schema v1 (`validation-br/standard-schema`)

A maior novidade da **v2.2.0** é a implementação nativa da especificação [**Standard Schema v1**](https://standardschema.dev/) através de um subpath dedicado: `validation-br/standard-schema`.

Para quem ainda não acompanhou, o Standard Schema é uma interface comum (criada pelos autores do Zod, Valibot e ArkType) que permite que frameworks e bibliotecas de formulários/APIs consumam qualquer validador diretamente, **sem precisar escrever ou instalar adapters**.

Com isso, você pode passar os schemas da `validation-br` direto para ferramentas como **TanStack Form**, **TanStack Router**, **React Hook Form** (`@hookform/resolvers/standard-schema`), **VeeValidate**, **tRPC**, **Hono** (`@hono/standard-validator`), **ElysiaJS**, **oRPC** e **Next Safe Action**.

### Exemplo com TanStack Form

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

### Exemplo com tRPC (recebendo o Value Object tipado)

Todos os schemas aceitam a opção `output` com 3 modos:

- `'value'` *(padrão)*: retorna a `string` normalizada (ex.: `'90625966651'`);
- `'masked'`: retorna a `string` com máscara (ex.: `'906.259.666-51'`);
- `'object'`: retorna a instância imutável da classe (`CPF`, `CNPJ`, `Boleto`, etc.), com inferência automática de tipo no TypeScript.

```ts
import { initTRPC } from '@trpc/server'
import { cpfSchema } from 'validation-br/standard-schema'

const t = initTRPC.create()

export const appRouter = t.router({
  findByCpf: t.procedure
    .input(cpfSchema({ output: 'object' }))
    .query(({ input }) => {
      // `input` já chega tipado como instância de CPF
      return {
        normalized: input.value, // '90625966651'
        masked: input.mask(), // '906.259.666-51'
        redacted: input.redact(), // '***.259.666-**'
      }
    }),
})
```

### Exemplo com Hono (`@hono/standard-validator`)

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

### Mensagens dinâmicas e `createSchema()`

Se quiser personalizar mensagens de erro conforme o tipo de falha, basta passar uma função para `message` recebendo o `ValidationBRError`:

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

Todos os **21 documentos** já têm sua factory pronta (`cpfSchema`, `cnpjSchema`, `boletoSchema`, `pixKeySchema`, `cepSchema`, `carPlateSchema`, etc.). E se você criar um validador próprio estendendo [`Base`](/v2/base), também pode usar `createSchema(SuaClasse)` para ganhar suporte ao Standard Schema v1 sem boilerplate. Veja a [documentação completa de Standard Schema v1](/v2/standard-schema/).

---

## 2. Ocultação parcial de dados sensíveis com `.redact()` (LGPD)

Exibir dados pessoais em telas de confirmação, comprovantes ou logs sem expor o documento inteiro é uma necessidade constante (especialmente pensando em **LGPD**).

Na **v2.1.0**, todos os validadores da biblioteca ganharam o método [`.redact()`](/v2/redact), cada um respeitando o formato e boas práticas do documento:

```ts
import { CPF } from 'validation-br/cpf'
import { CNPJ } from 'validation-br/cnpj'
import { Email } from 'validation-br/email'
import { Phone } from 'validation-br/phone'
import { PixKey } from 'validation-br/pix-key'

// CPF segue o padrão Bacen / CGU (oculta os 3 primeiros e os 2 DVs)
new CPF('906.259.666-51').redact()
// -> '***.259.666-**'

// CNPJ mantém os 3 últimos dígitos da raiz e a filial
new CNPJ('11.222.333/0001-81').redact()
// -> '**.***.333/0001-**'

// E-mail oculta parte do usuário e preserva o domínio
new Email('seuemail@gmail.com').redact()
// -> 'se***l@gmail.com'

// Telefone preserva DDI, DDD, dígito 9 (celular) e 2 últimos dígitos
new Phone('(84) 98765-4356').redact()
// -> '+55 84 9****-**56'

// PixKey identifica o tipo automaticamente e delega o .redact()
new PixKey('906.259.666-51').redact()
// -> '***.259.666-**'
```

Como as classes da v2 são [*value objects* imutáveis](/v2/value-object), você valida uma única vez e obtém `.value`, `.mask()` ou `.redact()` sempre que precisar.

---

## 3. Validação de E-mail aderente às RFCs e protegida contra ReDoS

Ainda na **v2.1.0**, a validação de e-mail (`Email` / `isEmail`) foi revisada para seguir os limites e regras das **RFCs 5321, 5322 e 1035**, eliminando vetores de **ReDoS** (*Regular Expression Denial of Service*) e ganhando testes de regressão dedicados. Além disso, `isEmail` passou a ser exportada diretamente no entry point principal da biblioteca.

---

## 4. 16 exemplos prontos com as principais bibliotecas do mercado

Se o seu projeto já usa outra biblioteca de validação ou formulários e você quer integrar a `validation-br`, agora temos **16 integrações documentadas de ponta a ponta** em [`/v2/integrations/`](/v2/integrations/) (com projetos executáveis na pasta [`examples/`](https://github.com/klawdyo/validation-br/tree/main/examples)):

- **Schemas:** [Zod](/v2/integrations/zod), [Valibot](/v2/integrations/valibot), [ArkType](/v2/integrations/arktype), [TypeBox](/v2/integrations/typebox), [AJV](/v2/integrations/ajv), [Superstruct](/v2/integrations/superstruct), [Effect Schema](/v2/integrations/effect-schema), [Joi](/v2/integrations/joi) e [Yup](/v2/integrations/yup)
- **Formulários e Frameworks:** [TanStack Form](/v2/integrations/tanstack-form), [VineJS (AdonisJS v6)](/v2/integrations/vinejs), [VeeValidate](/v2/integrations/vee-validate), [Vuelidate](/v2/integrations/vuelidate), [Vest](/v2/integrations/vest), [Class-Validator (NestJS/TypeORM)](/v2/integrations/class-validator) e [Indicative](/v2/integrations/indicative)

---

## Como instalar ou atualizar

```bash
npm install validation-br
# ou
yarn add validation-br
```

> **Migrando da v1.x?** As funções de atalho (`isCPF`, `isCNPJ`, etc.) continuam funcionando normalmente. Para quem usava os submódulos, veja o [guia completo de migração](/v2/migration) explicando a mudança para classes imutáveis.

---

## Links úteis

- **Documentação oficial:** [validation-br.js.org](https://validation-br.js.org/)
- **Guia do Standard Schema:** [/v2/standard-schema/](/v2/standard-schema/)
- **Guia de Ofuscação (LGPD):** [/v2/redact](/v2/redact)
- **Repositório no GitHub:** [github.com/klawdyo/validation-br](https://github.com/klawdyo/validation-br)

Se a biblioteca te ajuda no dia a dia, uma ⭐ no GitHub ajuda muito o projeto a chegar em mais devs! Feedbacks, sugestões de novos documentos ou PRs com mais exemplos são sempre bem-vindos.

---

[← Voltar para o blog](/blog/)
