---
outline: deep
sidebar: false
title: "Gerador de Pix Copia e Cola e QR Code grátis, com validador"
description: "Gere Pix Copia e Cola e QR Code estático de graça para a sua loja, sem cadastro, e valide qualquer código Pix no navegador ou em JavaScript."
date: 2026-12-04
cover: /blog/gerador-pix-copia-e-cola-qr-code-gratis-cover.png
tags:
  - pix
  - qrcode
  - javascript
  - typescript
aside: false
editLink: false
---

# Gerador de Pix Copia e Cola e QR Code grátis, com validador

![Capa do post sobre o gerador e validador de Pix](/blog/gerador-pix-copia-e-cola-qr-code-gratis-cover.png)

A `validation-br` agora gera Pix. Com a chave, o nome e a cidade de quem recebe, a classe `Pix` monta o Pix Copia e Cola, e a [página do Pix](/v2/pix) desenha o QR Code. Dá para usar de graça e sem cadastro. A mesma classe valida e lê qualquer código Pix que você receber.

## Gerar Pix sem programar

Se você quer só um QR Code para receber na loja, no balcão ou num serviço avulso, não precisa escrever código. Há dois lugares para gerar:

- [pixjs.vercel.app](https://pixjs.vercel.app) tem a interface mais simples, pensada para quem não é programador. Você preenche a chave, o nome, a cidade e, se quiser, o valor, e leva o QR Code e o código Copia e Cola. Esse site usa a `validation-br` por baixo e serve como demonstração do que a biblioteca faz.
- A [página do Pix na documentação](/v2/pix) tem o mesmo gerador, um validador e a explicação de como o código é montado.

Nos dois, o código é gerado no seu navegador. A chave e o valor não são enviados para servidor nenhum.

O Pix gerado é estático: aponta direto para a sua chave, não expira e pode ser pago quantas vezes for preciso. Dá para imprimir o QR Code e colar no caixa, mandar o Copia e Cola pelo WhatsApp ou pôr num orçamento. Se você informar o valor, o cliente só confirma. Sem valor, ele digita quanto vai pagar.

Antes de usar na loja, faça um pagamento pequeno com o QR Code e confira se o dinheiro caiu na conta certa. Uma chave digitada errada manda o Pix para outra pessoa.

### Teste com um Pix de verdade

O QR Code abaixo foi gerado na [página do Pix](/v2/pix) com a minha chave aleatória. Ele não tem valor definido, então quem paga escolhe quanto. Se quiser testar, leia com o app do seu banco ou cole o código. Antes de confirmar, o app deve mostrar Claudio Medeiros como recebedor. Se pagar, você confirma que o código funciona no seu banco e ainda ajuda a manter a biblioteca.

<img src="/blog/gerador-pix-copia-e-cola-qr-code-gratis-qrcode.png" alt="QR Code de Pix para Claudio Medeiros, sem valor definido" width="240" height="240" />

```txt
00020126580014BR.GOV.BCB.PIX013648d0bab3-c3a9-4577-bed9-65ba1f5998695204000053039865802BR5916Claudio Medeiros6005Natal61085965000062450507BLOGPIX50300017BR.GOV.BCB.BRCODE01051.0.063041090
```

## Gerar Pix em JavaScript ou TypeScript

```bash
npm install validation-br
```

```ts
import { Pix } from 'validation-br/pix'

const pix = Pix.generate({
  key: 'fulano@exemplo.com', // CPF, CNPJ, e-mail, telefone ou chave aleatória
  name: 'Fulano de Tal', // até 25 caracteres
  city: 'Natal', // até 15 caracteres
  amount: 25, // opcional
  txId: 'PEDIDO42', // opcional
})

pix.value
// -> '00020126400014BR.GOV.BCB.PIX0118fulano@exemplo.com520400005303986540525.00'
//    + '5802BR5913Fulano de Tal6005Natal62460508PEDIDO4250300017BR.GOV.BCB.BRCODE'
//    + '01051.0.06304E535'
```

O `.value` é o texto do Copia e Cola e também o conteúdo do QR Code. A biblioteca não desenha o QR Code, porque continua sem dependências. No site, uso uma biblioteca de QR Code à parte; no seu projeto, qualquer uma serve.

Algumas regras que a classe aplica sozinha:

- a chave sai no formato do DICT, o diretório de chaves do Banco Central: CPF e CNPJ sem pontuação, telefone com `+55`, e-mail em minúsculas;
- nome, cidade e descrição perdem os acentos;
- sem `txId`, o código usa `***`, que é o valor esperado pelos bancos quando não há identificador;
- valor zero ou vazio fica de fora, e quem paga digita o valor.

Um número de 11 dígitos pode ser um CPF e também um celular sem o `+55`. A classe testa o CPF primeiro. Se a chave for um telefone, passe uma instância de `Phone`:

```ts
import { Pix } from 'validation-br/pix'
import { Phone } from 'validation-br/phone'

const phone = new Phone('84999999999')

const pix = Pix.generate({ key: phone, name: 'Fulano de Tal', city: 'Natal' })
```

O `txId` aparece no extrato e ajuda a saber qual pedido foi pago. Numa loja virtual, use o número do pedido.

## Validar um Pix Copia e Cola

O validador confere o formato de cada campo, os campos obrigatórios e o CRC16 do final do código:

```ts
import { isPix } from 'validation-br'

isPix(pix.value) // -> true

const changed = pix.value.replace('25.00', '95.00')
isPix(changed) // -> false, o CRC não bate mais
```

Para ler os campos de um código recebido, use `Pix.parse()`:

```ts
import { Pix } from 'validation-br/pix'

const fields = Pix.parse(pix.value)

fields.name // -> 'Fulano de Tal'
fields.city // -> 'Natal'
fields.amount // -> '25.00'
fields.account.key // -> 'fulano@exemplo.com'
fields.additional.txId // -> 'PEDIDO42'
```

Isso serve, por exemplo, para mostrar ao cliente quem vai receber e quanto antes de ele pagar. Pix dinâmico, o que tem uma URL no lugar da chave, também é lido e validado. A biblioteca só não gera esse tipo, porque ele é criado pelo sistema do banco.

A validação não consulta o Banco Central. Ela garante que o código está bem formado, mas não diz se a chave existe. O CRC também não protege contra fraude: quem altera o código pode calcular um CRC novo.

## A classe antiga

O post de [validação de Pix e boleto](/blog/validar-chave-pix-copia-e-cola-boleto) usava a `PixCopyPaste`, que só conferia os blocos e o CRC e estava em beta. A `Pix` substitui essa classe, e a função `isPixCopyPaste()` ficou depreciada. Troque por `isPix()`.

## Links

- [Gerador e validador de Pix na documentação](/v2/pix)
- [pixjs.vercel.app, gerador de Pix para quem não programa](https://pixjs.vercel.app)
- [Documentação da chave Pix](/v2/pix-key)
- [Manual de Padrões para Iniciação do Pix, Banco Central](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/II_ManualdePadroesparaIniciacaodoPix.pdf)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
