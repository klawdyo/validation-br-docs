---
outline: deep
title: Gerador de RENAVAM e validador de RENAVAM
description: Gere RENAVAM válido para testes de desenvolvimento e valide o registro nacional de veículos em JavaScript ou TypeScript, com cálculo do dígito verificador.
---

# RENAVAM

Gerador de RENAVAM para testes e validação de RENAVAM.

Use o validador de RENAVAM para conferir o dígito verificador do registro nacional de veículos, o gerador automático para criar exemplos em testes, e veja a implementação completa em JavaScript, TypeScript e Node.js com a validation-br. RENAVAM é o registro nacional de um veículo no DETRAN — é único por veículo e acompanha ele mesmo que a placa, o dono ou o estado mudem. É usado em consultas de multas, IPVA, licenciamento e transferências de propriedade, sempre vinculado ao mesmo veículo ao longo da vida dele.

<DocPlayground
  generate-tab-label="Gerador de RENAVAM"
  validate-tab-label="Validador de RENAVAM"
  generate-label="Gerar outro RENAVAM"
  generate-description="RENAVAM gerado para testes de desenvolvimento, com formato e dígito verificador válidos."
  validate-description="Digite um RENAVAM para conferir se ele é válido."
  placeholder="Digite um RENAVAM para validar"
  valid-label="RENAVAM válido"
  invalid-label="RENAVAM inválido"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como validar e gerar RENAVAM em JavaScript

```js
import { isRenavam } from 'validation-br';
import { Renavam } from 'validation-br/renavam';

// Validar sem lançar exceção (isRenavam() é o mesmo que Renavam.isValid())
isRenavam('9505984597-6');       // -> true
isRenavam(' 9505984597-6');      // -> false (espaço na ponta)
Renavam.isValid('9505984597-6'); // -> true

// Criar e validar (lança se inválido)
const r = new Renavam('9505984597-6');
r.value;      // -> '95059845976'
r.toString(); // -> '95059845976'
r.mask();     // -> '9505984597-6'

// Gerar um RENAVAM de exemplo válido
const newRenavam = Renavam.generate(); // instância com um Renavam aleatório válido
newRenavam.value;  // ex.: '12079833598'
newRenavam.mask(); // ex.: '1207983359-8'

// Calcular checksum a partir dos 10 primeiros dígitos
Renavam.checksum('9505984597'); // -> '6'
```

## Como o dígito verificador do RENAVAM é calculado

O RENAVAM tem 11 caracteres: os 10 primeiros são a numeração e o 11º é
o dígito verificador. A soma ponderada dos 10 dígitos é multiplicada
por 10 antes de aplicar o módulo 11, e o DV é o **resto direto** dessa
divisão (não `11 - resto` como no CPF/CNPJ) — se o resto for maior ou
igual a 10, o DV vira 0.

<img src="/diagrams/renavam-check-digits.svg" alt="Cálculo passo a passo do dígito verificador do RENAVAM" />

<script setup lang="ts">
import { Renavam } from 'validation-br-v2/renavam'

function handleValidate(value: string) {
  return Renavam.isValid(value)
}

function handleGenerate(withMask: boolean) {
  const gerado = Renavam.generate()
  return withMask ? gerado.mask() : gerado.toString()
}
</script>
