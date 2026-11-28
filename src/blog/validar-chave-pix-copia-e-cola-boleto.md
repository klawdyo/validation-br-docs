---
outline: deep
sidebar: false
title: "Como validar chave Pix, Pix Copia e Cola e boleto em JS"
description: "Valide chave Pix, Pix Copia e Cola e boleto bancário com a validation-br, descubra o tipo da chave e leia o banco, o valor e o vencimento do boleto."
date: 2026-11-18
cover: /blog/validar-chave-pix-copia-e-cola-boleto-cover.png
tags:
  - pix
  - boleto
  - javascript
  - typescript
aside: false
editLink: false
---

# Como validar chave Pix, Pix Copia e Cola e boleto em JS

![Capa do post sobre validação de meios de pagamento](/blog/validar-chave-pix-copia-e-cola-boleto-cover.png)

A `validation-br` tem três validadores para meios de pagamento: um para chave Pix, um para o Pix Copia e Cola e um para boleto bancário. Eles entraram na versão 2.0.0 e funcionam sem consultar banco nenhum.

```sh
npm install validation-br
```

## Chave Pix

O `isPixKey` aceita os cinco tipos de chave: CPF, CNPJ, e-mail, telefone e chave aleatória.

```ts
import { isPixKey } from 'validation-br'

isPixKey('906.259.666-51') // -> true
isPixKey('fulano@exemplo.com') // -> true
isPixKey('+5584999999999') // -> true
isPixKey('123e4567-e89b-42d3-a456-426614174000') // -> true
isPixKey('abc') // -> false
```

A classe `PixKey` também informa o tipo identificado:

```ts
import { PixKey } from 'validation-br/pix-key'

new PixKey('906.259.666-51').type // -> 'cpf'
new PixKey('12.ABC.345/01DE-35').type // -> 'cnpj'
new PixKey('fulano@exemplo.com').type // -> 'email'
```

Um número de 11 dígitos pode ser um CPF válido e também ter cara de celular. Nesse caso a classe responde `cpf`, porque ele é testado primeiro. Se o seu formulário já pergunta o tipo da chave, compare a resposta com o `.type`.

### Deixando a chave no formato do Pix

A classe valida a chave, mas não a converte para o formato usado no DICT, o diretório de chaves do Banco Central. A pontuação do CPF continua no `.value`, o texto vai para minúsculas (inclusive as letras do CNPJ alfanumérico) e o telefone é aceito com ou sem `+55`.

No DICT, CPF e CNPJ vão sem pontuação, e o telefone vai no formato `+5584999999999`. Se a chave for enviada a uma API de pagamentos, converta antes:

```ts
import { PixKey } from 'validation-br/pix-key'

function formatarChavePix(entrada: string): string {
  const chave = new PixKey(entrada)

  switch (chave.type) {
    case 'cpf':
      return chave.value.replace(/\D/g, '')
    case 'cnpj':
      return chave.value.replace(/[./-]/g, '').toUpperCase()
    case 'phone': {
      const digitos = chave.value.replace(/\D/g, '')
      return '+55' + digitos.replace(/^55(?=\d{10,11}$)/, '')
    }
    default:
      return chave.value
  }
}

formatarChavePix('906.259.666-51') // -> '90625966651'
formatarChavePix('(84) 99999-9999') // -> '+5584999999999'
```

A validação também não diz se a chave está cadastrada nem quem é o dono dela. Essa informação só o DICT tem, por meio da sua instituição de pagamento.

## Pix Copia e Cola

Esse validador está em beta, e não recomendo usá-lo em produção por enquanto.

O Pix Copia e Cola é o texto longo que o pagador copia e cola no aplicativo do banco. Ele é formado por blocos com um identificador, o tamanho e o valor, e termina com um CRC16. O validador percorre os blocos e confere o CRC:

```ts
import { isPixCopyPaste } from 'validation-br'

const pix =
  '00020101021226820014br.gov.bcb.pix2560pix.stone.com.br/pix/v2/b411f5c8-e97f-4a18-af0e-fc66491748d7520400005303986540510.005802BR5925DIOGO DA SILVA SANTOS LTD6014RIO DE JANEIRO622905251e3afd7926983f8ffe086cdc16304FF60'

isPixCopyPaste(pix) // -> true
isPixCopyPaste(pix.replace('10.00', '90.00')) // -> false, o CRC não bate mais
```

Isso pega texto cortado ou alterado sem recalcular o CRC. A limitação é que ele ainda não confere se os campos do Pix estão presentes. Um texto com blocos bem formados e CRC correto passa, mesmo que não seja um Pix. O CRC também não protege contra fraude, porque quem altera o código pode calcular um novo.

## Boleto bancário

O `isBoleto` aceita a linha digitável, com 47 dígitos, ou o código de barras, com 44:

```ts
import { isBoleto } from 'validation-br'

isBoleto('34198.53241 94297.019419 40804.574073 7 16770000123456') // -> true
isBoleto('34198.53242 94297.019419 40804.574073 7 16770000123456') // -> false
```

Na linha digitável, ele confere os dígitos dos três primeiros campos e o dígito geral. Boletos de arrecadação, como contas de água e luz, têm 48 dígitos e ainda não são aceitos.

A classe `Boleto` lê o que está dentro do número:

```ts
import { Boleto } from 'validation-br/boleto'

const boleto = new Boleto(
  '34198.53241 94297.019419 40804.574073 7 16770000123456',
)

boleto.bank // -> '341'
boleto.amount // -> 1234.56
boleto.expiresAt?.toISOString() // -> '2026-12-31T00:00:00.000Z'
boleto.toBarcode() // -> '34197167700001234568532494297019414080457407'
```

A data vem em UTC. Para exibir só o dia, formate com `timeZone: 'UTC'`, senão no horário de Brasília aparece o dia anterior.

O `.value` guarda o formato que você passou, com 47 ou 44 dígitos. Para gravar e comparar boletos, use sempre o `toBarcode()`. Quando precisar da linha digitável, use `toString()` ou `mask()`.

Um boleto válido nessa conferência ainda pode ser falso. Antes de pagar, confira o beneficiário no aplicativo do banco.

## Links

- [Documentação da chave Pix](/v2/pix-key)
- [Documentação do Pix Copia e Cola](/v2/pix-copy-paste)
- [Documentação do boleto](/v2/boleto)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
