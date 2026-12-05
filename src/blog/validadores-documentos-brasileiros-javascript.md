---
outline: deep
sidebar: false
title: "Os 21 validadores de documentos brasileiros da validation-br"
description: "Conheça todos os validadores da validation-br para JavaScript e TypeScript, de CPF e CNPJ a CEP, telefone e certidão, com função, classe e exemplo."
date: 2026-10-02
cover: /blog/validadores-documentos-brasileiros-javascript-cover.png
tags:
  - typescript
  - javascript
  - opensource
  - brasil
aside: false
editLink: false
---

# Os 21 validadores de documentos brasileiros da validation-br

![Capa com os validadores da validation-br](/blog/validadores-documentos-brasileiros-javascript-cover.png)

Juntei em um lugar só os 21 validadores de documentos e formatos brasileiros da `validation-br`, com a função, a classe e o link da documentação de cada um.

## Como usar

Os validadores seguem o mesmo padrão. A função de validação, como `isCPF`, é importada direto do pacote, e a classe vem do subcaminho do documento:

```ts
import { isRenavam } from 'validation-br'
import { Renavam } from 'validation-br/renavam'

isRenavam('123') // -> false

const renavam = Renavam.fake()
renavam.value // valor normalizado
renavam.mask() // valor formatado
```

O pacote não tem dependências de runtime e funciona com `import` e com `require`.

## Pessoas e empresas

| Documento | Função | Classe | Subcaminho |
| --- | --- | --- | --- |
| [CPF](/v2/cpf) | `isCPF` | `CPF` | `cpf` |
| [CNPJ numérico e alfanumérico](/v2/cnpj) | `isCNPJ` | `CNPJ` | `cnpj` |
| [CAEPF](/v2/caepf) | `isCAEPF` | `CAEPF` | `caepf` |
| [Título de eleitor](/v2/tituloEleitor) | `isTituloEleitor` | `TituloEleitor` | `tituloEleitor` |
| [PIS/PASEP](/v2/pis-pasep) | `isPIS` | `PIS` | `pis-pasep` |
| [Certidão (matrícula CNJ)](/v2/certidao) | `isCertidao` | `Certidao` | `certidao` |

## Veículos e habilitação

| Documento | Função | Classe | Subcaminho |
| --- | --- | --- | --- |
| [CNH](/v2/cnh) | `isCNH` | `CNH` | `cnh` |
| [RENAVAM](/v2/renavam) | `isRenavam` | `Renavam` | `renavam` |
| [Placa (antiga e Mercosul)](/v2/carplate) | `isCarPlate` | `CarPlate` | `carplate` |

## Pagamentos

| Documento | Função | Classe | Subcaminho |
| --- | --- | --- | --- |
| [Boleto bancário](/v2/boleto) | `isBoleto` | `Boleto` | `boleto` |
| [Chave Pix](/v2/pix-key) | `isPixKey` | `PixKey` | `pix-key` |
| [Pix Copia e Cola](/v2/pix-copy-paste) | `isPixCopyPaste` | `PixCopyPaste` | `pix-copy-paste` |

## Contato, endereço e identificadores

| Documento | Função | Classe | Subcaminho |
| --- | --- | --- | --- |
| [Telefone](/v2/phone) | `isPhone` | `Phone` | `phone` |
| [E-mail](/v2/email) | `isEmail` | `Email` | `email` |
| [CEP](/v2/cep) | `isCEP` | `CEP` | `cep` |
| [UF](/v2/uf) | `isUF` | `UF` | `uf` |
| [UUID](/v2/uuid) | `isUUID` | `UUID` | `uuid` |

## Justiça, órgãos públicos, imóveis e correios

| Documento | Função | Classe | Subcaminho |
| --- | --- | --- | --- |
| [Processo judicial](/v2/judicial-process) | `isJudicialProcess` | `JudicialProcess` | `judicial-process` |
| [Protocolo federal (NUP17)](/v2/nup17) | `isNUP17` | `NUP17` | `nup17` |
| [CIB/SINTER](/v2/cib) | `isCBISinter` | `CBISinter` | `cbi_sinter` |
| [Rastreamento dos Correios](/v2/postal-track-code) | `isPostalTrackCode` | `PostalTrackCode` | `postal-track-code` |

## Informações extras de algumas classes

Em alguns casos, a classe também devolve dados tirados do próprio valor.

### Documentos e pagamentos

```ts
import { Boleto } from 'validation-br/boleto'

const boleto = new Boleto(
  '34198.53241 94297.019419 40804.574073 7 16770000123456',
)

boleto.bank // -> '341'
boleto.amount // -> 1234.56
boleto.toBarcode() // código de barras com 44 dígitos
```

```ts
import { PixKey } from 'validation-br/pix-key'

new PixKey('906.259.666-51').type // -> 'cpf'
```

### Telefone

```ts
import { Phone } from 'validation-br/phone'

const phone = new Phone('(84) 98765-4356')

phone.ddd // -> '84'
phone.isMobile // -> true
phone.value // -> '+5584987654356'
```

### CEP

```ts
import { CEP } from 'validation-br/cep'

CEP.getUFByCEP('59066-090').name // -> 'Rio Grande do Norte'
```

O estado é identificado pela faixa do CEP. A biblioteca não consulta se o endereço existe.

## Dados para teste

Quase todas as classes têm o método `fake()`, que devolve uma instância válida:

```ts
import { CPF } from 'validation-br/cpf'
import { CNPJ } from 'validation-br/cnpj'

CPF.fake().mask()
CNPJ.fake({ alphanumeric: true }).mask()
```

O Pix Copia e Cola não tem `fake()`. No caso da UF, o método é `UF.getRandom()`. Os detalhes estão na página de [geração de dados válidos](/v2/generate).

## Links

- [Documentação completa](/v2/install)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
