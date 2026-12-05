---
outline: deep
sidebar: false
title: "validation-br 2.0: classes, oito validadores novos e fake()"
description: "A validation-br 2.0.0 transforma cada documento em uma classe, adiciona oito validadores e muda os submódulos. Veja o que quebra e como migrar."
date: 2026-09-14
cover: /blog/validation-br-2-0-lancamento-cover.png
tags:
  - validation-br
  - typescript
  - javascript
  - lancamento
aside: false
editLink: false
---

# validation-br 2.0: classes, oito validadores novos e fake()

![Capa do post de lançamento da validation-br 2.0](/blog/validation-br-2-0-lancamento-cover.png)

Publiquei a versão 2.0.0 da `validation-br`. Cada documento, como `CPF`, `CNPJ` ou `Boleto`, deixou de ser um conjunto de funções soltas e virou uma classe. A versão também traz oito validadores novos.

```sh
npm install validation-br@2.0.0
```

## isCPF e as outras funções continuam iguais

As funções importadas direto do pacote, como `isCPF` e `isCNPJ`, continuam funcionando como antes. O que muda são os submódulos, como `validation-br/cpf`, que agora exportam uma classe.

```ts
import { isCPF, isCNPJ } from 'validation-br'

isCPF('906.259.666-51') // -> true
isCNPJ('12.ABC.345/01DE-35') // -> true
```

## Documentos como classes

As classes funcionam como value objects. O construtor tira a pontuação, valida o valor e lança um `ValidationBRError` se ele for inválido. Depois disso o valor não muda.

```ts
import { CPF } from 'validation-br/cpf'

const cpf = new CPF('906.259.666-51')

cpf.value // -> '90625966651'
cpf.mask() // -> '906.259.666-51'

new CPF('90625966652') // lança 'Dígito verificador inválido'
```

Para trabalhar com outro número, crie outra instância.

## Oito validadores novos

| Classe | O que valida |
| --- | --- |
| [`Boleto`](/v2/boleto) | Linha digitável e código de barras |
| [`CAEPF`](/v2/caepf) | Cadastro de Atividade Econômica da Pessoa Física |
| [`CEP`](/v2/cep) | CEP, com a UF correspondente |
| [`Certidao`](/v2/certidao) | Matrícula de certidão no padrão do CNJ |
| [`CBISinter`](/v2/cib) | Código Imobiliário Brasileiro |
| [`UF`](/v2/uf) | Unidades federativas |
| [`PixKey`](/v2/pix-key) | Chave Pix, com detecção do tipo |
| [`PixCopyPaste`](/v2/pix-copy-paste) | Pix Copia e Cola, com estrutura e CRC16 |

Todos têm uma função de validação no pacote principal, como `isCAEPF` e `isCEP`:

```ts
import { isCAEPF, isCEP, isCertidao, isCBISinter, isUF } from 'validation-br'

isCAEPF('411.422.600/001-01') // -> true
isCEP('59066-090') // -> true
isCertidao('104539015520131000120210000123-21') // -> true
isCBISinter('41DNR433') // -> true
isUF('RN') // -> true
```

## O que quebra na migração

A mudança só afeta quem importa os submódulos:

| Na 1.x | Na 2.0 |
| --- | --- |
| `validate(valor)` devolve `true` ou `false` | `new CPF(valor)` lança erro se for inválido |
| `dv('906.259.666')` | `CPF.checksum('906259666')` |
| `fake()` devolve um texto | `CPF.fake()` devolve uma instância |
| `mask(valor)` | `new CPF(valor).mask()` |
| `normalize(valor)` | `new CPF(valor).value` |
| `validation-br/dist/cpf` | `validation-br/cpf` |

O `checksum()` também mudou de comportamento. O antigo `dv()` limpava tudo que não fosse dígito antes de calcular, e isso podia esconder um valor errado. O `checksum()` espera o valor sem máscara, então limpe a entrada antes de chamar.

Outra mudança: `UUID` e `isUUID` aceitam apenas a versão 4, que é a exigida pelo Banco Central para a chave aleatória do Pix. A documentação antiga falava em versões de 1 a 5.

O [guia de migração](/v2/migration) mostra o antes e o depois com código.

## fake() para testes

O `fake()` agora devolve uma instância válida do documento. Para ter o texto, leia o `.value`:

```ts
const cpf = CPF.fake()

cpf.value // 11 dígitos
cpf.mask() // o mesmo CPF com pontuação
```

No NUP17, o órgão, o sequencial e o ano passaram a ser gerados separadamente, o que dá exemplos mais parecidos com protocolos reais.

## Correções, testes e build

Nesta versão também corrigi a validação de UF maior que 28, passei a exigir no `UUID` o grupo de variante da RFC 4122 e fiz o `Email.mask()` lançar erro quando não há máscara definida.

O pacote é publicado em CommonJS e em ESM, com testes que carregam os dois formatos. Os testes saíram do Jest para o Vitest (915 passando nesta versão), e o CI roda em Node 18, 20, 22 e 24.

A pasta [`examples/`](https://github.com/klawdyo/validation-br/tree/2.0.0/examples) tem integrações com Joi, Yup, Class-Validator, Indicative e Vuelidate.

## Ainda na 1.x?

A [documentação da versão 1](/v1) continua no ar, e o código está no branch [`v1`](https://github.com/klawdyo/validation-br/tree/v1).

## Links

- [Notas da versão no GitHub](https://github.com/klawdyo/validation-br/releases/tag/2.0.0)
- [Documentação](/v2/install)
- [Guia de migração](/v2/migration)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
