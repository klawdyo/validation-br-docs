---
outline: deep
title: Validar CPF e CNPJ com Vest em JavaScript e TypeScript
description: Veja como estender o enforce do Vest com isCPF e isCNPJ da validation-br para criar suítes declarativas de validação de formulários.
---

# Integração com Vest

Valide documentos brasileiros em suítes declarativas no estilo de testes unitários com Vest.

O [Vest](https://vestjs.dev/) é uma biblioteca de validação declarativa inspirada em testes unitários, muito usada em formulários React e agnóstica de framework. Basta registrar `isCPF` (ou `isCNPJ`, `isCEP` e as outras funções da `validation-br`) em `enforce.extend()` para usá-la nas suas suítes de validação.

## Exemplo completo com Vest

```ts
// Exemplo de integração do validation-br com o Vest.
// Vest é uma biblioteca declarativa de validação inspirada em testes unitários, muito usada em formulários React e agnóstica de framework.
import { create, enforce, test } from 'vest'
import { isCPF } from 'validation-br'

// Estende o enforce do Vest com a regra customizada isCPF reaproveitando o validation-br.
enforce.extend({ isCPF })

// Declara a suíte de validação no estilo de testes unitários para o campo cpf.
const suite = create((data: { cpf: string }) => {
  test('cpf', 'CPF é obrigatório', () => {
    enforce(data.cpf).isNotBlank()
  })

  test('cpf', 'CPF inválido', () => {
    enforce(data.cpf).isCPF()
  })
})

// Executa a suíte para um valor e extrai o status de validade e as mensagens de erro do campo cpf.
function run(cpf: string) {
  const result = suite({ cpf })
  return {
    valid: result.isValid(),
    errors: result.getErrors('cpf'),
  }
}

// Testa um CPF válido e um CPF com dígito verificador inválido.
console.log(run('906.259.666-51')) // -> { valid: true, errors: [] }
console.log(run('906.259.666-52')) // -> { valid: false, errors: [ 'CPF inválido' ] }
```

> Veja também [todas as integrações](/v2/integrations).
