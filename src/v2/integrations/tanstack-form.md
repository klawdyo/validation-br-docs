---
outline: deep
title: Validar CPF e CNPJ com TanStack Form em React, Vue, Solid e Angular
description: Veja como validar CPF e CNPJ no TanStack Form usando Standard Schema v1 (cpfSchema, cnpjSchema) ou funções validadoras com isCPF da validation-br.
---

# Integração com TanStack Form

Valide CPF, CNPJ e documentos brasileiros no TanStack Form com Standard Schema v1 ou validadores customizados.

O [TanStack Form](https://tanstack.com/form) é um gerenciador de formulários *headless* para React, Vue, Solid e Angular. Como o TanStack Form suporta **Standard Schema v1** nativamente, você pode passar `cpfSchema()` e `cnpjSchema()` direto em `validators`, ou usar uma função validadora simples com `isCPF`.

## Forma recomendada: Standard Schema v1 (sem *adapters*)

```tsx
import { useForm } from '@tanstack/react-form'
import { cpfSchema, cnpjSchema } from 'validation-br/standard-schema'

const form = useForm({
  defaultValues: { cpf: '', cnpj: '' },
})

// Valida o CPF a cada alteração com a mensagem padrão da ValidationBRError
<form.Field
  name="cpf"
  validators={{ onChange: cpfSchema() }}
/>

// Valida o CNPJ (numérico ou alfanumérico) com mensagem customizada
<form.Field
  name="cnpj"
  validators={{ onChange: cnpjSchema({ message: 'CNPJ inválido' }) }}
/>
```

## Usando função validadora com `isCPF` (headless / `@tanstack/form-core`)

```ts
// Exemplo de integração do validation-br com o TanStack Form (modo headless via @tanstack/form-core).
// O mesmo contrato de validators funciona em @tanstack/react-form, @tanstack/vue-form, @tanstack/solid-form etc.
import { FieldApi, FormApi } from '@tanstack/form-core'
import { isCPF } from 'validation-br'

// Função validadora reutilizável que retorna undefined quando válido ou a mensagem de erro quando inválido.
const validateCPF = ({ value }: { value: string }) =>
  isCPF(value) ? undefined : 'CPF inválido'

// Cria uma instância headless do formulário e do campo cpf, atualiza o valor e executa a validação.
async function run(cpf: string) {
  const form = new FormApi({
    defaultValues: { cpf: '' },
  })
  form.mount()

  const field = new FieldApi({
    form,
    name: 'cpf',
    validators: {
      onChange: validateCPF,
    },
  })
  field.mount()

  // Simula a alteração do campo (que dispara o validador onChange) e lê os erros do estado do campo.
  field.handleChange(cpf)
  await field.validate('change')

  const errors = field.state.meta.errors
  return {
    valid: errors.length === 0,
    errors,
  }
}

// Testa um CPF válido e um CPF com dígito verificador inválido.
console.log(await run('906.259.666-51')) // -> { valid: true, errors: [] }
console.log(await run('906.259.666-52')) // -> { valid: false, errors: [ 'CPF inválido' ] }
```

> Saiba mais em [Standard Schema (v1)](/v2/standard-schema/) ou veja [todas as integrações](/v2/integrations/).
