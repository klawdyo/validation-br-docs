---
outline: deep
title: Gerador de CNPJ e validador de CNPJ alfanumérico
description: Gere CNPJ válido para testes, inclusive o novo CNPJ alfanumérico, e valide CNPJ em JavaScript ou TypeScript, com máscara e cálculo do dígito verificador.
---

# CNPJ

Gerador de CNPJ (numérico e alfanumérico) para testes e validação de CNPJ.

Use o validador de CNPJ para conferir o dígito verificador (numérico e alfanumérico), o gerador de CNPJ automático para criar números fake em testes e seeds, e veja a implementação completa em JavaScript, TypeScript e Node.js com a validation-br. O CNPJ identifica uma empresa (ou outra entidade jurídica) perante a Receita Federal — é o CPF das pessoas jurídicas, exigido pra abrir conta bancária, emitir nota fiscal e formalizar qualquer contrato empresarial. Por ser um dos documentos mais validados em sistemas de cadastro empresarial, contar com uma biblioteca testada e com tipagem completa ajuda a evitar implementações caseiras do cálculo do dígito verificador.

<Callout type="new">
  <strong>validation-br suporta CNPJ alfanumérico.</strong> A partir da
  Nota Técnica conjunta COCAD/SUARA/RFB nº 49/2024, os 12 primeiros
  caracteres do CNPJ podem ser letras ou números — com entrada em
  vigor em 2026. O <code>validation-br</code> já valida, mascara e
  gera exemplos dos dois formatos.
</Callout>

<DocPlayground
  generate-tab-label="Gerador de CNPJ"
  validate-tab-label="Validador de CNPJ"
  generate-label="Gerar outro CNPJ"
  generate-description="CNPJ gerado para testes de desenvolvimento, com formato e dígito verificador válidos."
  validate-description="Digite um CNPJ para conferir se ele é válido."
  secondary-option-label="CNPJ alfanumérico"
  secondary-option-description="Gera no novo formato da Receita Federal, com letras e números."
  placeholder="Digite um CNPJ para validar"
  valid-label="CNPJ válido"
  invalid-label="CNPJ inválido"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como validar e gerar CNPJ em JavaScript

```js
import { isCNPJ } from 'validation-br';
import { CNPJ } from 'validation-br/cnpj';

// Validar sem lançar exceção (isCNPJ() é o mesmo que CNPJ.isValid())
isCNPJ('55.585.709/0001-98');       // -> true
isCNPJ(' 55.585.709/0001-98');      // -> false (espaço na ponta)
CNPJ.isValid('55.585.709/0001-98'); // -> true

// Criar e validar (lança se inválido)
const cnpj = new CNPJ('55.585.709/0001-98');
cnpj.value;       // -> '55585709000198'
cnpj.toString();  // -> '55585709000198'
cnpj.mask();      // -> '55.585.709/0001-98'
cnpj.redact();    // -> '**.***.709/0001-**'

// Gerar um CNPJ de exemplo válido (numérico ou alfanumérico)
const newCnpj = CNPJ.generate(); // instância com um CNPJ aleatório válido
newCnpj.value;  // ex.: '73043412000182'
newCnpj.mask(); // ex.: '73.043.412/0001-82'

const newCnpjAlfa = CNPJ.generate({ alphanumeric: true }); // CNPJ alfanumérico
newCnpjAlfa.mask(); // ex.: 'EH.UE9.1HR/0001-82'

// Calcular checksum a partir dos 12 primeiros caracteres
CNPJ.checksum('555857090001'); // -> '98'
```

## Como o dígito verificador do CNPJ é calculado

O CNPJ tem 14 caracteres: os 12 primeiros identificam a empresa e a
filial, e os 2 últimos são dígitos verificadores calculados a partir
dos anteriores. Existem **dois formatos** de base — o cálculo do DV é
o mesmo nos dois, a única diferença é um passo extra de conversão pras
letras.

<div class="cnpj-tabs">
  <div class="cnpj-tabs-nav">
    <button
      class="cnpj-tab-btn"
      :class="{ active: calcTab === 'numeric' }"
      @click="calcTab = 'numeric'"
    >
      CNPJ numérico
    </button>
    <button
      class="cnpj-tab-btn"
      :class="{ active: calcTab === 'alphanumeric' }"
      @click="calcTab = 'alphanumeric'"
    >
      CNPJ alfanumérico
    </button>
  </div>

  <div v-show="calcTab === 'numeric'" class="cnpj-tab-panel">

Os 12 primeiros caracteres são só dígitos. Cada um é multiplicado pelo
seu peso, os produtos são somados, e o resto da divisão por 11 dá o
dígito verificador (`11 - resto`; se der 10, o DV é `0`).

<img src="/diagrams/cnpj-check-digits.svg" alt="Cálculo passo a passo dos dígitos verificadores do CNPJ numérico" />

  </div>

  <div v-show="calcTab === 'alphanumeric'" class="cnpj-tab-panel">

Quando o CNPJ tem letras, cada caractere passa por uma conversão antes
de entrar na soma: um dígito já é seu próprio valor, e uma letra vira o
código ASCII maiúsculo menos 48 (`A` → 65 - 48 = `17`, `B` → `18`, e
assim por diante). Depois dessa conversão, o cálculo é **idêntico** ao
do CNPJ numérico — mesmos pesos, mesma divisão por 11.

<img src="/diagrams/cnpj-alphanumeric-check-digits.svg" alt="Cálculo passo a passo dos dígitos verificadores do CNPJ alfanumérico" />

  </div>
</div>

## Referências

- [Nota Técnica conjunta COCAD/SUARA/RFB nº 49/2024](https://github.com/user-attachments/files/15851229/Nota.COCAD.SUARA.2024.05.49.CNPJ.Alfanumerico-1.pdf) — institui o CNPJ alfanumérico
- [Cálculo do dígito verificador do CNPJ — macoratti.net](http://www.macoratti.net/alg_cnpj.htm)

<script setup lang="ts">
import { ref } from 'vue'
import { CNPJ } from 'validation-br-v2/cnpj'

const calcTab = ref<'numeric' | 'alphanumeric'>('numeric')

function handleValidate(value: string) {
  return CNPJ.isValid(value)
}

function handleGenerate(withMask: boolean, alphanumeric: boolean) {
  const gerado = CNPJ.generate({ alphanumeric })
  return withMask ? gerado.mask() : gerado.toString()
}
</script>

<style scoped>
.cnpj-tabs {
  margin-top: 16px;
}

.cnpj-tabs-nav {
  display: flex;
  gap: 8px;
  border-bottom: 1px solid var(--vp-c-divider);
  margin-bottom: 20px;
}

.cnpj-tab-btn {
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 600;
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--vp-c-text-2);
  border-bottom: 2px solid transparent;
  transition: color 0.15s, border-color 0.15s;
}

.cnpj-tab-btn:hover {
  color: var(--vp-c-text-1);
}

.cnpj-tab-btn.active {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}
</style>
