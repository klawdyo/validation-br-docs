---
outline: deep
sidebar: false
title: "Como validar o CIB, o Código Imobiliário Brasileiro"
description: "Saiba o que é o CIB, o identificador nacional de imóveis do SINTER, como funciona a Base 32 de Crockford e como validar o código em TypeScript."
date: 2026-10-26
cover: /blog/cib-sinter-codigo-imobiliario-brasileiro-cover.png
tags:
  - sinter
  - imoveis
  - typescript
  - brasil
aside: false
editLink: false
---

# Como validar o CIB, o Código Imobiliário Brasileiro

![Capa do post sobre o Código Imobiliário Brasileiro](/blog/cib-sinter-codigo-imobiliario-brasileiro-cover.png)

O CIB é um identificador nacional de imóveis. Ele faz parte do SINTER, o Sistema Nacional de Gestão de Informações Territoriais, que é gerido pela Receita Federal. A `validation-br` valida esse código.

Com ele, cartórios e prefeituras podem se referir ao mesmo imóvel pelo mesmo número, sem depender da matrícula local. O validador da biblioteca entrou na versão 2.0.0, junto com os de CEP e de certidão.

## O formato

São 8 caracteres: 7 de base, com letras e números, e 1 dígito verificador. A biblioteca usa a máscara `0000000-0`, como em `41DNR43-3`.

As letras seguem a Base 32 de Crockford, um alfabeto feito para códigos que pessoas precisam ler e digitar:

- não há diferença entre maiúsculas e minúsculas;
- as letras `I`, `L`, `O` e `U` não fazem parte dele, e nenhum código é emitido com elas;
- o manual da Receita diz que, na leitura, `I` e `L` valem `1` e `O` vale `0`, para converter cadastros antigos digitados à mão. A conversão é feita antes de validar: um código com essas letras é inválido.

## Validando

```bash
npm install validation-br
```

```ts
import { isCBISinter } from 'validation-br'

isCBISinter('41DNR433') // -> true
isCBISinter('41dnr433') // -> true
```

A função e a classe se chamam `isCBISinter` e `CBISinter`, e o subcaminho é `cbi_sinter`.

```ts
import { CBISinter } from 'validation-br/cbi_sinter'

const cib = new CBISinter('41DNR433')

cib.value // -> '41DNR433'
cib.mask() // -> '41DNR43-3'
```

## Caracteres parecidos

Se alguém digitar a letra `l` no lugar do número `1`, a classe corrige e devolve o código na forma padrão:

```ts
new CBISinter('4ldnr433').value // -> '41DNR433'
```

Por isso, grave e compare o `.value`. Se você comparar o texto digitado, o mesmo imóvel pode parecer dois:

```ts
const sameProperty = (a: string, b: string): boolean =>
  new CBISinter(a).value === new CBISinter(b).value

sameProperty('4ldnr433', '41DNR433') // -> true
```

## Como o dígito verificador é calculado

Cada um dos 7 caracteres da base vira um número de 0 a 31, pela tabela de Crockford. Esses números são multiplicados pelos pesos `4, 3, 9, 5, 7, 1, 8` e depois somados.

O verificador é o resto da divisão dessa soma por 31, convertido de volta para um caractere do mesmo alfabeto, então ele pode ser uma letra. Como o maior resto é 30, que corresponde ao `Y`, o verificador nunca é `Z`. A base pode ter `Z`.

### Um exemplo com números

Na base `41DNR43`, as letras `D`, `N` e `R` valem 13, 21 e 24:

| Caractere | 4 | 1 | D | N | R | 4 | 3 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Valor | 4 | 1 | 13 | 21 | 24 | 4 | 3 |
| Peso | 4 | 3 | 9 | 5 | 7 | 1 | 8 |
| Produto | 16 | 3 | 117 | 105 | 168 | 4 | 24 |

A soma é 437, e o resto de 437 por 31 é 3. Como o valor 3 corresponde ao caractere `3`, o código completo é `41DNR43-3`. No código:

```ts
CBISinter.checksum('41DNR43') // -> '3'
```

A [documentação](/v2/cib) tem um diagrama com a conta completa.

## No banco de dados e no formulário

Como o código mistura letras e números, grave os 8 caracteres do `.value` em um campo de texto. No formulário, não use teclado numérico nem remova as letras ao limpar a entrada.

## Gerando códigos para teste

```ts
CBISinter.fake().mask()
```

A validação é local e não consulta o SINTER.

## Links

- [Documentação do validador de CBI/SINTER](/v2/cib)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
