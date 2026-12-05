---
outline: deep
title: Gerador de boleto e validador de linha digitável
description: Gere boleto bancário válido para testes e valide linha digitável e código de barras em JavaScript ou TypeScript, extraindo banco, valor e vencimento.
---

# Boleto

Gerador de boleto para testes e validação de boleto.

Use o validador de boleto para converter entre linha digitável e código de barras, extraia banco, valor e vencimento, e veja a implementação completa em JavaScript, TypeScript e Node.js com a validation-br. Boleto bancário é o meio de cobrança e pagamento mais usado no Brasil fora de cartão e Pix. O validador entende tanto a **linha digitável** (47 dígitos, a sequência impressa pra digitar manualmente) quanto o **código de barras** (44 dígitos), convertendo entre os dois formatos e também expondo campos já decompostos: banco, valor, data de vencimento e o "campo livre".

<DocPlayground
  generate-tab-label="Gerador de boleto"
  validate-tab-label="Validador de boleto"
  generate-label="Gerar outro boleto"
  generate-description="Boleto gerado para testes de desenvolvimento, com formato e dígitos verificadores válidos. Abaixo, as partes do boleto, como devolvidas pelo parse()."
  validate-description="Digite a linha digitável ou o código de barras de um boleto para conferir se ele é válido."
  placeholder="Digite uma linha digitável ou código de barras para validar"
  valid-label="Boleto válido"
  invalid-label="Boleto inválido"
  fields-description="Preencha para fixar um dado. O que ficar vazio é gerado aleatoriamente."
  :fields="fields"
  :details="handleDetails"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como validar e gerar boleto em JavaScript

```js
import { isBoleto } from 'validation-br';
import { Boleto } from 'validation-br/boleto';

// Validar sem lançar exceção (isBoleto() é o mesmo que Boleto.isValid())
isBoleto('34198.53241 94297.019419 40804.574073 7 16770000123456');       // -> true
isBoleto(' 34198.53241 94297.019419 40804.574073 7 16770000123456');      // -> false (espaço na ponta)
Boleto.isValid('34198.53241 94297.019419 40804.574073 7 16770000123456'); // -> true

// Criar a partir da linha digitável (com ou sem máscara)
const boleto = new Boleto('34198.53241 94297.019419 40804.574073 7 16770000123456');
boleto.value;      // -> '34198532419429701941940804574073716770000123456'
boleto.toString(); // -> '34198532419429701941940804574073716770000123456'

// Ou a partir do código de barras
Boleto.fromBarcode('34197167700001234568532494297019414080457407');

// Converter entre os formatos sem criar instância
Boleto.linhaDigitavelToBarcode('34198532419429701941940804574073716770000123456');
// -> '34197167700001234568532494297019414080457407'
Boleto.barcodeToLinhaDigitavel('34197167700001234568532494297019414080457407');
// -> '34198532419429701941940804574073716770000123456'

// Sempre devolve o formato pedido, independente do usado no construtor
boleto.toBarcode(); // -> 44 dígitos
boleto.toString();  // -> 47 dígitos
boleto.mask();       // -> '34198.53241 94297.019419 40804.574073 7 16770000123456'

// Campos decompostos, comuns a todos os boletos
boleto.bank;       // -> '341'
boleto.amount;      // -> 1234.56 (em reais)
boleto.expiresAt;   // -> Date, ou null se não houver vencimento definido
boleto.freeField;   // -> campo livre (25 dígitos), não decomposto por este validador

// Todas as partes de uma vez, inclusive os dígitos verificadores
boleto.parse();
// -> {
//   bank: '341',
//   currency: '9',
//   amount: 1234.56,
//   expirationFactor: '1677',
//   expiresAt: Date (2026-12-31),
//   freeField: '8532494297019414080457407',
//   checksums: { field1: '1', field2: '9', field3: '3', general: '7' },
//   barcode: '34197167700001234568532494297019414080457407',
//   linhaDigitavel: '34198532419429701941940804574073716770000123456'
// }

// Ou sem criar a instância (lança exceção se o boleto for inválido)
Boleto.parse('34198.53241 94297.019419 40804.574073 7 16770000123456').bank; // -> '341'

// Gerar um boleto de exemplo (aceita opções: bank, amount, expiresAt)
const newBoleto = Boleto.generate({ bank: '341', amount: 1234.56, expiresAt: new Date('2026-12-31') });
newBoleto.mask(); // ex.: '34198.48811 00076.684786 49542.323941 1 16770000123456'

// Calcular o DV geral a partir dos 43 dígitos do código de barras SEM o DV
Boleto.checksum('3419167700001234568532494297019414080457407'); // -> '7'
```

