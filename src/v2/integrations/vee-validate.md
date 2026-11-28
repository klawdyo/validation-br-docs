---
outline: deep
title: Validar CPF e CNPJ com VeeValidate no Vue.js
description: Veja como validar CPF e documentos brasileiros em formulários Vue.js com VeeValidate usando defineRule() ou o suporte nativo ao Standard Schema v1 da validation-br.
---

# Integração com VeeValidate

Valide CPF, CNPJ e documentos brasileiros em formulários Vue.js com VeeValidate.

O [VeeValidate](https://vee-validate.logaretm.com/) é uma das bibliotecas mais populares para validação de formulários no Vue.js. Você pode registrar regras customizadas globais com `defineRule()` reaproveitando `isCPF`, ou usar diretamente os schemas nativos do [Standard Schema v1](/v2/standard-schema/) (`cpfSchema()`, `cnpjSchema()`).

## Exemplo com `defineRule`

```ts
// Exemplo de integração do validation-br com o VeeValidate.
// VeeValidate é uma das bibliotecas mais populares para validação de formulários no Vue.js.
import { defineRule, validate } from 'vee-validate'
import { isCPF } from 'validation-br'

// Registra globalmente a regra customizada "cpf" reaproveitando isCPF do validation-br.
defineRule('cpf', (value: unknown) => {
  if (typeof value !== 'string' || !isCPF(value)) {
    return 'CPF inválido'
  }
  return true
})

// Executa a função validate do VeeValidate aplicando a regra "cpf" registrada acima.
async function run(cpf: string) {
  const result = await validate(cpf, 'cpf')
  return {
    valid: result.valid,
    errors: result.errors,
  }
}

// Testa um CPF válido e um CPF com dígito verificador inválido.
console.log(await run('906.259.666-51')) // -> { valid: true, errors: [] }
console.log(await run('906.259.666-52')) // -> { valid: false, errors: [ 'CPF inválido' ] }
```

## Alternativa sem boilerplate: Standard Schema v1

Com `validation-br/standard-schema`, o VeeValidate valida o campo diretamente sem precisar registrar regras globais:

```ts
import { useField } from 'vee-validate'
import { cpfSchema } from 'validation-br/standard-schema'

const { value: cpf, errorMessage } = useField('cpf', cpfSchema({ message: 'CPF inválido' }))
```

> Saiba mais em [Standard Schema (v1)](/v2/standard-schema/) ou veja [todas as integrações](/v2/integrations/).
