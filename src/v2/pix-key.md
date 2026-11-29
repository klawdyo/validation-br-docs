---
outline: deep
title: Chave Pix: validador e gerador de chave (CPF, e-mail, EVP)
description: Valide e gere chave Pix em JavaScript, TypeScript e Node.js, com reconhecimento automático de CPF, CNPJ, e-mail, telefone e chave aleatória (EVP).
---

# PIX Key

Valide e gere chave Pix com reconhecimento automático em JavaScript e TypeScript.

Use o validador de chave Pix para reconhecer automaticamente CPF, CNPJ, e-mail, telefone ou chave aleatória (EVP), e o gerador de chave Pix para criar valores de teste, com implementação completa em JavaScript, TypeScript e Node.js na validation-br. A chave Pix é o apelido que identifica uma conta bancária no Pix, e o validador descobre sozinho qual desses tipos foi informado. É o mais indicado para campos genéricos de "chave Pix" em formulários de pagamento, já que evita perguntar ao usuário qual tipo de chave ele está informando.

<DocPlayground
  placeholder="Digite uma chave Pix para validar"
  valid-label="Chave válida"
  invalid-label="Chave inválida"
  generate-label="Gerar chave de exemplo"
  :show-mask-option="false"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Tipos de chave suportados

Cada tipo de chave é validado internamente por um validador próprio, com suas próprias regras e particularidades — por exemplo, a chave aleatória (EVP) é sempre um UUID, mas só é aceita a **versão 4**.

<img src="/diagrams/pix-key-types.svg" alt="Os 5 tipos de chave Pix suportados (CPF, CNPJ, e-mail, telefone e chave aleatória/EVP) com o formato esperado e as particularidades de cada um" />

| Tipo | Validador | Documentação |
| --- | --- | --- |
| CPF | `isCPF` | [/v2/cpf](/v2/cpf) |
| CNPJ | `isCNPJ` | [/v2/cnpj](/v2/cnpj) |
| E-mail | `isEmail` | [/v2/email](/v2/email) |
| Telefone | `isPhone` | [/v2/phone](/v2/phone) |
| Aleatória (EVP) | `isUUID` (só v4) | [/v2/uuid](/v2/uuid) |

## Como a validação funciona

```text
O PixKey testa o valor contra os validadores disponíveis (isCPF, isCNPJ, isUUID pro EVP, isEmail e isPhone) — o primeiro que casar define o `type`, exposto com o valor do enum `PixKeys`.
```

## Gerar chave Pix

Para gerar uma chave Pix de teste, use `PixKey.fake()` e escolha o tipo com a opção `type`, como `cpf`, `cnpj` ou `evp`. Sem tipo, um tipo aleatório é sorteado. O valor gerado é válido na estrutura e nos dígitos, mas fictício: não está cadastrado em nenhuma conta. Serve para testes, seeds e fixtures. A chave aleatória (EVP) gerada é um UUID versão 4.

```js
PixKey.fake({ type: 'cpf' }).toString()
PixKey.fake({ type: 'evp' }).toString()
PixKey.fake().toString() // tipo aleatório
```

## Exemplos (API)

```js
// Validar e obter o tipo
const pk = new PixKey('user@example.com')
console.log('pk.value', pk.value)           // -> 'user@example.com'
console.log('pk.toString()', pk.toString()) // -> 'user@example.com'
console.log('pk.mask()', pk.mask())         // -> 'user@example.com'
console.log('pk.redact()', pk.redact())     // -> 'us***r@example.com'
console.log('PixKey.type', pk.type) // 'email'

// Gerar chaves fake por tipo
console.log('PixKey.fake("cpf")', PixKey.fake({ type: 'cpf' }).toString())
console.log('PixKey.fake("cnpj")', PixKey.fake({ type: 'cnpj' }).toString())
console.log('PixKey.fake("evp")', PixKey.fake({ type: 'evp' }).toString())

// Sem tipo, gera um tipo aleatório
console.log('PixKey.fake()', PixKey.fake().toString())
```

<script setup lang="ts">
import { PixKey } from 'validation-br-v2/pix-key'

function handleValidate(value: string) {
  try {
    new PixKey(value)
    return true
  } catch {
    return false
  }
}

function handleGenerate() {
  return PixKey.fake().toString()
}
</script>
