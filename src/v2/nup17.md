---
outline: deep
title: Gerador de NUP17 e validador de protocolo federal
description: Gere NUP17 (Número Único de Protocolo do Governo Federal) válido para testes e valide protocolos em JavaScript ou TypeScript, com cálculo do dígito verificador.
---

# NUP17

Gerador de NUP17 para testes e validação de NUP17.

Use o validador de NUP17 para conferir o formato e o dígito verificador do Número Único de Protocolo, e gere exemplos válidos para testar integrações com sistemas do governo em JavaScript, TypeScript e Node.js com a validation-br. NUP17 identifica um processo ou protocolo dentro dos órgãos do Governo Federal — permite acompanhar o mesmo processo em qualquer sistema do Executivo, não só no órgão de origem. O formato substituiu numerações internas que cada órgão usava separadamente, padronizando o protocolo em toda a administração pública federal.

<DocPlayground
  generate-tab-label="Gerador de NUP17"
  validate-tab-label="Validador de NUP17"
  generate-label="Gerar outro NUP17"
  generate-description="NUP17 gerado para testes de desenvolvimento, com formato e dígito verificador válidos."
  validate-description="Digite um NUP17 para conferir se ele é válido."
  placeholder="Digite um NUP17 para validar"
  valid-label="NUP17 válido"
  invalid-label="NUP17 inválido"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como validar e gerar NUP17 em JavaScript

```js
import { isNUP17 } from 'validation-br';
import { NUP17 } from 'validation-br/nup17';

// Validar sem lançar exceção (isNUP17() é o mesmo que NUP17.isValid())
isNUP17('23037.001462/2021-65');       // -> true
isNUP17(' 23037.001462/2021-65');      // -> false (espaço na ponta)
NUP17.isValid('23037.001462/2021-65'); // -> true

// Criar e validar (lança se inválido)
const nup = new NUP17('23037.001462/2021-65');
nup.value;      // -> '23037001462202165'
nup.toString(); // -> '23037001462202165'
nup.mask();     // -> '23037.001462/2021-65'

// Gerar um NUP17 de exemplo válido
const newNup17 = NUP17.generate(); // instância com um NUP17 aleatório válido
newNup17.value;  // ex.: '45917435265202092'
newNup17.mask(); // ex.: '45917.435265/2020-92'

// Calcular checksum a partir dos 15 primeiros dígitos
NUP17.checksum('230370014622021'); // -> '65'
```

## Como o dígito verificador do NUP17 é calculado

O NUP17 tem 17 dígitos: 15 dígitos sequenciais + 2 dígitos
verificadores. O DV1 usa os 15 primeiros dígitos com pesos
decrescentes de 16 a 2; o DV2 usa os mesmos 15 dígitos + o DV1
calculado, com pesos de 17 a 2. Em ambos os casos, o dígito
verificador é `11 - resto` da divisão por 11 (se der 10, o DV é 0).

<img src="/diagrams/nup17-check-digits.svg" alt="Cálculo passo a passo dos dígitos verificadores do NUP17" />

<script setup lang="ts">
import { NUP17 } from 'validation-br-v2/nup17'

function handleValidate(value: string) {
  return NUP17.isValid(value)
}

function handleGenerate(withMask: boolean) {
  const gerado = NUP17.generate()
  return withMask ? gerado.mask() : gerado.toString()
}
</script>
