---
outline: deep
title: Validar CPF e CNPJ com TypeBox (JSON Schema / Fastify / ElysiaJS)
description: Veja como registrar formatos customizados no FormatRegistry do TypeBox usando validation-br e decodificar strings para o Value Object CPF em TypeScript.
---

# Integração com TypeBox

Valide documentos brasileiros em JSON Schemas compatíveis com OpenAPI, Fastify e ElysiaJS usando TypeBox.

O [TypeBox](https://github.com/sinclairzx81/typebox) gera JSON Schemas compatíveis com OpenAPI com inferência estática de tipos em TypeScript. Registrando `isCPF` no `FormatRegistry` e combinando com `Type.Transform`, você valida o payload e faz a conversão bidirecional (`Decode`/`Encode`) entre `string` e o [Value Object](/v2/value-object) `CPF`.

## Exemplo completo com TypeBox

```ts
// Exemplo de integração do validation-br com o TypeBox.
// TypeBox gera JSON Schemas compatíveis com OpenAPI e inferência estática de tipos (muito usado com Fastify e ElysiaJS).
import { Type, FormatRegistry, type StaticDecode } from '@sinclair/typebox'
import { Value } from '@sinclair/typebox/value'
import { isCPF } from 'validation-br'
import { CPF } from 'validation-br/cpf'

// Registra o formato "cpf" no FormatRegistry do TypeBox usando isCPF.
FormatRegistry.Set('cpf', isCPF)

// Valida pelo formato "cpf" e define a conversão bidirecional (Decode/Encode) para o Value Object CPF.
const CpfSchema = Type.Transform(Type.String({ format: 'cpf' }))
  .Decode((value) => new CPF(value))
  .Encode((cpf) => cpf.value)

// Compõe o schema do objeto compatível com JSON Schema / OpenAPI.
const UserSchema = Type.Object({
  cpf: CpfSchema,
})

// Infere o tipo decodificado (com cpf tipado como instância de CPF).
type User = StaticDecode<typeof UserSchema>

// Verifica se o payload é válido com Value.Check e, se for, decodifica para o tipo User.
function run(cpf: string) {
  const input = { cpf }
  if (!Value.Check(UserSchema, input)) {
    const firstError = Value.Errors(UserSchema, input).First()
    return { valid: false, message: firstError?.message }
  }
  const user: User = Value.Decode(UserSchema, input)
  return { valid: true, cpf: user.cpf.value, masked: user.cpf.mask() }
}

// Testa um CPF válido e um CPF com dígito verificador inválido.
console.log(run('906.259.666-51')) // -> { valid: true, cpf: '90625966651', masked: '906.259.666-51' }
console.log(run('906.259.666-52')) // -> { valid: false, message: "Expected string to match 'cpf' format" }
```

> Veja também [todas as integrações](/v2/integrations/).
