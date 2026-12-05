---
outline: deep
title: Gerador de código de rastreio e validador Correios
description: Gere código de rastreamento dos Correios válido para testes e valide o código de rastreio no padrão UPU em JavaScript ou TypeScript, com dígito verificador.
---

# Código de Rastreamento Postal

Gerador de código de rastreio para testes e validação de código de rastreio.

Use o validador de rastreamento postal para conferir o cálculo do dígito verificador no padrão internacional UPU, com implementação completa em JavaScript, TypeScript e Node.js na validation-br. É o código que os Correios (e outras transportadoras que seguem o padrão internacional UPU) usam pra rastrear uma encomenda do envio até a entrega. Esse formato de 13 caracteres é um padrão internacional definido pela UPU (União Postal Universal), então o mesmo validador funciona tanto para envios nacionais quanto internacionais rastreados pelos Correios.

<DocPlayground
  generate-tab-label="Gerador de código de rastreio"
  validate-tab-label="Validador de código de rastreio"
  generate-label="Gerar outro código"
  generate-description="Código de rastreio gerado para testes de desenvolvimento, com formato e dígito verificador válidos."
  validate-description="Digite um código de rastreio para conferir se ele é válido."
  placeholder="Digite um código de rastreamento para validar"
  valid-label="Código válido"
  invalid-label="Código inválido"
  :show-mask-option="false"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como validar e gerar código de rastreio em JavaScript

```js
import { isPostalTrackCode } from 'validation-br';
import { PostalTrackCode } from 'validation-br/postal-track-code';

// Validar sem lançar exceção (isPostalTrackCode() é o mesmo que PostalTrackCode.isValid())
isPostalTrackCode('JT718252423BR');       // -> true
isPostalTrackCode(' JT718252423BR');      // -> false (espaço na ponta)
PostalTrackCode.isValid('JT718252423BR'); // -> true

// Criar e validar (lança se inválido)
const p = new PostalTrackCode('JT718252423BR');
p.value;      // -> 'JT718252423BR'
p.toString(); // -> 'JT718252423BR'
p.mask();     // -> 'JT718252423BR'

// Gerar um código de exemplo válido
const newPostalTrackCode = PostalTrackCode.generate(); // instância com um código aleatório válido
newPostalTrackCode.value;  // ex.: 'WU583610403BR'

// Calcular checksum a partir dos 8 dígitos do meio
PostalTrackCode.checksum('71825242'); // -> '3'
```

## Como o dígito verificador do código de rastreio é calculado

O código tem 13 caracteres: 2 letras de tipo, 8 dígitos sequenciais, 1
dígito verificador e 2 letras do país. O DV é calculado só a partir
dos 8 dígitos do meio — o prefixo de tipo e o sufixo de país não
entram na conta. Os 8 dígitos são multiplicados pelos seus pesos, os
produtos são somados, e o DV é `11 - resto` da divisão por 11 (se der
10, o DV é 0).

<img src="/diagrams/postal-track-code-check-digits.svg" alt="Cálculo passo a passo do dígito verificador do Código de Rastreamento Postal" />

<script setup lang="ts">
import { PostalTrackCode } from 'validation-br-v2/postal-track-code'

function handleValidate(value: string) {
  return PostalTrackCode.isValid(value)
}

function handleGenerate() {
  const newPostalTrackCode = PostalTrackCode.generate()
  return newPostalTrackCode.toString()
}
</script>
