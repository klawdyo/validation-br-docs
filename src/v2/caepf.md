---
outline: deep
title: Gerador de CAEPF e validador de CAEPF
description: Gere CAEPF válido para testes e valide o Cadastro de Atividade Econômica da Pessoa Física em JavaScript ou TypeScript, com cálculo dos dígitos verificadores.
---

# CAEPF

Gerador de CAEPF para testes e validação de CAEPF.

Use o validador de CAEPF para conferir o cálculo dos dígitos verificadores do cadastro de atividade econômica de pessoa física, e veja a implementação completa em JavaScript, TypeScript e Node.js com a validation-br. CAEPF identifica, perante a Receita Federal, uma atividade econômica exercida por uma pessoa física que não tem CNPJ — o caso mais comum é produtor rural e segurado especial (quem trabalha em regime de economia familiar na agricultura, sem ser empregado nem ter empresa constituída). Substituiu o antigo cadastro CEI da Receita/INSS. É usado em declarações à Receita Federal, GFIP/eSocial e outros sistemas que precisam identificar a atividade rural separadamente do CPF da pessoa.

<DocPlayground
  generate-tab-label="Gerador de CAEPF"
  validate-tab-label="Validador de CAEPF"
  generate-label="Gerar outro CAEPF"
  generate-description="CAEPF gerado para testes de desenvolvimento, com formato e dígito verificador válidos."
  validate-description="Digite um CAEPF para conferir se ele é válido."
  placeholder="Digite um CAEPF para validar"
  valid-label="CAEPF válido"
  invalid-label="CAEPF inválido"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como validar e gerar CAEPF em JavaScript

```js
import { isCAEPF } from 'validation-br';
import { CAEPF } from 'validation-br/caepf';

// Validar sem lançar exceção (isCAEPF() é o mesmo que CAEPF.isValid())
isCAEPF('411.422.600/001-01');       // -> true
isCAEPF(' 411.422.600/001-01');      // -> false (espaço na ponta)
CAEPF.isValid('411.422.600/001-01'); // -> true

// Criar e validar (lança se inválido)
const caepf = new CAEPF('411.422.600/001-01');
caepf.value;      // -> '41142260000101'
caepf.toString(); // -> '41142260000101'
caepf.mask();      // -> '411.422.600/001-01'

// Gerar um CAEPF de exemplo válido
const newCaepf = CAEPF.generate(); // instância com um CAEPF aleatório válido
newCaepf.value;  // ex.: '02795310572905'
newCaepf.mask(); // ex.: '027.953.105/729-05'

// Calcular o DV a partir dos 12 primeiros dígitos (base do CPF + número de ordem)
CAEPF.checksum('411422600001'); // -> '01'
```

## Como o dígito verificador do CAEPF é calculado

O CAEPF tem 14 caracteres, no formato `000.000.000/000-00`: os 9
primeiros são a base do CPF do titular (sem os 2 dígitos verificadores
do próprio CPF), os 3 seguintes são um **número de ordem** — já que uma
mesma pessoa pode ter várias atividades ou estabelecimentos, cada um
com seu próprio CAEPF —, e os 2 últimos são os dígitos verificadores.

O cálculo é uma soma ponderada por coluna, igual ao CPF/CNPJ, mas com
uma diferença importante: aqui o dígito verificador é o **resto direto**
da divisão por 11 (não `11 - resto`). Depois de calcular DV1 e DV2 dessa
forma, o CAEPF ainda passa por um ajuste final que não existe em nenhum
outro documento desta lista: os dois dígitos juntos somam 12 e, se
ultrapassarem 99, subtraem 100.

<img src="/diagrams/caepf-check-digits.svg" alt="Cálculo passo a passo dos dígitos verificadores do CAEPF" />

<script setup lang="ts">
import { CAEPF } from 'validation-br-v2/caepf'

function handleValidate(value: string) {
  return CAEPF.isValid(value)
}

function handleGenerate(withMask: boolean) {
  const gerado = CAEPF.generate()
  return withMask ? gerado.mask() : gerado.toString()
}
</script>
