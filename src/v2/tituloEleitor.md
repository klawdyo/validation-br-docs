---
outline: deep
title: Gerador de Título de Eleitor e validador
description: Gere Título de Eleitor válido para testes e valide o título eleitoral em JavaScript ou TypeScript, com os dois dígitos verificadores e a UF de emissão.
---

# Título de Eleitor

Gerador de Título de Eleitor para testes e validação de Título de Eleitor.

Use o validador de Título de Eleitor para conferir os dois dígitos verificadores, o gerador de títulos automático para criar exemplos em testes automatizados, e veja a implementação completa em JavaScript, TypeScript e Node.js com a validation-br. É o documento que comprova o registro de um eleitor perante a Justiça Eleitoral e o habilita a votar — também aceito como identificação em diversos serviços. É emitido pelo TSE e costuma ser exigido em concursos públicos, cadastros de programas sociais e outros serviços que pedem comprovação de situação eleitoral regular.

<DocPlayground
  generate-tab-label="Gerador de Título de Eleitor"
  validate-tab-label="Validador de Título de Eleitor"
  generate-label="Gerar outro título"
  generate-description="Título de Eleitor gerado para testes de desenvolvimento, com formato e dígito verificador válidos."
  validate-description="Digite um Título de Eleitor para conferir se ele é válido."
  placeholder="Digite um Título de Eleitor para validar"
  valid-label="Título válido"
  invalid-label="Título inválido"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como validar e gerar Título de Eleitor em JavaScript

```js
import { isTituloEleitor } from 'validation-br';
import { TituloEleitor } from 'validation-br/tituloEleitor';

// Validar sem lançar exceção (isTituloEleitor() é o mesmo que TituloEleitor.isValid())
isTituloEleitor('5250.2888.1694');       // -> true
isTituloEleitor(' 5250.2888.1694');      // -> false (espaço na ponta)
TituloEleitor.isValid('5250.2888.1694'); // -> true

// Criar e validar (lança se inválido)
const t = new TituloEleitor('5250.2888.1694');
t.value;      // -> '525028881694'
t.toString(); // -> '525028881694'
t.mask();     // -> '5250.2888.1694'

// Gerar um Título de exemplo válido
const newTituloEleitor = TituloEleitor.generate(); // instância com um título aleatório válido
newTituloEleitor.value;  // ex.: '920426611317'
newTituloEleitor.mask(); // ex.: '9204.2661.1317'

// Calcular checksum (10 primeiros dígitos: 8 sequenciais + 2 da UF)
TituloEleitor.checksum('5250288816'); // -> '94'
```

## Como o dígito verificador do Título de Eleitor é calculado

O Título de Eleitor tem 12 dígitos: 8 sequenciais + 2 da UF + 2
dígitos verificadores. O DV1 usa os 8 dígitos sequenciais com pesos de
2 a 9; o DV2 usa os 2 dígitos da UF + o DV1 calculado, com pesos 7, 8
e 9. Em ambos os casos, o dígito verificador é o **resto direto** da
divisão por 11 (sem o passo `11 - resto` usado no CPF/CNPJ).

<img src="/diagrams/titulo-eleitor-check-digits.svg" alt="Cálculo passo a passo dos dígitos verificadores do Título de Eleitor" />

<script setup lang="ts">
import { TituloEleitor } from 'validation-br-v2/tituloEleitor'

function handleValidate(value: string) {
  return TituloEleitor.isValid(value)
}

function handleGenerate(withMask: boolean) {
  const gerado = TituloEleitor.generate()
  return withMask ? gerado.mask() : gerado.toString()
}
</script>
