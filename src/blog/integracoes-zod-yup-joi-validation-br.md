---
outline: deep
sidebar: false
title: "Como usar a validation-br com Zod, Yup e outras 14 libs"
description: "A validation-br tem 16 integrações documentadas com bibliotecas de validação e formulários, de Zod e Valibot a VeeValidate, com exemplos executáveis."
date: 2026-11-28
cover: /blog/integracoes-zod-yup-joi-validation-br-cover.png
tags:
  - zod
  - typescript
  - javascript
  - opensource
aside: false
editLink: false
---

# Como usar a validation-br com Zod, Yup e outras 14 libs

![Capa do post sobre as 16 integrações](/blog/integracoes-zod-yup-joi-validation-br-cover.png)

Com a versão 2.2.0, a documentação da `validation-br` passou a ter 16 integrações com bibliotecas de validação e de formulários. Cada uma também tem um projeto que você pode rodar, na pasta [`examples/`](https://github.com/klawdyo/validation-br/tree/main/examples) do repositório.

## As 16 integrações

| Biblioteca | Onde costuma ser usada | Guia |
| --- | --- | --- |
| Zod | Schemas com inferência de tipos | [Ver](/v2/integrations/zod) |
| Valibot | Schemas modulares e pacote pequeno | [Ver](/v2/integrations/valibot) |
| ArkType | Sintaxe parecida com a do TypeScript | [Ver](/v2/integrations/arktype) |
| TypeBox | JSON Schema com tipos | [Ver](/v2/integrations/typebox) |
| AJV | JSON Schema em APIs | [Ver](/v2/integrations/ajv) |
| Superstruct | Validação declarativa | [Ver](/v2/integrations/superstruct) |
| Effect Schema | Projetos com Effect | [Ver](/v2/integrations/effect-schema) |
| Joi | APIs em Node.js | [Ver](/v2/integrations/joi) |
| Yup | Formulários em React | [Ver](/v2/integrations/yup) |
| VineJS | AdonisJS v6 | [Ver](/v2/integrations/vinejs) |
| TanStack Form | Formulários em vários frameworks | [Ver](/v2/integrations/tanstack-form) |
| VeeValidate | Formulários em Vue.js | [Ver](/v2/integrations/vee-validate) |
| Vuelidate | Vue.js | [Ver](/v2/integrations/vuelidate) |
| Vest | Regras escritas como testes | [Ver](/v2/integrations/vest) |
| Class-Validator | Decorators no NestJS e no TypeORM | [Ver](/v2/integrations/class-validator) |
| Indicative | Versões antigas do AdonisJS | [Ver](/v2/integrations/indicative) |

## Como a integração funciona

Muitas dessas bibliotecas aceitam uma regra criada por você, com nomes como `refine`, `test`, `custom` ou `addFormat`. Em geral basta uma função que devolva `true` ou `false`, e para isso existem o `isCPF`, o `isCNPJ`, o `isCEP` e as demais.

## Exemplo com Zod

```bash
npm install validation-br zod
```

```ts
import { z } from 'zod'
import { isCPF } from 'validation-br'
import { CPF } from 'validation-br/cpf'

const cpfSchema = z
  .string()
  .refine(isCPF, { message: 'CPF inválido' })
  .transform((value) => new CPF(value))

const userSchema = z.object({ cpf: cpfSchema })

type User = z.infer<typeof userSchema>

const user: User = userSchema.parse({ cpf: '906.259.666-51' })

user.cpf.value // -> '90625966651'
user.cpf.mask() // -> '906.259.666-51'
```

O `.refine()` valida o CPF, e o `.transform()` troca o texto por um [value object](/blog/validar-cpf-cnpj-value-objects-typescript). No tipo `User`, o campo `cpf` já aparece como `CPF`.

## Exemplo com Yup

```bash
npm install validation-br yup
```

```ts
import * as yup from 'yup'
import { isCPF } from 'validation-br'

const schema = yup.object({
  cpf: yup
    .string()
    .required()
    .test('is-cpf', 'CPF inválido', (value) => isCPF(value ?? '')),
})

await schema.validate({ cpf: '906.259.666-51' })
// -> { cpf: '906.259.666-51' }
```

Se você usa Joi, escrevi um [tutorial](/blog/como-validar-cpf-com-joi) que vai até uma API com Express.

## Outros documentos

Para outro documento, troque a função. Este schema de empresa valida CNPJ e CEP:

```ts
import { z } from 'zod'
import { isCNPJ, isCEP } from 'validation-br'

const companySchema = z.object({
  cnpj: z.string().refine(isCNPJ, { message: 'CNPJ inválido' }),
  cep: z.string().refine(isCEP, { message: 'CEP inválido' }),
})
```

O `isCNPJ` já aceita o CNPJ alfanumérico.

## Standard Schema ou isCPF?

| Situação | O que usar |
| --- | --- |
| A ferramenta aceita Standard Schema | `cpfSchema()` |
| O CPF é um campo de um schema que você já tem | `isCPF` em uma regra customizada |
| Você quer receber uma instância no final | A regra com uma transformação |

Sobre a primeira opção, veja o post de [Standard Schema](/blog/standard-schema-documentos-brasileiros).

## Rodando os exemplos

Os projetos usam a cópia local da biblioteca, então gere o build na raiz antes:

```bash
git clone https://github.com/klawdyo/validation-br.git
cd validation-br
npm install
npm run build
cd examples/zod
npm install
npm start
```

Cada exemplo testa um CPF válido e outro com o dígito errado.

Se a sua biblioteca não está na lista e aceita uma função de validação, tente o mesmo padrão. Se funcionar, mande o exemplo em um pull request.

## Links

- [Todas as integrações](/v2/integrations)
- [Documentação de Standard Schema v1](/v2/standard-schema)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
