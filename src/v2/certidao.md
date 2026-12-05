---
outline: deep
title: Gerador de matrícula de certidão e validador CNJ
description: Gere matrícula de certidão de nascimento, casamento ou óbito para testes e valide certidões no padrão CNJ em JavaScript ou TypeScript.
---

# Certidão

Gerador de matrícula de certidão para testes e validação de certidão.

Use o validador de certidão para conferir a matrícula no padrão nacional do CNJ (SIRC), cobrindo nascimento, casamento, óbito e mais, com implementação completa em JavaScript, TypeScript e Node.js na validation-br. É o número de matrícula de uma certidão de cartório no padrão nacional do CNJ — permite localizar e conferir a autenticidade da certidão em qualquer cartório do país, através do Sistema de Registro Civil, sem depender do cartório de origem. É comum em processos de habilitação de casamento, inventários e qualquer trâmite que exija comprovar um registro civil já existente.

<DocPlayground
  generate-tab-label="Gerador de certidão"
  validate-tab-label="Validador de certidão"
  generate-label="Gerar outra certidão"
  generate-description="Matrícula de certidão gerada para testes de desenvolvimento, com formato e dígitos verificadores válidos. Abaixo, as partes da matrícula, como devolvidas pelo parse()."
  validate-description="Digite uma matrícula de certidão para conferir se ela é válida."
  placeholder="Digite uma matrícula de certidão para validar"
  valid-label="Certidão válida"
  invalid-label="Certidão inválida"
  fields-description="Escolha o tipo de certidão e preencha o que quiser fixar. O que ficar vazio é gerado aleatoriamente."
  :fields="fields"
  :details="handleDetails"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como validar e gerar certidão em JavaScript

```js
import { isCertidao } from 'validation-br';
import { Certidao, CertidaoTipoLivro, CertidaoServico } from 'validation-br/certidao';

// Validar sem lançar exceção (isCertidao() é o mesmo que Certidao.isValid())
isCertidao('104539015520131000120210000123-21');       // -> true
isCertidao(' 104539015520131000120210000123-21');      // -> false (espaço na ponta)
Certidao.isValid('104539015520131000120210000123-21'); // -> true

// Criar e validar (lança se inválido)
const certidao = new Certidao('104539015520131000120210000123-21');
certidao.value;      // -> '10453901552013100012021000012321'
certidao.toString(); // -> '10453901552013100012021000012321'
certidao.mask();      // -> '104539 01 55 2013 1 00012 021 0000123 21'

// As partes da matrícula (os números ficam em texto, com os zeros à esquerda)
certidao.parse();
// -> {
//   cns: '104539',      // cartório
//   acervo: '01',
//   servico: '55',      // Registro Civil das Pessoas Naturais
//   ano: '2013',
//   tipoLivro: '1',     // nascimento
//   livro: '00012',
//   folha: '021',
//   termo: '0000123',
//   checksum: '21'
// }

// Ou sem criar a instância (lança exceção se a matrícula for inválida)
Certidao.parse('104539015520131000120210000123-21').tipoLivro; // -> '1'

// Gerar uma certidão de exemplo válida. Tudo é opcional:
// cns, acervo, servico, ano, tipoLivro, livro, folha e termo
const newCertidao = Certidao.generate({
  tipoLivro: CertidaoTipoLivro.Obito,
  servico: CertidaoServico.RegistroCivilPessoasNaturais,
  ano: 1999,
});
newCertidao.mask(); // ex.: '120172 01 55 1999 4 37485 159 8815518 90'
newCertidao.parse().tipoLivro; // -> '4' (óbito)

// Calcular o DV a partir dos 30 primeiros dígitos
Certidao.checksum('827660015520261654035919727867'); // -> '31'
```

### `CertidaoTipoLivro` — campo "tipo do livro" do número

| Valor | Significado |
| --- | --- |
| `1` | Nascimento (Livro A) |
| `2` | Casamento (Livro B) |
| `3` | Casamento religioso p/ efeitos civis (Livro B Auxiliar) |
| `4` | Óbito (Livro C) |
| `5` | Natimorto (Livro C Auxiliar) |
| `6` | Proclamas (Livro D) |
| `7` | Outros atos do Livro E (inclui emancipações e interdições) |

### `CertidaoServico` — campo "serviço" do número

| Valor | Significado |
| --- | --- |
| `51` | Notas |
| `52` | Protesto |
| `53` | Registro de Imóveis |
| `54` | Registro de Títulos e Documentos |
| `55` | Registro Civil das Pessoas Naturais |
| `56` | Registro de Contratos Marítimos |
| `57` | Registro de Distribuição |

## Como o dígito verificador da certidão é calculado

A matrícula tem 32 dígitos, no formato
`aaaaaa.bb.cc.dddd.e.fffff.ggg.hhhhhhh-ii`: código nacional da
serventia (cartório), código do acervo, tipo de serviço, ano do
registro, tipo do livro, número do livro, número da folha, número do
termo, e por fim os 2 dígitos verificadores.

