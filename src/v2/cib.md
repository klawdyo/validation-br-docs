---
outline: deep
title: Gerador de CIB e validador do código imobiliário
description: Gere código CIB (Cadastro Imobiliário Brasileiro) válido para testes e valide o código CIB em JavaScript ou TypeScript, com cálculo do dígito verificador.
---

# CIB

Gerador de CIB para testes e validação de CIB.

<DocPlayground
  generate-tab-label="Gerador de CIB"
  validate-tab-label="Validador de CIB"
  generate-label="Gerar outro código"
  generate-description="CIB gerado para testes de desenvolvimento, com formato e dígito verificador válidos."
  secondary-option-label="CIB alfanumérico"
  secondary-option-description="Gera no formato novo, com letras e números. Desligado, gera um código só com números, como o do antigo NIRF."
  validate-description="Digite um CIB para conferir se ele é válido."
  placeholder="Digite um código CIB para validar"
  valid-label="Código válido"
  invalid-label="Código inválido"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Como validar e gerar CIB em JavaScript

```js
import { isCIB } from 'validation-br';
import { CIB } from 'validation-br/cib';

// Validar sem lançar exceção (isCIB() é o mesmo que CIB.isValid())
isCIB('A3N8Z4F-Y');       // -> true
isCIB(' A3N8Z4F-Y');      // -> false (espaço na ponta)
CIB.isValid('A3N8Z4F-Y'); // -> true
CIB.isValid('a3n8z4fy');  // -> true (minúsculas e hífen opcional)

// Criar e validar (lança se inválido)
const cib = new CIB('A3N8Z4F-Y');
cib.value;    // -> 'A3N8Z4FY'
cib.mask();   // -> 'A3N8Z4F-Y'
cib.redact(); // -> 'A3***4F-*'

// Gerar um código válido aleatório (só números, como o NIRF)
const newCib = CIB.generate();
newCib.mask(); // ex.: '2124764-1'

// Gerar no formato alfanumérico
const newAlphaCib = CIB.generate({ alphanumeric: true });
newAlphaCib.mask(); // ex.: '41DNR43-3'

// Calcular o DV a partir dos 7 primeiros caracteres
CIB.checksum('A3N8Z4F'); // -> 'Y'
CIB.checksum('9999999'); // -> '4'
```

::: warning Nome antigo
Até a versão 2.2, a classe se chamava `CBISinter` e ficava em `validation-br/cbi_sinter`, com a função `isCBISinter()` e o schema `cbiSinterSchema`. Esses nomes continuam funcionando, mas estão depreciados. Use `CIB`, `validation-br/cib`, `isCIB()` e `cibSchema`.
:::

## O que é o CIB

O CIB (Cadastro Imobiliário Brasileiro) é o cadastro nacional de imóveis, urbanos e rurais, gerido pela Receita Federal. É conhecido como o **"CPF dos imóveis"**: cada imóvel recebe um código único, que vale em todo o país e permite cruzar os dados do mesmo imóvel entre cartórios, prefeituras e órgãos públicos.

O CIB substituiu o NIRF (Número do Imóvel na Receita Federal), que identificava os imóveis rurais. O NIRF só tinha números, e as combinações numéricas estavam acabando. Por isso o código passou a usar também letras. Os números do NIRF continuam valendo como CIB, e os códigos novos podem ser alfanuméricos.

Com a reforma tributária (Lei Complementar nº 214/2025), o CIB passa a ser obrigatório para as operações com imóveis **a partir de 2027**. A adoção é em etapas: órgãos federais, cartórios, capitais e o Distrito Federal começaram em 2026, e os demais municípios entram em janeiro de 2027. Vários estados e municípios já estão migrando os seus cadastros.

## Formato aceito

