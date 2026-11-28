---
outline: deep
title: Validar CPF e CNPJ com ArkType em TypeScript
description: Veja como validar CPF e converter para o Value Object CPF usando ArkType e validation-br em TypeScript com narrow() e pipe().
---

# Integração com ArkType

Valide documentos brasileiros em runtime com ArkType e inferência estática em TypeScript.

O [ArkType](https://arktype.io/) é um validador de runtime com sintaxe inspirada na tipagem nativa do TypeScript e foco em alta performance. Usando `.narrow()` com `isCPF` e encadeando `.pipe()`, você valida o documento e já obtém a instância tipada do [Value Object](/v2/value-object) `CPF`.

## Exemplo completo com ArkType

```ts
// Exemplo de integração do validation-br com o ArkType.
// ArkType é um validador de runtime com sintaxe inspirada na tipagem nativa do TypeScript e foco em performance.
import { type } from 'arktype'
import { isCPF } from 'validation-br'
import { CPF } from 'validation-br/cpf'

// Valida a string com narrow(isCPF) e encadeia pipe para converter no Value Object CPF.
const CpfSchema = type.string
  .narrow((value, ctx) => isCPF(value) || ctx.mustBe('a valid CPF'))
  .pipe((value) => new CPF(value))

// Compõe o schema do objeto usando o schema de CPF definido acima.
const UserSchema = type({
  cpf: CpfSchema,
})

// Infere o tipo de saída (com cpf tipado como instância de CPF).
type User = typeof UserSchema.infer

// Executa o schema e verifica se o retorno é uma instância de type.errors.
function run(cpf: string) {
  const result = UserSchema({ cpf })
  if (result instanceof type.errors) {
    return { valid: false, message: result.summary }
  }
  const user: User = result
  return { valid: true, cpf: user.cpf.value, masked: user.cpf.mask() }
}

// Testa um CPF válido e um CPF com dígito verificador inválido.
console.log(run('906.259.666-51')) // -> { valid: true, cpf: '90625966651', masked: '906.259.666-51' }
console.log(run('906.259.666-52')) // -> { valid: false, message: 'cpf must be a valid CPF (was "906.259.666-52")' }
```

> Veja também [todas as integrações](/v2/integrations/) ou use o suporte nativo ao [Standard Schema v1](/v2/standard-schema/).
