---
outline: deep
title: Gerador de CPF e validador de CPF em JavaScript
description: Gere CPF válido para testes e valide CPF em JavaScript ou TypeScript. Gerador de CPF com máscara, cálculo do dígito verificador e exemplos de código.
---

# CPF

Gerador de CPF para testes e validação de CPF.

Use o validador de CPF para conferir o dígito verificador, o gerador de CPF automático para criar números fake em testes e seeds, e veja a implementação completa em JavaScript, TypeScript e Node.js com a validation-br. O CPF identifica uma pessoa física perante a Receita Federal e é exigido em contratos, cadastros e serviços financeiros em todo o Brasil.

<DocPlayground
  generate-tab-label="Gerador de CPF"
  validate-tab-label="Validador de CPF"
  generate-label="Gerar outro CPF"
  generate-description="CPF gerado para testes de desenvolvimento, com formato e dígito verificador válidos."
  validate-description="Digite um CPF para conferir se ele é válido."
  placeholder="Digite um CPF para validar"
  valid-label="CPF válido"
  invalid-label="CPF inválido"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como validar e gerar CPF em JavaScript

```js
import { isCPF } from 'validation-br';
import { CPF } from 'validation-br/cpf';

// Validar sem lançar exceção (isCPF() é o mesmo que CPF.isValid())
isCPF('280.012.389-38');       // -> true
isCPF(' 280.012.389-38');      // -> false (espaço na ponta)
CPF.isValid('280.012.389-38'); // -> true

// Criar e validar (lança se inválido)
const cpf = new CPF('280.012.389-38');
cpf.value;        // -> '28001238938'
cpf.toString();   // -> '28001238938'
cpf.mask();       // -> '280.012.389-38'
cpf.redact();     // -> '***.012.389-**'

// Gerar um CPF de exemplo válido
const newCpf = CPF.generate(); // instância com um CPF aleatório válido
newCpf.value;  // ex.: '44407717858'
newCpf.mask(); // ex.: '444.077.178-58'

// Calcular checksum a partir dos 9 primeiros dígitos
CPF.checksum('280012389'); // -> '38'
```

## Como o dígito verificador do CPF é calculado

O CPF tem 11 dígitos: os 8 primeiros são um número sequencial definido pela
Receita Federal, o 9º indica a região fiscal emissora, e os 2 últimos são
dígitos verificadores (DV) calculados a partir dos anteriores.

<img src="/diagrams/cpf-check-digits.svg" alt="Cálculo passo a passo dos dígitos verificadores do CPF" />

**Região fiscal (9º dígito):**

| Dígito | Região |
| --- | --- |
| 1 | DF, GO, MS, MT e TO |
| 2 | AC, AM, AP, PA, RO e RR |
| 3 | CE, MA e PI |
| 4 | AL, PB, PE, RN |
| 5 | BA e SE |
| 6 | MG |
| 7 | ES e RJ |
| 8 | SP |
| 9 | PR e SC |
| 0 | RS |

> Se o resto da divisão por 11 for 10, o dígito verificador é considerado `0`.

<script setup lang="ts">
import { CPF } from 'validation-br-v2/cpf'

function handleValidate(value: string) {
  return CPF.isValid(value)
}

function handleGenerate(withMask: boolean) {
  const gerado = CPF.generate()
  return withMask ? gerado.mask() : gerado.toString()
}
</script>
