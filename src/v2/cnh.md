---
outline: deep
title: Gerador de CNH e validador de CNH para testes
description: Gere número de CNH (Carteira Nacional de Habilitação) válido para testes de desenvolvimento e valide CNH em JavaScript ou TypeScript, com os dois dígitos verificadores.
---

# CNH

Gerador de CNH para testes e validação de CNH.

Use o validador de CNH para conferir os dois dígitos verificadores da Carteira Nacional de Habilitação, o gerador automático para criar exemplos em testes, e veja a implementação completa em JavaScript, TypeScript e Node.js com a validation-br. A CNH é o documento que autoriza alguém a dirigir veículos no Brasil, emitido pelo DETRAN — o número de registro é único por condutor. É exigido em locadoras de veículos, apps de transporte e qualquer cadastro que precise confirmar que a pessoa está habilitada a dirigir.

<DocPlayground
  generate-tab-label="Gerador de CNH"
  validate-tab-label="Validador de CNH"
  generate-label="Gerar outra CNH"
  generate-description="CNH gerada para testes de desenvolvimento, com formato e dígito verificador válidos."
  validate-description="Digite uma CNH para conferir se ela é válida."
  placeholder="Digite uma CNH para validar"
  valid-label="CNH válida"
  invalid-label="CNH inválida"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como validar e gerar CNH em JavaScript

```js
import { isCNH } from 'validation-br';
import { CNH } from 'validation-br/cnh';

// Validar sem lançar exceção (isCNH() é o mesmo que CNH.isValid())
isCNH('624729276-37');       // -> true
isCNH(' 624729276-37');      // -> false (espaço na ponta)
CNH.isValid('624729276-37'); // -> true

// Criar e validar (lança se inválido)
const cnh = new CNH('624729276-37');
cnh.value;      // -> '62472927637'
cnh.toString(); // -> '62472927637'
cnh.mask();      // -> '624729276-37'

// Gerar uma CNH de exemplo válida
const newCnh = CNH.generate(); // instância com uma CNH aleatória válida
newCnh.value;  // ex.: '09638903494'
newCnh.mask(); // ex.: '096389034-94'

// Calcular checksum a partir dos 9 primeiros dígitos
CNH.checksum('624729276'); // -> '37'
```

## Como o dígito verificador da CNH é calculado

A CNH tem 11 caracteres: os 9 primeiros formam o número sequencial e os
2 últimos são os dígitos verificadores (DV1 e DV2), calculados a partir
dos anteriores.

A conta é parecida com a do CPF e do CNPJ (soma ponderada, módulo 11),
mas com duas diferenças importantes: no DV1 os pesos são **crescentes**
(2 a 10), ao contrário do CPF/CNPJ, que usam pesos decrescentes; e no
DV2, o peso do dígito DV1 (que é `2`) entra **fora de ordem**, no final
da lista de pesos (`3, 4, 5, 6, 7, 8, 9, 10, 11, 2`), em vez de seguir a
sequência crescente.

<img src="/diagrams/cnh-check-digits.svg" alt="Cálculo passo a passo dos dígitos verificadores da CNH" />

> Se o resto da divisão por 11 for 10, o dígito verificador é considerado `0`.

<script setup lang="ts">
import { CNH } from 'validation-br-v2/cnh'

function handleValidate(value: string) {
  return CNH.isValid(value)
}

function handleGenerate(withMask: boolean) {
  const gerado = CNH.generate()
  return withMask ? gerado.mask() : gerado.toString()
}
</script>
