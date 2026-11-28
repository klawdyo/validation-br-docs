---
outline: deep
title: Validar CPF e CNPJ alfanumérico com Zod
description: Veja como validar CPF e CNPJ alfanumérico com Zod em TypeScript, usando isCPF e isCNPJ da validation-br em schemas com .refine().
---

# Integração com Zod

Valide CPF e CNPJ alfanumérico com Zod em TypeScript.

Use o validador de CPF e CNPJ da validation-br — as funções `isCPF` e `isCNPJ` — como predicado de um `.refine()` do [Zod](https://zod.dev/), o validador de esquemas TypeScript-first com suporte nativo a validações customizadas. Veja como plugar esses documentos brasileiros em um schema `zod` em TypeScript e Node.js, cobrindo tanto CPF quanto CNPJ — incluindo o novo formato alfanumérico —, como parte do mesmo schema usado para validar o restante do formulário ou payload, sem depender de bibliotecas adicionais.

## Como validar CPF e CNPJ alfanumérico com Zod

```js
import { z } from 'zod';
import { isCPF } from 'validation-br';

const schema = z.object({
  cpf: z.string().refine(isCPF, { message: 'CPF inválido' }),
});

schema.parse({ cpf: '01234567890' });
```

O mesmo padrão se aplica a CNPJ. Como `isCNPJ` aceita tanto o formato numérico quanto o alfanumérico (novo formato brasileiro, a partir de 2026), nenhum ajuste extra é necessário no schema:

```js
import { z } from 'zod';
import { isCNPJ } from 'validation-br';

const schema = z.object({
  // aceita CNPJ numérico e alfanumérico
  cnpj: z.string().refine(isCNPJ, { message: 'CNPJ inválido' }),
});

schema.parse({ cnpj: '12ABC34501DE35' });
```

## Transformando diretamente para Value Object (`CPF`)

Você também pode encadear `.transform()` para receber a instância do [Value Object](/v2/value-object) `CPF` já tipada via `z.infer`:

```ts
import { z } from 'zod'
import { isCPF } from 'validation-br'
import { CPF } from 'validation-br/cpf'

const cpfSchema = z
  .string()
  .refine(isCPF, { message: 'CPF inválido' })
  .transform((value) => new CPF(value))

const userSchema = z.object({
  cpf: cpfSchema,
})

type User = z.infer<typeof userSchema>

function run(cpf: string) {
  const result = userSchema.safeParse({ cpf })
  if (!result.success) {
    return { valid: false, message: result.error.issues[0].message }
  }
  const user: User = result.data
  return { valid: true, cpf: user.cpf.value, masked: user.cpf.mask() }
}

console.log(run('906.259.666-51')) // -> { valid: true, cpf: '90625966651', masked: '906.259.666-51' }
console.log(run('906.259.666-52')) // -> { valid: false, message: 'CPF inválido' }
```

> Veja também [todas as integrações](/v2/integrations/).
