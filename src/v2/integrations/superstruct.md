---
outline: deep
title: Validar CPF e CNPJ com Superstruct em TypeScript
description: Veja como validar CPF e fazer coerção para o Value Object CPF com Superstruct e validation-br em TypeScript usando refine() e coerce().
---

# Integração com Superstruct

Valide documentos brasileiros em runtime com Superstruct e coerção para Value Objects.

O [Superstruct](https://docs.superstructjs.org/) oferece uma API declarativa para validação de dados em runtime em TypeScript e JavaScript. Combinando `refine(string(), 'cpf', isCPF)` com `coerce()`, você valida o documento e já obtém a instância do [Value Object](/v2/value-object) `CPF` tipada na saída.

## Exemplo completo com Superstruct

```ts
// Exemplo de integração do validation-br com o Superstruct.
// Superstruct é conhecido pela API declarativa e mensagens de erro customizáveis para validação em runtime.
import {
  coerce,
  instance,
  object,
  refine,
  string,
  validate,
  type Infer,
} from 'superstruct'
import { isCPF } from 'validation-br'
import { CPF } from 'validation-br/cpf'

// Valida a string com refine(isCPF) e usa coerce para converter no Value Object CPF.
const CpfString = refine(string(), 'cpf', isCPF)
const CpfStruct = coerce(instance(CPF), CpfString, (value) => new CPF(value))

// Compõe a estrutura do objeto usando o CpfStruct.
const UserStruct = object({
  cpf: CpfStruct,
})

// Infere o tipo de saída (com cpf tipado como instância de CPF).
type User = Infer<typeof UserStruct>

// Executa validate com { coerce: true } para aplicar a coerção e retornar uma tupla [error, data].
function run(cpf: string) {
  const [error, user] = validate({ cpf }, UserStruct, { coerce: true })
  if (error || !user) {
    return { valid: false, message: error?.message }
  }
  const typedUser: User = user
  return { valid: true, cpf: typedUser.cpf.value, masked: typedUser.cpf.mask() }
}

// Testa um CPF válido e um CPF com dígito verificador inválido.
console.log(run('906.259.666-51')) // -> { valid: true, cpf: '90625966651', masked: '906.259.666-51' }
console.log(run('906.259.666-52')) // -> { valid: false, message: 'At path: cpf -- Expected a `CPF` instance, but received: "906.259.666-52"' }
```

> Veja também [todas as integrações](/v2/integrations/).
