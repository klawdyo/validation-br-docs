---
outline: deep
title: Gerador de Pix Copia e Cola e QR Code e validador de Pix
description: Gere Pix Copia e Cola e QR Code de Pix estático para testes e valide ou leia qualquer código Pix em JavaScript e TypeScript, com o padrão BR Code do Banco Central.
head:
  - - meta
    - name: keywords
      content: gerar pix, gerador de pix, qr code pix, pix copia e cola, pix estático, validar pix, validador de pix copia e cola, br code, pix javascript, pix typescript
---

# Pix

Gerador de Pix Copia e Cola e QR Code estático para testes e validação de Pix.

<PixPlayground />

<Callout type="info" badge="Privacidade">
  O código é gerado no seu navegador. Nenhum dado digitado aqui é enviado para
  um servidor.
</Callout>

## Como gerar e validar Pix em JavaScript

```js
import { isPix } from 'validation-br';
import { Pix } from 'validation-br/pix';
import { Phone } from 'validation-br/phone';

// Gerar um Pix estático (retorna uma instância de Pix)
const newPix = Pix.generate({
  key: 'fulano@exemplo.com',     // CPF, CNPJ, e-mail, telefone ou chave aleatória
  name: 'Fulano de Tal',         // até 25 caracteres
  city: 'Brasília',              // até 15 caracteres
  amount: 12.5,                  // opcional
  txId: 'PEDIDO123',             // opcional; sem ele, usa ***
  description: 'Pedido 123',     // opcional
  zipcode: '70000-000',          // opcional, sempre em texto
});

newPix.value; // -> o Pix copia e cola, o mesmo texto do QR code
// -> '00020126540014BR.GOV.BCB.PIX0118fulano@exemplo.com0210Pedido 1235204000053039865405'
//    + '12.505802BR5913Fulano de Tal6008Brasilia61087000000062470509PEDIDO12350300017BR.GOV'
//    + '.BCB.BRCODE01051.0.0630407E9'

// Os campos do código
newPix.parse();
// -> {
//   format: '01',
//   account: {
//     gui: 'BR.GOV.BCB.PIX',
//     key: 'fulano@exemplo.com',
//     description: 'Pedido 123'
//   },
//   category: '0000',
//   currency: '986',          // Real
//   amount: '12.50',
//   country: 'BR',
//   name: 'Fulano de Tal',
//   city: 'Brasilia',         // sem acento
//   zipcode: '70000000',
//   additional: {
//     txId: 'PEDIDO123',
//     system: { gui: 'BR.GOV.BCB.BRCODE', version: '1.0.0' }
//   },
//   crc: '07E9'
// }

// Quando você sabe o tipo da chave, passe a instância e evite a ambiguidade CPF/telefone
Pix.generate({ key: new Phone('11987654321'), name: 'Fulano', city: 'Brasilia' });

// Validar e ler um código recebido
const code = newPix.value;
isPix(code);         // -> true
Pix.isValid(code);   // -> true (o mesmo que isPix())
Pix.parse(code);     // -> os campos do código (lança exceção se for inválido)
new Pix(code).value; // -> o código exatamente como foi recebido

// CRC de um código terminado em 6304
Pix.checksum(code.slice(0, -4)); // -> os 4 últimos caracteres do código
```

### Regras de validação

- O código precisa começar em `000201` e terminar em `6304` seguido dos 4 caracteres do CRC.
- Espaços ou quebras de linha nas pontas tornam o código inválido. A lib nunca altera o código recebido.
- O tamanho de cada campo é conferido em todos os níveis, inclusive nos campos internos (26 e 62).
- Entre o início e o fim, os campos podem estar em qualquer ordem.
- Os erros dizem qual campo falhou, por exemplo `Campo obrigatório não preenchido: Nome do recebedor (59)`.

### Regras de geração

- A chave passa pela `PixKey` e sai no formato do DICT: CPF e CNPJ sem pontuação, telefone com `+55`, e-mail e chave aleatória em minúsculas. A chave tem no máximo 77 caracteres.
- Um texto de 11 dígitos pode ser, ao mesmo tempo, um CPF e um celular sem `+55`. A `PixKey` testa o CPF primeiro; para usar telefone, passe `new Phone()`, como no exemplo acima.
- Nome, cidade e descrição perdem os acentos e o que não for ASCII (`º`, emoji). Espaços e maiúsculas ficam como estão.
- Valor zero ou vazio é omitido, e quem paga digita o valor. O valor usa ponto como separador decimal e tem no máximo 13 caracteres.
- Sem `txId`, o código usa `***`, o valor que os bancos esperam quando não há identificador.
- O CEP é validado pela classe `CEP` e precisa ser informado como texto, porque um número apaga o zero à esquerda (`05409000` viraria `5409000`).
- Só Pix estático é gerado. Pix dinâmico (com URL) é apenas lido e validado.

> A classe `Pix` substitui a `PixCopyPaste`, que está depreciada.

## Como o código é montado

O Pix copia e cola segue o padrão **BR Code**, a versão brasileira do EMV QR Code. O código é uma sequência de campos, e cada campo tem 3 partes: o **ID** (2 dígitos), o **tamanho** do valor (2 dígitos) e o **valor**. O nome do recebedor `Fulano de Tal`, por exemplo, vira `5913Fulano de Tal`: ID `59`, 13 caracteres.

Os campos `26` (conta Pix) e `62` (dados adicionais) guardam outros campos dentro, no mesmo formato. O código sempre começa com `000201` e termina com o campo `63`, o **CRC**: um código de verificação de 4 caracteres calculado com o CRC16-CCITT-FALSE (polinômio `0x1021`, valor inicial `0xFFFF`) sobre todo o texto anterior, incluindo o `6304`. Se um único caractere for alterado, o CRC deixa de bater e o banco recusa o código.

<img src="/diagrams/pix-brcode-structure.svg" alt="Como é montado o Pix copia e cola: os campos ID, tamanho e valor do código de exemplo e o cálculo do CRC16" />

## Perguntas frequentes

### O que é Pix estático?

É um QR code que aponta direto para uma chave Pix. Ele não expira e pode ser pago várias vezes, com ou sem valor definido. O Pix dinâmico, com vencimento e cobrança por pedido, é criado pelo sistema do banco: a lib não gera, mas lê e valida.

### Para que serve o identificador (txId)?

É o código da transação, que aparece no extrato e ajuda a conciliar os pagamentos, por exemplo `PEDIDO123`. É opcional.

### A validação confere se a chave existe?

Não. `Pix.isValid()` confere o formato, o tamanho de cada campo e o CRC. Garante que o código está bem formado, mas não consulta o banco.

### Antes de usar um código gerado, o que testar?

Pague um valor pequeno com o QR code e confira se o dinheiro caiu na conta certa. Um erro de digitação na chave manda o Pix para outra pessoa.

## Referências

- [Pix — Banco Central do Brasil](https://www.bcb.gov.br/estabilidadefinanceira/pix)
- [Manual de Padrões para Iniciação do Pix (BR Code), Banco Central](https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/II_ManualdePadroesparaIniciacaodoPix.pdf)
- [Regulamentação do Pix, Banco Central](https://www.bcb.gov.br/estabilidadefinanceira/pix-regulamentacao)
- [API Pix do Banco Central](https://bacen.github.io/pix-api/)
- [EMV QR Code Specification for Payment Systems — Merchant-Presented Mode, EMVCo](https://www.emvco.com/emv-technologies/qr-codes/)
