---
outline: deep
title: Gerador de placa de veículo e validador Mercosul
description: Gere placa de carro válida para testes, no padrão Mercosul ou antigo, e valide placas de veículo em JavaScript ou TypeScript.
---

# Placas de Carro

Gerador de placa de carro para testes e validação de placa.

Use o validador de placa de veículo para conferir o formato antigo e o padrão Mercosul, o gerador de placas automático para criar exemplos em testes, e veja a implementação completa em JavaScript, TypeScript e Node.js com a validation-br. A placa identifica um veículo de forma única perante o DETRAN — o Brasil está em transição do formato antigo (AAA-0000) pro padrão Mercosul (AAA0A00), e o validador aceita os dois. Sistemas de gestão de frota, seguro veicular e consulta de multas de trânsito dependem desse identificador para localizar um veículo específico.

<DocPlayground
  generate-tab-label="Gerador de placa de veículo"
  validate-tab-label="Validador de placa de veículo"
  generate-label="Gerar outra placa"
  generate-description="Placa gerada para testes de desenvolvimento, no padrão Mercosul ou no antigo."
  secondary-option-label="Padrão antigo"
  secondary-option-description="Gera no padrão antigo (ABC-1234). Desligado, gera no padrão Mercosul (ABC1D23)."
  validate-description="Digite uma placa para conferir se ela é válida."
  placeholder="Digite uma placa para validar"
  valid-label="Placa válida"
  invalid-label="Placa inválida"
  :show-mask-option="false"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como validar e gerar placa de veículo em JavaScript

```js
import { isCarPlate } from 'validation-br';
import { CarPlate } from 'validation-br/carplate';

// Validar sem lançar exceção (isCarPlate() é o mesmo que CarPlate.isValid())
isCarPlate('ABC-1D23');       // -> true
isCarPlate(' ABC-1D23');      // -> false (espaço na ponta)
CarPlate.isValid('ABC-1D23'); // -> true

// Validar uma placa (lança se inválida)
const plate = new CarPlate('ABC-1D23');
plate.value;      // -> 'ABC1D23'
plate.toString(); // -> 'ABC1D23'
plate.mask();      // -> 'ABC-1D23'

// Gerar uma placa aleatória no formato Mercosul
const newCarPlate = CarPlate.generate();
newCarPlate.value; // ex.: 'FTI8R16'

// Gerar no padrão antigo (só com oldPattern: true)
const newOldCarPlate = CarPlate.generate({ oldPattern: true });
newOldCarPlate.mask(); // ex.: 'JDW-8065'

// CarPlate.checksum() lança exceção — placas não têm dígito verificador
```

## Como a placa de veículo é validada

A validação aceita os dois formatos vigentes no Brasil — o antigo
(`AAA-0000`, 3 letras + 4 números) e o Mercosul (`AAA0A00`, 3 letras +
1 número + 1 letra + 2 números) — usando uma expressão regular, sem
nenhum cálculo de dígito verificador.

<script setup lang="ts">
import { CarPlate } from 'validation-br-v2/carplate'

function handleValidate(value: string) {
  return CarPlate.isValid(value)
}

function handleGenerate(_withMask: boolean, oldPattern: boolean) {
  const newCarPlate = CarPlate.generate({ oldPattern })
  return newCarPlate.mask()
}
</script>
