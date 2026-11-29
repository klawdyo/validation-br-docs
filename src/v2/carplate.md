---
outline: deep
title: Validador e gerador de placa de carro: Mercosul
description: Valide placa de carro no formato antigo e no padrão Mercosul e use o gerador de placas para testes, em JavaScript, TypeScript e Node.js.
---

# Placa (CarPlate)

Valide placa de veículo e gere placas de teste com JavaScript e TypeScript.

Use o validador de placa de veículo para conferir o formato antigo e o padrão Mercosul, e o gerador de placa de carro para criar exemplos em testes, em JavaScript, TypeScript e Node.js com a validation-br. A placa identifica um veículo de forma única perante o DETRAN. O Brasil está em transição do formato antigo (AAA-0000) para o padrão Mercosul (AAA0A00), e o validador aceita os dois. Sistemas de gestão de frota, seguro veicular e consulta de multas de trânsito dependem desse identificador para localizar um veículo específico.

<DocPlayground
  placeholder="Digite uma placa para validar"
  valid-label="Placa válida"
  invalid-label="Placa inválida"
  generate-label="Gerar placa de exemplo"
  :show-mask-option="false"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Exemplos (API)

```js
import { CarPlate } from 'validation-br/carplate';

// Validar uma placa (lança se inválida)
const plate = new CarPlate('ABC-1D23');
plate.value;      // -> 'ABC1D23'
plate.toString(); // -> 'ABC1D23'
plate.mask();      // -> 'ABC-1D23'

// Gerar uma placa fake (formato Mercosul)
const fake = CarPlate.fake();
fake.mask();

// CarPlate.checksum() lança exceção — placas não têm dígito verificador
```

## Gerador de placa de carro

Para gerar placa de carro de teste, use `CarPlate.fake()`: ela devolve uma placa fictícia no formato Mercosul, válida na estrutura mas sem veículo associado. Serve para testes, seeds e fixtures. Placas não têm dígito verificador, então a validação é só de formato, e `CarPlate.checksum()` lança exceção.

```js
const placa = CarPlate.fake();
placa.mask(); // -> 'ABC-1D23' (formato Mercosul)
```

## Como a validação é feita

A validação aceita os dois formatos vigentes no Brasil — o antigo
(`AAA-0000`, 3 letras + 4 números) e o Mercosul (`AAA0A00`, 3 letras +
1 número + 1 letra + 2 números) — usando uma expressão regular, sem
nenhum cálculo de dígito verificador.

<script setup lang="ts">
import { CarPlate } from 'validation-br-v2/carplate'

function handleValidate(value: string) {
  try {
    new CarPlate(value)
    return true
  } catch {
    return false
  }
}

function handleGenerate() {
  return CarPlate.fake().mask()
}
</script>
