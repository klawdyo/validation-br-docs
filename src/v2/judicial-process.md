---
outline: deep
title: Gerador de processo judicial CNJ e validador
description: Gere número de processo judicial no padrão CNJ para testes e valide processos em JavaScript ou TypeScript, com dígito verificador em Módulo 97.
---

# Processo Judicial

Gerador de número de processo judicial para testes e validação de processo judicial.

Use o validador de processo judicial para conferir o dígito verificador em Módulo 97, extraia os campos decompostos do número (ano, tribunal, órgão, origem), e veja a implementação completa em JavaScript, TypeScript e Node.js com a validation-br. É o número que identifica um processo em qualquer tribunal do país desde 2010 — antes disso, cada tribunal tinha sua própria numeração, o que dificultava acompanhar um processo entre instâncias diferentes. O formato é usado pelo Judiciário, Ministério Público e sistemas de peticionamento eletrônico como PJe e e-SAJ.

<DocPlayground
  generate-tab-label="Gerador de processo judicial"
  validate-tab-label="Validador de processo judicial"
  generate-label="Gerar outro processo"
  generate-description="Processo judicial gerado para testes de desenvolvimento, com formato e dígito verificador válidos."
  validate-description="Digite o número de um processo judicial para conferir se ele é válido."
  placeholder="Digite um número de processo para validar"
  valid-label="Processo válido"
  invalid-label="Processo inválido"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como o dígito verificador do processo judicial é calculado (Módulo 97)

O número tem 20 dígitos: `NNNNNNN-DD.AAAA.J.TR.OOOO` (sequencial 7,
DV 2, ano 4, órgão 1, tribunal 2, origem 4). Diferente do CPF ou do
CNPJ, o DV **não** é uma soma ponderada dígito a dígito — o algoritmo é
o Módulo 97 de Base 10 (ISO 7064), o mesmo usado em IBAN. Como o número
tem dígitos demais para o inteiro do JavaScript calcular de uma vez só,
o cálculo é fatorado em 3 etapas: primeiro o sequencial sozinho, depois
o resultado concatenado com ano/órgão/tribunal, e por fim concatenado
com a origem — cada etapa aplicando `% 97` de novo antes de seguir para
a próxima. No final, o dígito verificador é `98` menos o resto da
última etapa.

<img src="/diagrams/judicial-process-check-digits.svg" alt="Cálculo passo a passo do dígito verificador do Processo Judicial (Módulo 97)" />

## Como validar e gerar processo judicial em JavaScript

```js
import { isJudicialProcess } from 'validation-br';
import { JudicialProcess } from 'validation-br/judicial-process';

// Validar sem lançar exceção (isJudicialProcess() é o mesmo que JudicialProcess.isValid())
isJudicialProcess('0002080-25.2012.5.15.0049');       // -> true
isJudicialProcess(' 0002080-25.2012.5.15.0049');      // -> false (espaço na ponta)
JudicialProcess.isValid('0002080-25.2012.5.15.0049'); // -> true

// Construir, validar e acessar partes
const p = new JudicialProcess('0002080-25.2012.5.15.0049');
p.value;         // -> '00020802520125150049'
p.mask();        // -> '0002080-25.2012.5.15.0049'
p.processNumber; // -> '0002080'
p.checksum;      // -> '25'
p.year;          // -> '2012'
p.court;         // -> '5'
p.subCourt;      // -> '15'
p.origin;        // -> '0049'

// Gerar com opções
const newJudicialProcess = JudicialProcess.generate({ court: '5', subCourt: '15', year: '2012', origin: '0049' });
newJudicialProcess.mask(); // ex.: '9593354-54.2012.5.15.0049'

// Calcular o DV a partir dos 18 dígitos sem o DV
JudicialProcess.checksum('000208020125150049'); // -> '25'
```

<script setup lang="ts">
import { JudicialProcess } from 'validation-br-v2/judicial-process'

function handleValidate(value: string) {
  return JudicialProcess.isValid(value)
}

function handleGenerate(withMask: boolean) {
  const gerado = JudicialProcess.generate()
  return withMask ? gerado.mask() : gerado.toString()
}
</script>
