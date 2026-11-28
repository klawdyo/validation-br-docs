---
outline: deep
title: Standard Schema (v1) para documentos brasileiros — validation-br
description: Valide CPF, CNPJ alfanumérico, CEP, Boleto, Chave Pix e outros 16 documentos brasileiros com Standard Schema v1 em TanStack Form, React Hook Form, VeeValidate, tRPC e Hono, com TypeScript, Value Objects e zero dependencies.
---

# Standard Schema (v1)

Valide documentos brasileiros diretamente em TanStack Form, React Hook Form, VeeValidate, tRPC, Hono e qualquer ferramenta compatível com Standard Schema v1 — sem *adapters* e com zero dependências.

O **[Standard Schema v1](https://standardschema.dev/)** é uma especificação aberta criada pelos autores de Zod, Valibot e ArkType para padronizar a interface de bibliotecas de validação no ecossistema JavaScript e TypeScript. A `validation-br` implementa essa especificação nativamente no subpath dedicado `validation-br/standard-schema`, mantendo **zero dependencies** de runtime, tipagem estrutural completa em **TypeScript** e suporte nativo a **ES Modules (ESM)** e **CommonJS (CJS)**.

Por que o Standard Schema v1 combina tão bem com a `validation-br`? Porque qualquer framework ou biblioteca de formulários e APIs que adota o padrão — como **TanStack Form**, **TanStack Router**, **React Hook Form** (`@hookform/resolvers/standard-schema`), **VeeValidate**, **tRPC**, **Hono** (`@hono/standard-validator`), **ElysiaJS**, **oRPC** e **Next Safe Action** — passa a consumir os validadores de documentos brasileiros diretamente, sem precisar escrever *adapters* manuais nem embrulhar `isCPF`/`isCNPJ` dentro de outra biblioteca só para validar um campo. Além disso, você pode optar por receber a string normalizada, a string mascarada ou a própria instância do **[Value Object](/v2/value-object)** já tipada.

## Importação

O subpath `validation-br/standard-schema` funciona tanto em **ESM** quanto em **CommonJS**, com *tree-shaking* e sem exigir a instalação de `@standard-schema/spec`:

```ts
// ES Modules
import { cpfSchema, cnpjSchema } from 'validation-br/standard-schema'

// CommonJS
const { cpfSchema, cnpjSchema } = require('validation-br/standard-schema')
```

## Uso básico com frameworks compatíveis

Cada um dos 21 documentos da biblioteca possui uma função *factory* que devolve um schema pronto para ser passado diretamente ao validador da ferramenta que você já utiliza no front-end ou no back-end.

### TanStack Form

No **TanStack Form** (`@tanstack/react-form`, `@tanstack/vue-form`, `@tanstack/solid-form`, `@tanstack/angular-form`), basta passar o schema diretamente em `validators`:

```tsx
import { useForm } from '@tanstack/react-form'
import { cpfSchema, cnpjSchema } from 'validation-br/standard-schema'

// Inicializa o formulário com os valores iniciais como string
const form = useForm({
  defaultValues: { cpf: '', cnpj: '' },
})

// Valida o CPF a cada alteração usando a mensagem padrão da ValidationBRError
<form.Field
  name="cpf"
  validators={{ onChange: cpfSchema() }}
/>

// Valida o CNPJ (numérico ou alfanumérico) com mensagem de erro customizada
<form.Field
  name="cnpj"
  validators={{ onChange: cnpjSchema({ message: 'CNPJ inválido' }) }}
/>
```

### tRPC

No **tRPC**, combinar `.input()` com `output: 'object'` entrega a instância do **Value Object** já validada e tipada diretamente no handler da procedure — pronta para acessar `.value`, `.mask()` e [`.redact()`](/v2/redact):

```ts
import { initTRPC } from '@trpc/server'
import { cpfSchema } from 'validation-br/standard-schema'

const t = initTRPC.create()

export const appRouter = t.router({
  // Usa output: 'object' para receber o Value Object CPF já validado no handler
  findByCpf: t.procedure
    .input(cpfSchema({ output: 'object' }))
    .query(({ input }) => {
      // `input` é tipado automaticamente como instância de CPF
      return {
        normalized: input.value, // ex.: '90625966651'
        masked: input.mask(), // ex.: '906.259.666-51'
        redacted: input.redact(), // ex.: '***.259.666-**'
      }
    }),
})
```

### Hono (`@hono/standard-validator`)

Em APIs com **Hono**, use o middleware `@hono/standard-validator` para validar parâmetros ou payloads de entrada:

```ts
import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { cepSchema } from 'validation-br/standard-schema'

const app = new Hono()

// Valida o corpo JSON usando o padrão output: 'value' (string normalizada sem hífen)
app.post('/enderecos', sValidator('json', cepSchema()), (c) => {
  const cep = c.req.valid('json') // ex.: '59066090'
  return c.json({ cep })
})
```

### React Hook Form e VeeValidate

O mesmo schema funciona diretamente em **React Hook Form** (via `@hookform/resolvers/standard-schema`) e em **VeeValidate** (`useField` / `useForm` com suporte nativo a Standard Schema v1), sem adaptadores adicionais:

```ts
import { useField } from 'vee-validate'
import { cpfSchema } from 'validation-br/standard-schema'

// No Vue / VeeValidate, passe o schema diretamente para useField
const { value: cpf, errorMessage } = useField('cpf', cpfSchema({ message: 'CPF inválido' }))
```

## Opções (`SchemaOptions`)

Todos os schemas aceitam um objeto opcional de configuração:

```ts
interface SchemaOptions {
  output?: 'value' | 'masked' | 'object'
  message?: string | ((error: ValidationBRError) => string)
}
```

### 1. Formato de saída (`output`)

Define o tipo e o formato do valor entregue ao seu código quando a validação passa:

- **`'value'` (padrão):** entrega a `string` normalizada (`instance.value`, ex.: `'90625966651'`). Ideal para formulários, URLs, JSON e persistência em banco de dados.
- **`'masked'`:** entrega a `string` formatada com máscara (`instance.mask()`, ex.: `'906.259.666-51'`). Quando o documento não possui máscara (ex.: `Email`, `UF`), devolve `instance.value`.
- **`'object'`:** entrega a instância do **[Value Object](/v2/value-object)** (`CPF`, `CNPJ`, `Boleto`, etc.), com inferência automática de tipo (`StandardSchemaV1<string, CPF>`). Ideal para APIs, tRPC, Hono e arquiteturas orientadas a domínio (DDD).

```ts
import { cpfSchema } from 'validation-br/standard-schema'

// Padrão: string normalizada (.value) -> '90625966651'
const normalized = cpfSchema()

// String formatada com máscara (.mask()) -> '906.259.666-51'
const masked = cpfSchema({ output: 'masked' })

// Instância do Value Object -> CPF { value: '90625966651' }
const asObject = cpfSchema({ output: 'object' })
```

### 2. Mensagem de erro (`message`)

Por padrão, quando a validação falha, o schema retorna a mensagem original da exceção `ValidationBRError` lançada pelo documento (ex.: `'Valor não preenchido'`, `'Dígito verificador inválido'`, `'Formato inválido'`, `'Número de caracteres muito curto'`, etc.).

Você pode sobrescrever a mensagem passando uma `string` fixa ou uma função que recebe o `ValidationBRError`:

```ts
import { EmptyValueException } from 'validation-br/_exceptions/ValidationBRError'
import { cpfSchema } from 'validation-br/standard-schema'

// Mensagem fixa
const fixedMessage = cpfSchema({ message: 'Informe um CPF válido' })

// Mensagem dinâmica por tipo de erro
const dynamicMessage = cpfSchema({
  message: (error) =>
    error instanceof EmptyValueException
      ? 'O CPF é obrigatório'
      : `CPF inválido (${error.message})`,
})
```

> Inputs que não são `string` (como `null`, `undefined`, números ou objetos) são tratados com segurança sem lançar exceção, retornando o erro correspondente a `InvalidFormatException` (ou a `message` customizada).

## Principais schemas na prática

Veja exemplos rápidos dos documentos mais usados no dia a dia de aplicações brasileiras:

```ts
import {
  cpfSchema,
  cnpjSchema,
  cepSchema,
  pixKeySchema,
  boletoSchema,
} from 'validation-br/standard-schema'

// CPF normalizado (sem pontos ou traço) para persistência
const cpfParaBanco = cpfSchema()

// CNPJ (aceita formato numérico e alfanumérico 2026) devolvendo string mascarada
const cnpjFormatado = cnpjSchema({ output: 'masked', message: 'CNPJ inválido' })

// CEP normalizado (8 dígitos) para consulta de endereço
const cepLimpo = cepSchema()

// Chave Pix como Value Object (permite ler pix.type: 'cpf' | 'cnpj' | 'email' | 'phone' | 'evp')
const chavePix = pixKeySchema({ output: 'object' })

// Boleto como Value Object (permite ler boleto.bank, boleto.amount e boleto.expiresAt)
const boleto = boletoSchema({ output: 'object' })
```

## `createSchema`: criando schemas a partir de qualquer classe `Base`

Todos os 21 schemas prontos são construídos sobre `createSchema(DocumentClass, options?)`, que também é exportado caso você queira gerar schemas dinamicamente ou adicionar suporte ao Standard Schema v1 a uma classe própria que estenda [Base](/v2/base):

```ts
import { Base } from 'validation-br/base'
import { CPF } from 'validation-br/cpf'
import { createSchema } from 'validation-br/standard-schema'

// Cria um schema explicitamente a partir de uma classe da própria validation-br
const cpf = createSchema(CPF, { output: 'object', message: 'CPF inválido' })

// Ou a partir de uma subclasse customizada de Base do seu domínio
class Matricula extends Base {
  protected _mask = '0000-0'
  // Implemente normalize(), validate() e redact() conforme sua regra de negócio
}

// Ganha suporte completo ao Standard Schema v1 sem escrever boilerplate
const matriculaSchema = createSchema(Matricula)
```

## Todos os 21 schemas disponíveis

Lista completa para referência rápida: `boletoSchema`, `caepfSchema`, `carPlateSchema`, `cbiSinterSchema`, `cepSchema`, `certidaoSchema`, `cnhSchema`, `cnpjSchema`, `cpfSchema`, `emailSchema`, `judicialProcessSchema`, `nup17Schema`, `phoneSchema`, `pisSchema`, `pixCopyPasteSchema`, `pixKeySchema`, `postalTrackCodeSchema`, `renavamSchema`, `tituloEleitorSchema`, `ufSchema`, `uuidSchema`.

| Schema | Documento / Classe |
| --- | --- |
| `boletoSchema` | [Boleto](/v2/boleto) (linha digitável e código de barras) |
| `caepfSchema` | [CAEPF](/v2/caepf) |
| `carPlateSchema` | [CarPlate](/v2/carplate) (placa antiga e Mercosul) |
| `cbiSinterSchema` | [CBISinter](/v2/cbi_sinter) (CIB/SINTER) |
| `cepSchema` | [CEP](/v2/cep) |
| `certidaoSchema` | [Certidao](/v2/certidao) (matrícula CNJ) |
| `cnhSchema` | [CNH](/v2/cnh) |
| `cnpjSchema` | [CNPJ](/v2/cnpj) (numérico e alfanumérico) |
| `cpfSchema` | [CPF](/v2/cpf) |
| `emailSchema` | [Email](/v2/email) |
| `judicialProcessSchema` | [JudicialProcess](/v2/judicial-process) (processo judicial CNJ) |
| `nup17Schema` | [NUP17](/v2/nup17) (protocolo federal) |
| `phoneSchema` | [Phone](/v2/phone) (telefone brasileiro) |
| `pisSchema` | [PIS](/v2/pis-pasep) (PIS, PASEP, NIS e NIT) |
| `pixCopyPasteSchema` | [PixCopyPaste](/v2/pix-copy-paste) (BR Code) |
| `pixKeySchema` | [PixKey](/v2/pix-key) (CPF, CNPJ, e-mail, telefone ou EVP) |
| `postalTrackCodeSchema` | [PostalTrackCode](/v2/postal-track-code) (rastreamento dos Correios) |
| `renavamSchema` | [Renavam](/v2/renavam) |
| `tituloEleitorSchema` | [TituloEleitor](/v2/tituloEleitor) |
| `ufSchema` | [UF](/v2/uf) (Unidade Federativa) |
| `uuidSchema` | [UUID](/v2/uuid) (UUID v4) |

## Tipos TypeScript exportados

O subpath `validation-br/standard-schema` também exporta todos os tipos TypeScript relacionados, sem exigir a instalação de `@standard-schema/spec`:

- `StandardSchemaV1`
- `StandardSchemaV1Props`
- `StandardSchemaV1Result`
- `StandardSchemaV1SuccessResult`
- `StandardSchemaV1FailureResult`
- `StandardSchemaV1Issue`
- `StandardSchemaV1PathSegment`
- `StandardSchemaV1Types`
- `DocumentConstructor`
- `SchemaFactory`
- `SchemaOptions`
- `SchemaOutputMode`
- `SchemaMessageResolver`
