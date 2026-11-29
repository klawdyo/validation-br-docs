---
outline: deep
title: RENAVAM: validador e gerador de RENAVAM para testes
description: Valide o RENAVAM e use o gerador de RENAVAM para criar números de teste em JavaScript, TypeScript e Node.js, com conferência do dígito verificador.
---

# RENAVAM

Valide RENAVAM e gere números de teste com JavaScript e TypeScript.

Use o validador de RENAVAM para conferir o dígito verificador do registro nacional de veículos, ou o gerador de RENAVAM para criar números de teste, com implementação completa em JavaScript, TypeScript e Node.js na validation-br. O RENAVAM é o registro nacional de um veículo no DETRAN, único por veículo, e acompanha o carro ou a moto mesmo que a placa, o dono ou o estado mudem. É usado em consultas de multas, IPVA, licenciamento e transferências de propriedade.

<DocPlayground
  placeholder="Digite um RENAVAM para validar"
  valid-label="RENAVAM válido"
  invalid-label="RENAVAM inválido"
  generate-label="Gerar RENAVAM de exemplo"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Exemplos (API)

```js
import { Renavam } from 'validation-br/renavam';

// Criar e validar (lança se inválido)
const r = new Renavam('9505984597-6');
r.value;      // -> '95059845976'
r.toString(); // -> '95059845976'
r.mask();     // -> '9505984597-6'

// Gerar um RENAVAM de exemplo válido
const exemplo = Renavam.fake();
exemplo.mask();

// Calcular checksum a partir dos 10 primeiros dígitos
Renavam.checksum('9505984597'); // -> '6'
```

## Gerar RENAVAM

Para gerar um RENAVAM válido em JavaScript, use `Renavam.fake()`. O número tem 11 dígitos com o dígito verificador correto, mas é fictício e não pertence a nenhum veículo, então serve para testes, seeds e fixtures. O método `mask()` devolve o formato com hífen, como `9505984597-6`.

```js
import { Renavam } from 'validation-br/renavam';

const renavam = Renavam.fake().mask();
```

## Como o cálculo é feito

O RENAVAM tem 11 caracteres: os 10 primeiros são a numeração e o 11º é
o dígito verificador. A soma ponderada dos 10 dígitos é multiplicada
por 10 antes de aplicar o módulo 11, e o DV é o **resto direto** dessa
divisão (não `11 - resto` como no CPF/CNPJ) — se o resto for maior ou
igual a 10, o DV vira 0.

<img src="/diagrams/renavam-check-digits.svg" alt="Cálculo passo a passo do dígito verificador do RENAVAM" />

<script setup lang="ts">
import { Renavam } from 'validation-br-v2/renavam'

function handleValidate(value: string) {
  try {
    new Renavam(value)
    return true
  } catch {
    return false
  }
}

function handleGenerate(withMask: boolean) {
  const fake = Renavam.fake()
  return withMask ? fake.mask() : fake.toString()
}
</script>
