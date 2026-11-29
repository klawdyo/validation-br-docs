---
outline: deep
title: CNH: validador e gerador de CNH em JavaScript
description: Valide a CNH e use o gerador de CNH para gerar números válidos de teste em JavaScript, TypeScript e Node.js, com os dois dígitos verificadores.
---

# CNH

Valide CNH e gere números de teste com JavaScript e TypeScript.

Com a validation-br você usa o validador de CNH para conferir os dois dígitos verificadores da Carteira Nacional de Habilitação e o gerador de CNH para criar exemplos em testes, tudo em JavaScript, TypeScript e Node.js. A CNH é o documento que autoriza alguém a dirigir veículos no Brasil, emitido pelo DETRAN, e o número de registro é único por condutor. É exigida em locadoras de veículos, apps de transporte e qualquer cadastro que precise confirmar que a pessoa está habilitada a dirigir.

<DocPlayground
  placeholder="Digite uma CNH para validar"
  valid-label="CNH válida"
  invalid-label="CNH inválida"
  generate-label="Gerar CNH de exemplo"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Gerar CNH

Para gerar CNH em JavaScript, use `CNH.fake()`. O número retornado tem os dois dígitos verificadores válidos, mas não pertence a nenhum condutor, por isso é ideal para testes, seeds e fixtures. Se precisar do formato com hífen, use `mask()`.

```js
import { CNH } from 'validation-br/cnh';

CNH.fake().toString(); // só os dígitos
CNH.fake().mask();     // com hífen
```

## Exemplos (API)

```js
import { CNH } from 'validation-br/cnh';

// Criar e validar (lança se inválido)
const cnh = new CNH('624729276-37');
cnh.value;      // -> '62472927637'
cnh.toString(); // -> '62472927637'
cnh.mask();      // -> '624729276-37'

// Gerar uma CNH de exemplo válida
const exemplo = CNH.fake();
exemplo.toString();

// Calcular checksum a partir dos 9 primeiros dígitos
CNH.checksum('624729276'); // -> '37'
```

## Como o cálculo é feito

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
  try {
    new CNH(value)
    return true
  } catch {
    return false
  }
}

function handleGenerate(withMask: boolean) {
  const fake = CNH.fake()
  return withMask ? fake.mask() : fake.toString()
}
</script>
