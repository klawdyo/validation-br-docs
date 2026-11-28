---
outline: deep
title: Validar CPF e CNPJ com Indicative (AdonisJS)
description: Veja como registrar regras customizadas de CPF e CNPJ no Indicative (AdonisJS legado) usando isCPF da validation-br com validator.extend().
---

# Integração com Indicative

Valide CPF e documentos brasileiros em aplicações que utilizam Indicative (AdonisJS legado).

O [Indicative](https://github.com/poppinss/indicative) foi a biblioteca padrão de validação do AdonisJS em versões anteriores (para AdonisJS v6, veja [VineJS](/v2/integrations/vinejs)). Com `validator.extend()`, você registra uma regra customizada reaproveitando `isCPF` da `validation-br`.

## Exemplo completo com Indicative

```js
// Exemplo de integração do validation-br com o Indicative.
// Indicative é a biblioteca padrão de validação usada no AdonisJS (versões legadas).
import { validator } from 'indicative'
import { isCPF } from 'validation-br'

// Registra uma regra customizada "cpf" reaproveitando a validação do validation-br.
validator.extend('cpf', {
  async: false,
  validate(data, field) {
    const value = data.original[field]
    return typeof value === 'string' && isCPF(value)
  },
})

// Define o mapa de regras exigindo o campo cpf válido.
const rules = {
  cpf: 'required|cpf',
}

// Executa validateAll com mensagem customizada para a regra "cpf".
async function run(cpf) {
  try {
    const value = await validator.validateAll({ cpf }, rules, {
      'cpf.cpf': 'CPF inválido',
    })
    return { valid: true, value }
  } catch (errors) {
    return { valid: false, errors }
  }
}

// Testa um CPF válido e um CPF com dígito verificador inválido.
console.log(await run('906.259.666-51')) // -> { valid: true, value: { cpf: '906.259.666-51' } }
console.log(await run('906.259.666-52')) // -> { valid: false, errors: [...] }
```

> Veja também [todas as integrações](/v2/integrations/).
