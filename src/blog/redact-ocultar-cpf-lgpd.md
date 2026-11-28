---
outline: deep
sidebar: false
title: "Como ocultar CPF e outros documentos com o redact()"
description: "Use o redact() da validation-br, presente em cada classe de documento, para ocultar parte de CPF, CNPJ, e-mail e Pix em telas e logs."
date: 2026-11-28
cover: /blog/redact-ocultar-cpf-lgpd-cover.png
tags:
  - lgpd
  - privacidade
  - typescript
  - brasil
aside: false
editLink: false
---

# Como ocultar CPF e outros documentos com o redact()

![Capa do post sobre o método redact](/blog/redact-ocultar-cpf-lgpd-cover.png)

Outra novidade da versão 2.2.0 é o método `.redact()`, presente em todas as classes de documento. Ele devolve o documento com uma parte escondida, para você mostrar em telas, comprovantes e logs.

Pesquisei no npm e a `validation-br` é a única biblioteca de documentos brasileiros que encontrei com um `.redact()` em cada classe de documento. Achei ferramentas que procuram dados em texto livre para mascarar, mas elas fazem outra coisa.

## Como usar

```ts
import { CPF } from 'validation-br/cpf'

const cpf = new CPF('906.259.666-51')

cpf.redact() // -> '***.259.666-**'
```

No CPF, ficam escondidos os 3 primeiros dígitos e os 2 verificadores. É o recorte conhecido como padrão Bacen/CGU.

## Um formato para cada documento

```ts
import { CNPJ } from 'validation-br/cnpj'
import { Email } from 'validation-br/email'
import { Phone } from 'validation-br/phone'
import { PixKey } from 'validation-br/pix-key'

new CNPJ('11.222.333/0001-81').redact()
// -> '**.***.333/0001-**'

new Email('seuemail@gmail.com').redact()
// -> 'se***l@gmail.com'

new Phone('(84) 98765-4356').redact()
// -> '+55 84 9****-**56'

new PixKey('906.259.666-51').redact()
// -> '***.259.666-**'
```

A chave Pix pode ser um CPF, CNPJ, e-mail, telefone ou uma chave aleatória. A classe `PixKey` identifica o tipo e usa o formato dele.

Estes são outros exemplos:

| Documento | Resultado |
| --- | --- |
| CNH | `******994-**` |
| RENAVAM | `******2826-*` |
| Título de eleitor | `****.****.1821` |
| Placa | `AVV-**53` |
| CEP | `75***-***` |
| CAEPF | `***.422.600/***-**` |
| Certidão | `****** ** ** 2013 * ***** *** ******* **` |
| CIB/SINTER | `41***43-*` |
| Rastreamento dos Correios | `FV******286BR` |
| UF | `**` |

A regra de cada um está na [documentação do redact](/v2/redact).

## Em uma resposta de API

Monte o objeto de resposta escolhendo os campos:

```ts
import { CPF } from 'validation-br/cpf'
import { Email } from 'validation-br/email'

type Customer = { name: string; cpf: CPF; email: Email }

const toPublicCustomer = (customer: Customer) => ({
  name: customer.name,
  cpf: customer.cpf.redact(),
  email: customer.email.redact(),
})
```

Chame o `.redact()` no servidor. Se a API enviar o documento inteiro e só a tela esconder, ele continua visível nas ferramentas do navegador.

## Em logs

```ts
logger.info({ cpf: cpf.redact() }, 'Cadastro atualizado')
```

Cuidado com o `JSON.stringify(cpf)`, que inclui os campos internos da instância e o número completo. O mesmo vale para um logger que serializa o objeto inteiro. `` `${cpf}` `` e `cpf.toString()` também devolvem o número completo. No log, chame sempre o `.redact()`.

## Quando o documento é inválido

O `.redact()` é um método da instância, então o documento precisa passar na validação. Para dados antigos, que podem estar errados, defina um texto padrão:

```ts
import { CPF } from 'validation-br/cpf'

function safeCpf(input: string): string {
  try {
    return new CPF(input).redact()
  } catch {
    return 'CPF indisponível'
  }
}
```

Evite devolver o valor original quando a validação falhar.

## Junto com o Standard Schema

Se você usa o [Standard Schema](/blog/standard-schema-documentos-brasileiros), que também chegou na 2.2.0, a opção `output: 'object'` entrega a instância da classe no fim da validação. A partir dela, é só chamar `.redact()` na hora de responder ou de registrar o log.

## LGPD

O resultado do `.redact()` não é um dado anonimizado. Junto com o nome ou a cidade, ele ainda pode identificar alguém, e continua sendo dado pessoal. O método também não criptografa nem altera o que está no banco, onde o documento continua completo.

## Links

- [Documentação do redact](/v2/redact)
- [Value objects na validation-br](/v2/value-object)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