## Como o dígito verificador do boleto é calculado

O código de barras tem 44 dígitos: `banco(3) + moeda(1) + DV geral(1) +
fator de vencimento(4) + valor(10) + campo livre(25)`. A linha
digitável (47 dígitos) reorganiza esses mesmos dados em 5 campos, 3
deles com um dígito verificador próprio — ao todo, um boleto tem **4
dígitos verificadores**: 3 de campo (Módulo 10) usados internamente
pelo validador para checar a linha digitável, e o **DV geral** (Módulo
11), o único exposto publicamente via `Boleto.checksum()`.

O DV de cada campo soma o produto dos seus dígitos por pesos
alternados 2 e 1 (da direita pra esquerda), somando os dois algarismos
do resultado quando o produto passa de 9 — o DV é `10 - resto` da
divisão por 10 (se o resto for 0, o DV é 0). Já o DV geral soma o
produto dos 43 dígitos do código de barras (sem o próprio DV) por
pesos cíclicos de 2 a 9, e o resultado é `11 - resto`, com uma exceção:
se o resto for 0 ou 1, o DV é sempre **1** (cada validador desta lista
tem seu próprio valor de exceção — no PIS/PASEP, por exemplo, a
exceção cai para 0).

O diagrama abaixo mostra onde cada um dos 4 dígitos verificadores fica
na linha digitável (azul para os de campo, vermelho para o geral) e o
cálculo de cada um deles.

<img src="/diagrams/boleto-linha-digitavel-check-digits.svg" alt="Onde ficam e como são calculados os 4 dígitos verificadores do Boleto" />

<Callout type="info">
  O fator de vencimento (4 dígitos) conta os dias corridos desde
  07/10/1997 — e essa contagem deu uma volta completa em 22/02/2025,
  quando a Febraban reiniciou o contador. Por isso o validador usa um
  corte em <strong>6000</strong>: um fator abaixo disso é da era nova
  (válida até 2038), um fator igual ou acima é da era antiga (válida
  até 21/02/2025).
</Callout>

<script setup lang="ts">
import { Boleto } from 'validation-br-v2/boleto'

const fields = [
  { key: 'bank', code: 'bank', label: 'Banco', placeholder: 'Aleatório (ex.: 001)' },
  { key: 'amount', code: 'amount', label: 'Valor (R$)', type: 'number', placeholder: 'Aleatório (ex.: 150.90)' },
  { key: 'expiresAt', code: 'expiresAt', label: 'Vencimento', type: 'date' },
]

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

function handleValidate(value: string) {
  return Boleto.isValid(value)
}

function handleGenerate(withMask: boolean, _option: boolean, values: Record<string, string>) {
  const options: { bank?: string; amount?: number; expiresAt?: Date } = {}
  if (values.bank) {
    if (!/^\d{3}$/.test(values.bank)) throw new Error('O banco deve ter 3 dígitos, ex.: 001.')
    options.bank = values.bank
  }
  if (values.amount !== '' && values.amount !== undefined && values.amount !== null) {
    const amount = Number(values.amount)
    if (!(amount >= 0) || amount > 99999999.99) throw new Error('O valor deve ficar entre 0 e 99.999.999,99.')
    options.amount = amount
  }
  if (values.expiresAt) options.expiresAt = new Date(`${values.expiresAt}T00:00:00Z`)

  const newBoleto = Boleto.generate(options)
  return withMask ? newBoleto.mask() : newBoleto.toString()
}

function handleDetails(value: string) {
  const parsed = Boleto.parse(value)
  return [
    { label: 'Banco (bank)', value: parsed.bank },
    { label: 'Moeda (currency)', value: `${parsed.currency} (Real)` },
    { label: 'Valor (amount)', value: brl.format(parsed.amount) },
    {
      label: 'Vencimento (expiresAt)',
      value: parsed.expiresAt ? parsed.expiresAt.toLocaleDateString('pt-BR', { timeZone: 'UTC' }) : 'sem vencimento',
    },
    { label: 'Fator de vencimento', value: parsed.expirationFactor },
    { label: 'Campo livre do banco (freeField)', value: parsed.freeField },
    { label: 'DV do campo 1', value: parsed.checksums.field1 },
    { label: 'DV do campo 2', value: parsed.checksums.field2 },
    { label: 'DV do campo 3', value: parsed.checksums.field3 },
    { label: 'DV geral', value: parsed.checksums.general },
    { label: 'Código de barras (barcode)', value: parsed.barcode },
  ]
}
</script>
