---
outline: deep
title: Gerador de PIS/PASEP e validador de NIS e NIT
description: Gere PIS/PASEP válido para testes e valide PIS, PASEP, NIS e NIT em JavaScript ou TypeScript, com máscara e cálculo do dígito verificador.
---

# PIS / PASEP

Gerador de PIS/PASEP para testes e validação de PIS, PASEP, NIS e NIT.

Use o validador de PIS/PASEP para conferir o dígito verificador com um único algoritmo, gere exemplos para testes, e veja a implementação completa em JavaScript, TypeScript e Node.js com a validation-br. PIS/PASEP/NIS/NIT são o mesmo número usado como identificação do trabalhador — dá acesso a FGTS, seguro-desemprego, abono salarial e outros benefícios trabalhistas. O número costuma ser emitido no primeiro emprego formal e acompanha o trabalhador pela vida toda, então esse validador é comum em folhas de pagamento, admissões e sistemas de RH.

<DocPlayground
  generate-tab-label="Gerador de PIS/PASEP"
  validate-tab-label="Validador de PIS/PASEP"
  generate-label="Gerar outro PIS/PASEP"
  generate-description="PIS/PASEP gerado para testes de desenvolvimento, com formato e dígito verificador válidos."
  validate-description="Digite um PIS/PASEP para conferir se ele é válido."
  placeholder="Digite um PIS/PASEP para validar"
  valid-label="PIS/PASEP válido"
  invalid-label="PIS/PASEP inválido"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como validar e gerar PIS/PASEP em JavaScript

```js
import { isPIS } from 'validation-br';
import { PIS } from 'validation-br/pis-pasep';

// Validar sem lançar exceção (isPIS() é o mesmo que PIS.isValid())
isPIS('712.82677.38-0');       // -> true
isPIS(' 712.82677.38-0');      // -> false (espaço na ponta)
PIS.isValid('712.82677.38-0'); // -> true

// Criar e validar (lança se inválido)
const pis = new PIS('712.82677.38-0');
pis.value;      // -> '71282677380'
pis.toString(); // -> '71282677380'
pis.mask();      // -> '712.82677.38-0'

// Gerar um PIS/PASEP de exemplo válido
const newPis = PIS.generate(); // instância com um PIS aleatório válido
newPis.value;  // ex.: '97977005197'
newPis.mask(); // ex.: '979.77005.19-7'

// Calcular checksum a partir dos 10 primeiros dígitos
PIS.checksum('7128267738'); // -> '0'
```

## Como o dígito verificador do PIS/PASEP é calculado

O PIS/PASEP tem 11 caracteres: os 10 primeiros compõem o número e o
11º é o dígito verificador. Cada um dos 10 dígitos é multiplicado pelo
seu peso, os produtos são somados e o resto da divisão por 11 dá o
DV — com uma regra especial: se o resto for **0 ou 1**, o DV é sempre
`0` (não é `11 - resto` nesse caso).

<img src="/diagrams/pis-pasep-check-digits.svg" alt="Cálculo passo a passo do dígito verificador do PIS/PASEP" />

<script setup lang="ts">
import { PIS } from 'validation-br-v2/pis-pasep'

function handleValidate(value: string) {
  return PIS.isValid(value)
}

function handleGenerate(withMask: boolean) {
  const gerado = PIS.generate()
  return withMask ? gerado.mask() : gerado.toString()
}
</script>