- 7 caracteres na base, um hífen opcional e o dígito verificador: `A3N8Z4F-Y` ou `A3N8Z4FY`.
- Os caracteres são os da Base 32 de Crockford: números de 0 a 9 e letras de A a Z, menos `I`, `L`, `O` e `U`. Maiúsculas e minúsculas são aceitas.
- `I`, `L`, `O` e `U` não existem no alfabeto do CIB, e nenhum código é emitido com elas. Por isso um código com essas letras é inválido.
- Espaços e outros separadores tornam o código inválido.

### Cadastros antigos digitados à mão

O manual da Receita diz que, na leitura, `I` e `L` valem `1` e `O` vale `0`. Isso serve para converter cadastros antigos digitados à mão. A classe `Crockford` faz essa conversão; use antes de validar:

```js
import { CIB } from 'validation-br/cib';
import { Crockford } from 'validation-br';

const typed = '41dnr4i-j'; // "i" digitado no lugar de "1"
CIB.isValid(typed); // -> false

const fixed = Crockford.normalize(typed); // -> '41DNR41J'
CIB.isValid(fixed); // -> true
```

A `Crockford` também converte entre caractere e valor e devolve o alfabeto:

```js
import { Crockford } from 'validation-br';

Crockford.charToInt('Y'); // -> 30
Crockford.intToChar(30);  // -> 'Y'
Crockford.getAlphabet();  // -> '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
Crockford.normalize('U'); // lança erro: U não pertence ao alfabeto
```

## Como o dígito verificador do CIB é calculado

O código tem 7 caracteres na base e 1 dígito verificador (DV). Os códigos antigos do NIRF, que só têm números, também valem como CIB. Por isso o DV é calculado de duas formas.

**Base só com números (módulo 11, o mesmo do NIRF):**

1. Multiplique cada número pelos pesos 8, 7, 6, 5, 4, 3 e 2 e some os produtos.
2. Divida a soma por 11 e subtraia o resto de 11. Se o resto for 0 ou 1, o DV é 0.

Exemplo: em `9999999`, a soma é 315 e o resto é 7. O DV é 11 − 7 = **4**.

<img src="/diagrams/cib-numeric-check-digits.svg" alt="Cálculo passo a passo do dígito verificador do CIB só com números (módulo 11)" />

**Base com letras (módulo 31):**

1. Converta cada caractere para o seu valor na Base 32 de Crockford (0 a 9 valem o próprio número, `A` = 10, `B` = 11 … `Z` = 31, pulando I, L, O e U).
2. Multiplique os valores pelos pesos 4, 3, 9, 5, 7, 1 e 8 e some os produtos.
3. O resto da divisão por 31, convertido de volta para Crockford, é o DV.

<img src="/diagrams/cib-check-digits.svg" alt="Cálculo passo a passo do dígito verificador do CIB com letras (módulo 31)" />

<Callout type="info">
  O resto máximo da divisão por 31 é <strong>30</strong>, que corresponde ao
  caractere <code>Y</code>. Por isso o dígito verificador do CIB
  <strong>nunca é "Z"</strong>.
</Callout>

## Referências

- [Sobre o Cadastro Imobiliário Brasileiro (CIB), Receita Federal](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/sinter/cib)
- [Perguntas frequentes sobre o CIB, Receita Federal](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/perguntas-frequentes/cadastros/cib)
- [Instrução Normativa RFB nº 2.030/2021, que institui o CIB](https://normas.receita.fazenda.gov.br/sijut2consulta/link.action?idAto=118641)
- [Lei Complementar nº 214/2025 (reforma tributária)](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm)
- [Manual da DOI (Receita Federal), seção 4, págs. 35 e 36](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/manuais/doi/doi-importacao.pdf)
- [Base 32 de Douglas Crockford](https://www.crockford.com/base32.html)

<script setup lang="ts">
import { CIB } from 'validation-br-v2/cib'

function handleValidate(value: string) {
  return CIB.isValid(value)
}

function handleGenerate(withMask: boolean, alphanumeric: boolean) {
  const newCib = CIB.generate({ alphanumeric })
  return withMask ? newCib.mask() : newCib.toString()
}
</script>