O cálculo dos dois DVs é uma soma ponderada por dígito (Módulo 11,
igual ao CPF), com pesos cíclicos diferentes em cada etapa — mas com
uma particularidade que não aparece em nenhum outro documento desta
lista: o DV normalmente é o **resto direto** da divisão por 11, porém
se o resto for **10**, o dígito verificador vira **1** (e não 0, como
acontece no CAEPF, RENAVAM ou Título de Eleitor).

O diagrama abaixo mostra a conta coluna a coluna, digito a dígito —
mesmo formato usado no CPF, CNPJ e CNH — para os dois dígitos
verificadores.

<img src="/diagrams/certidao-check-digits.svg" alt="Cálculo coluna a coluna dos dois dígitos verificadores da Certidão" />

<script setup lang="ts">
import { Certidao } from 'validation-br-v2/certidao'

const tipos: Record<string, string> = {
  '1': 'Nascimento (Livro A)',
  '2': 'Casamento (Livro B)',
  '3': 'Casamento religioso (Livro B Auxiliar)',
  '4': 'Óbito (Livro C)',
  '5': 'Natimorto (Livro C Auxiliar)',
  '6': 'Proclamas (Livro D)',
  '7': 'Outros atos (Livro E)',
}

const servicos: Record<string, string> = {
  '51': 'Notas',
  '52': 'Protesto',
  '53': 'Registro de Imóveis',
  '54': 'Registro de Títulos e Documentos',
  '55': 'Registro Civil das Pessoas Naturais',
  '56': 'Registro de Contratos Marítimos',
  '57': 'Registro de Distribuição',
}

const acervos: Record<string, string> = { '01': 'Acervo próprio', '02': 'Acervo incorporado' }

const fields = [
  {
    key: 'tipoLivro', code: 'tipoLivro', label: 'Tipo de certidão', type: 'select',
    options: [{ value: '', label: 'Aleatório' }, ...Object.entries(tipos).map(([value, label]) => ({ value, label: `${value} - ${label}` }))],
  },
  { key: 'ano', code: 'ano', label: 'Ano do registro', type: 'number', placeholder: 'Aleatório (ex.: 2013)' },
  { key: 'cns', code: 'cns', label: 'Cartório (CNS)', placeholder: 'Aleatório (6 dígitos)' },
  {
    key: 'acervo', code: 'acervo', label: 'Acervo', type: 'select',
    options: Object.entries(acervos).map(([value, label]) => ({ value, label: `${value} - ${label}` })),
    default: '01',
  },
  {
    key: 'servico', code: 'servico', label: 'Serviço', type: 'select',
    options: Object.entries(servicos).map(([value, label]) => ({ value, label: `${value} - ${label}` })),
    default: '55',
  },
  { key: 'livro', code: 'livro', label: 'Livro', type: 'number', placeholder: 'Aleatório (até 5 dígitos)' },
  { key: 'folha', code: 'folha', label: 'Folha', type: 'number', placeholder: 'Aleatório (até 3 dígitos)' },
  { key: 'termo', code: 'termo', label: 'Termo', type: 'number', placeholder: 'Aleatório (até 7 dígitos)' },
]

const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min

function toNumber(value: string, label: string, digits: number) {
  if (!/^\d+$/.test(String(value)) || String(value).length > digits) {
    throw new Error(`${label} deve ter até ${digits} dígitos.`)
  }
  return Number(value)
}

function handleValidate(value: string) {
  return Certidao.isValid(value)
}

function handleGenerate(withMask: boolean, _option: boolean, values: Record<string, string>) {
  const tipoKeys = Object.keys(tipos)
  const options: Record<string, unknown> = {
    // Vazio vira aleatório: tipo entre os 7 livros e ano entre 1950 e o ano atual
    tipoLivro: values.tipoLivro || tipoKeys[randomInt(0, tipoKeys.length - 1)],
    ano: values.ano ? toNumber(values.ano, 'O ano', 4) : randomInt(1950, new Date().getFullYear()),
    acervo: values.acervo,
    servico: values.servico,
  }
  if (values.cns) options.cns = String(toNumber(values.cns, 'O CNS', 6))
  if (values.livro) options.livro = toNumber(values.livro, 'O livro', 5)
  if (values.folha) options.folha = toNumber(values.folha, 'A folha', 3)
  if (values.termo) options.termo = toNumber(values.termo, 'O termo', 7)

  const newCertidao = Certidao.generate(options)
  return withMask ? newCertidao.mask() : newCertidao.toString()
}

function handleDetails(value: string) {
  const parsed = Certidao.parse(value)
  return [
    { label: 'Cartório (cns)', value: parsed.cns },
    { label: 'Acervo (acervo)', value: `${parsed.acervo} - ${acervos[parsed.acervo] ?? 'outro'}` },
    { label: 'Serviço (servico)', value: `${parsed.servico} - ${servicos[parsed.servico] ?? 'outro'}` },
    { label: 'Ano (ano)', value: parsed.ano },
    { label: 'Tipo de certidão (tipoLivro)', value: `${parsed.tipoLivro} - ${tipos[parsed.tipoLivro] ?? 'outro'}` },
    { label: 'Livro (livro)', value: parsed.livro },
    { label: 'Folha (folha)', value: parsed.folha },
    { label: 'Termo (termo)', value: parsed.termo },
    { label: 'Dígitos verificadores (checksum)', value: parsed.checksum },
  ]
}
</script>
