---
outline: deep
title: PIS/PASEP: validador e gerador de PIS, NIS e NIT
description: Valide e gere PIS, PASEP, NIS e NIT em JavaScript, TypeScript e Node.js, com cálculo do dígito verificador e geração de números para testes.
---

# PIS / PASEP

Valide e gere PIS, PASEP, NIS e NIT com JavaScript e TypeScript.

Use o validador de PIS/PASEP para conferir o dígito verificador com um único algoritmo e o gerador de PIS para criar números de teste, com implementação completa em JavaScript, TypeScript e Node.js na validation-br. PIS, PASEP, NIS e NIT são o mesmo número, usado como identificação do trabalhador: ele dá acesso a FGTS, seguro-desemprego, abono salarial e outros benefícios trabalhistas. O número costuma ser emitido no primeiro emprego formal e acompanha o trabalhador pela vida toda, por isso o validador é comum em folhas de pagamento, admissões e sistemas de RH.

<DocPlayground
  placeholder="Digite um PIS/PASEP para validar"
  valid-label="PIS/PASEP válido"
  invalid-label="PIS/PASEP inválido"
  generate-label="Gerar PIS/PASEP de exemplo"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Gerar PIS/PASEP

Para gerar um PIS, use `PIS.fake()`. Como PIS, PASEP, NIS e NIT compartilham o mesmo algoritmo, o número gerado serve para qualquer um deles. Ele é válido na estrutura e no dígito verificador, mas fictício, ou seja, não pertence a nenhum trabalhador. Use em testes, seeds e fixtures, com `mask()` quando precisar do formato `000.00000.00-0`.

```js
const exemplo = PIS.fake();
exemplo.toString(); // 11 dígitos, sem máscara
exemplo.mask();     // com máscara
```

## Exemplos (API)

```js
import { PIS } from 'validation-br/pis-pasep';

// Criar e validar (lança se inválido)
const pis = new PIS('712.82677.38-0');
pis.value;      // -> '71282677380'
pis.toString(); // -> '71282677380'
pis.mask();      // -> '712.82677.38-0'

// Gerar um PIS/PASEP de exemplo válido
const exemplo = PIS.fake();
exemplo.mask();

// Calcular checksum a partir dos 10 primeiros dígitos
PIS.checksum('7128267738'); // -> '0'
```

## Como o cálculo é feito

O PIS/PASEP tem 11 caracteres: os 10 primeiros compõem o número e o
11º é o dígito verificador. Cada um dos 10 dígitos é multiplicado pelo
seu peso, os produtos são somados e o resto da divisão por 11 dá o
DV — com uma regra especial: se o resto for **0 ou 1**, o DV é sempre
`0` (não é `11 - resto` nesse caso).

<img src="/diagrams/pis-pasep-check-digits.svg" alt="Cálculo passo a passo do dígito verificador do PIS/PASEP" />

<script setup lang="ts">
import { PIS } from 'validation-br-v2/pis-pasep'

function handleValidate(value: string) {
  try {
    new PIS(value)
    return true
  } catch {
    return false
  }
}

function handleGenerate(withMask: boolean) {
  const fake = PIS.fake()
  return withMask ? fake.mask() : fake.toString()
}
</script>
