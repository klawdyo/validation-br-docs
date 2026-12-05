---
outline: deep
title: Gerador de chave Pix e validador de chave Pix
description: Gere chave Pix para testes (CPF, CNPJ, e-mail, telefone ou aleatória) e valide chave Pix em JavaScript ou TypeScript, com reconhecimento automático do tipo.
---

# Chave Pix

Gerador de chave Pix para testes e validação de chave Pix.

Use o validador de chave Pix para reconhecer automaticamente CPF, CNPJ, e-mail, telefone ou chave aleatória (EVP), com implementação completa em JavaScript, TypeScript e Node.js na validation-br. Chave Pix é o apelido que identifica uma conta bancária pro Pix, e esse validador identifica sozinho qual desses tipos foi informado. É o validador mais indicado para campos genéricos de "chave Pix" em formulários de pagamento, já que evita ter que perguntar ao usuário qual tipo de chave ele está informando.

<DocPlayground
  generate-tab-label="Gerador de chave Pix"
  validate-tab-label="Validador de chave Pix"
  generate-label="Gerar outra chave"
  generate-description="Chave Pix gerada para testes de desenvolvimento: CPF, CNPJ, e-mail, telefone ou chave aleatória."
  validate-description="Digite uma chave Pix para conferir se ela é válida."
  placeholder="Digite uma chave Pix para validar"
  valid-label="Chave válida"
  invalid-label="Chave inválida"
  :show-mask-option="false"
  :fields="fields"
  details-title="Tipo da chave gerada"
  details-code="type"
  :details="handleDetails"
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

## Como a chave Pix é validada

```text
O PixKey testa o valor contra os validadores disponíveis (isCPF, isCNPJ, isUUID pro EVP, isEmail e isPhone) — o primeiro que casar define o `type`, exposto com o valor do enum `PixKeys`.
```

## Como validar e gerar chave Pix em JavaScript

```js
import { isPixKey } from 'validation-br';
import { PixKey } from 'validation-br/pix-key';

// Validar sem lançar exceção (isPixKey() é o mesmo que PixKey.isValid())
isPixKey('user@example.com');       // -> true
isPixKey(' user@example.com');      // -> false (espaço na ponta)
PixKey.isValid('user@example.com'); // -> true

// Validar e obter o tipo
const pk = new PixKey('user@example.com');
pk.value;    // -> 'user@example.com'
pk.redact(); // -> 'us***r@example.com'
pk.type;     // -> 'email'

// Gerar uma chave de um tipo (cpf, cnpj, email, phone ou evp)
const newPixKeyEvp = PixKey.generate({ type: 'evp' });
newPixKeyEvp.value; // ex.: '37531712-9215-4768-8c34-107898996457'
newPixKeyEvp.type;  // -> 'evp'

// Sem tipo, gera uma chave de um tipo aleatório
const newPixKey = PixKey.generate();
newPixKey.type; // ex.: 'cpf'
```

<script setup lang="ts">
import { PixKey } from 'validation-br-v2/pix-key'

const tipos: Record<string, string> = {
  cpf: 'CPF',
  cnpj: 'CNPJ',
  email: 'E-mail',
  phone: 'Telefone',
  evp: 'Chave aleatória (EVP)',
}

const fields = [
  {
    key: 'type', code: 'type', label: 'Tipo de chave', type: 'select',
    options: [{ value: '', label: 'Qualquer tipo' }, ...Object.entries(tipos).map(([value, label]) => ({ value, label }))],
  },
]

function handleValidate(value: string) {
  return PixKey.isValid(value)
}

function handleGenerate(_withMask: boolean, _option: boolean, values: Record<string, string>) {
  const newPixKey = PixKey.generate(values.type ? { type: values.type as any } : {})
  return newPixKey.toString()
}

function handleDetails(value: string) {
  const type = new PixKey(value).type ?? ''
  return [{ label: 'Tipo (type)', value: `${type} - ${tipos[type] ?? 'desconhecido'}` }]
}
</script>
