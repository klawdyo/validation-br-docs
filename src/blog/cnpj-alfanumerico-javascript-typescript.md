---
outline: deep
sidebar: false
title: "A primeira lib multi-documentos a validar o CNPJ alfanumérico"
description: "A validation-br foi a primeira biblioteca multi-documentos a validar o CNPJ alfanumérico. Veja exemplos em JavaScript e TypeScript do novo formato."
date: 2026-07-31
cover: /blog/cnpj-alfanumerico-javascript-typescript-cover.png
tags:
  - cnpj
  - typescript
  - javascript
  - brasil
aside: false
editLink: false
---

# A primeira lib multi-documentos a validar o CNPJ alfanumérico

![Capa do post sobre CNPJ alfanumérico](/blog/cnpj-alfanumerico-javascript-typescript-cover.png)

A data prevista pela Receita Federal para o primeiro CNPJ com letras é hoje, 31 de julho de 2026. A `validation-br` valida esse formato desde 11 de setembro de 2024, quando publiquei a versão 1.5.1 no npm. Foi a primeira biblioteca multi-documentos a implementar o CNPJ alfanumérico.

Naquela época a Instrução Normativa RFB nº 2.229, que oficializou a mudança, ainda nem tinha saído. Ela é de 15 de outubro de 2024. Usei como base a nota técnica conjunta COCAD/SUARA/RFB nº 49, de maio do mesmo ano.

## O que mudou no CNPJ

Ele continua com 14 posições:

| Posições | Conteúdo | Aceita |
| --- | --- | --- |
| 1 a 8 | Raiz, que identifica a empresa | letras e números |
| 9 a 12 | Ordem do estabelecimento | letras e números |
| 13 e 14 | Dígitos verificadores | números |

O formato com letras vale para inscrições novas. Quem já tem CNPJ fica com o mesmo número, então o seu sistema vai receber os dois formatos.

## Instalação

```bash
npm install validation-br
```

## Validando com isCNPJ

A função `isCNPJ` devolve `true` ou `false`. Ela aceita o valor com ou sem máscara, nos dois formatos, sem nenhuma configuração.

```ts
import { isCNPJ } from 'validation-br'

// Alfanumérico (exemplo usado na documentação técnica do novo formato)
isCNPJ('12.ABC.345/01DE-35') // -> true
isCNPJ('12ABC34501DE35') // -> true

// Numérico, como sempre
isCNPJ('11222333000181') // -> true

// Dígito verificador errado
isCNPJ('12ABC34501DE36') // -> false
```

## Como o dígito verificador é calculado

A conta ainda é um Módulo 11, com os mesmos pesos de antes. A novidade é a conversão de cada caractere em número: pegue o código ASCII dele e subtraia 48.

| Caractere | Código ASCII | Valor na conta |
| --- | --- | --- |
| `0` | 48 | 0 |
| `9` | 57 | 9 |
| `A` | 65 | 17 |
| `B` | 66 | 18 |
| `Z` | 90 | 42 |

Como o `0` é 48 na tabela ASCII, os números continuam valendo o que sempre valeram, e o resultado dos CNPJs antigos é o mesmo.

Em JavaScript, a conversão de um caractere fica assim:

```js
const valorDoCaractere = (caractere) => caractere.charCodeAt(0) - 48

valorDoCaractere('9') // -> 9
valorDoCaractere('A') // -> 17
valorDoCaractere('Z') // -> 42
```

Você não precisa fazer essa conta no seu código, porque o `isCNPJ` já faz.

## Padronizando antes de gravar

Letras minúsculas também passam na validação. Se você grava o CNPJ no banco, converta para maiúsculas e tire a pontuação, para que o mesmo CNPJ não apareça escrito de dois jeitos:

```js
import { isCNPJ } from 'validation-br'

const normalizarCNPJ = (entrada) => entrada.replace(/[./-]/g, '').toUpperCase()

const cnpj = normalizarCNPJ('12.abc.345/01de-35')

cnpj // -> '12ABC34501DE35'
isCNPJ(cnpj) // -> true
```

## O que conferir no seu sistema

Além do validador, outras partes do código podem estar esperando só números. Procure por:

- expressões regulares como `\d{14}`, que rejeitam letras;
- `replace(/\D/g, '')`, que apaga as letras e corta o CNPJ sem dar erro. Para tirar só a pontuação, use `replace(/[./-]/g, '')`;
- colunas numéricas no banco, que precisam virar texto de 14 caracteres;
- conversões com `Number()` ou `parseInt()`;
- campos de formulário com máscara ou teclado só de números;
- integrações com outros serviços que recebem o CNPJ.

## Links

- [Documentação do validador de CNPJ](/v2/cnpj)
- [Instalação da validation-br](/v2/install)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
