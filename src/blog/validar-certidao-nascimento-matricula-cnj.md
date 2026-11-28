---
outline: deep
sidebar: false
title: "Como validar a matrícula da certidão de nascimento"
description: "Entenda os 32 dígitos da matrícula de certidões de nascimento, casamento e óbito e valide os dígitos verificadores em TypeScript com a validation-br."
date: 2026-09-28
cover: /blog/validar-certidao-nascimento-matricula-cnj-cover.png
tags:
  - certidao
  - cartorio
  - typescript
  - brasil
aside: false
editLink: false
---

# Como validar a matrícula da certidão de nascimento

![Capa do post sobre a matrícula de certidão](/blog/validar-certidao-nascimento-matricula-cnj-cover.png)

A certidão de nascimento no padrão nacional do CNJ (Conselho Nacional de Justiça) tem uma matrícula de 32 dígitos, com dois verificadores no final. A `validation-br` tem um validador para ela.

## O que é a matrícula

É o número impresso nas certidões de cartório. O mesmo padrão serve para nascimento, casamento, óbito e outros registros civis. Nele estão o cartório, o livro, a folha e o termo do registro.

Ela costuma aparecer assim:

```
104539 01 55 2013 1 00012 021 0000123 21
```

| Trecho | Tamanho | Significado |
| --- | --- | --- |
| `104539` | 6 | Código nacional do cartório (serventia) |
| `01` | 2 | Código do acervo |
| `55` | 2 | Tipo de serviço (55 é o registro civil das pessoas naturais) |
| `2013` | 4 | Ano do registro |
| `1` | 1 | Tipo do livro |
| `00012` | 5 | Número do livro |
| `021` | 3 | Número da folha |
| `0000123` | 7 | Número do termo |
| `21` | 2 | Dígitos verificadores |

O tipo do livro diz qual é o registro: `1` é nascimento, `2` é casamento, `3` é casamento religioso com efeitos civis, `4` é óbito, `5` é natimorto, `6` é proclamas e `7` são outros atos do Livro E.

## Como validar

```bash
npm install validation-br
```

Se você só precisa saber se a matrícula é válida, use `isCertidao`:

```ts
import { isCertidao } from 'validation-br'

isCertidao('104539015520131000120210000123-21') // -> true
isCertidao('104539015520131000120210000123-22') // -> false
```

A classe `Certidao` também guarda o valor sem pontuação e aplica a máscara. Na entrada ela aceita espaços, pontos e traços.

```ts
import { Certidao } from 'validation-br/certidao'

const certidao = new Certidao('104539015520131000120210000123-21')

certidao.value
// -> '10453901552013100012021000012321'

certidao.mask()
// -> '104539 01 55 2013 1 00012 021 0000123 21'
```

Se a matrícula for inválida, o construtor lança uma exceção.

## Como os dígitos verificadores são calculados

Os dois dígitos usam Módulo 11, com pesos que se repetem de 0 a 10. O primeiro é calculado sobre os 30 primeiros dígitos. No segundo, o primeiro dígito verificador entra na conta.

O dígito é o próprio resto da divisão por 11. Quando o resto é 10, o dígito é `1`.

```ts
Certidao.checksum('104539015520131000120210000123') // -> '21'
```

Na [documentação](/v2/certidao) tem um diagrama com a conta coluna por coluna.

## Descobrindo se é uma certidão de nascimento

O tipo do livro fica na 15ª posição do valor sem pontuação. A biblioteca exporta o enum `CertidaoTipoLivro`, assim você não precisa decorar os códigos:

```ts
import { CertidaoTipoLivro } from 'validation-br'
import { Certidao } from 'validation-br/certidao'

function isBirthRecord(input: string): boolean {
  const certidao = new Certidao(input)
  return certidao.value.charAt(14) === CertidaoTipoLivro.Nascimento
}

isBirthRecord('104539015520131000120210000123-21') // -> true
```

Isso serve para um formulário que pede a certidão de nascimento e precisa recusar a de casamento.

## Gerando matrículas para teste

O `Certidao.fake()` gera uma matrícula com dígitos corretos. Você pode escolher o tipo do livro, o ano e outros campos:

```ts
import { CertidaoTipoLivro } from 'validation-br'
import { Certidao } from 'validation-br/certidao'

const casamento = Certidao.fake({
  tipoLivro: CertidaoTipoLivro.Casamento,
  ano: 2020,
})

casamento.mask() // matrícula aleatória de casamento, de 2020
```

A validação é local. Para saber se a certidão existe, é preciso consultar o cartório ou o serviço oficial do registro civil.

## Links

- [Documentação do validador de Certidão](/v2/certidao)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
