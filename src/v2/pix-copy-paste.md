---
outline: deep
title: Pix Copia e Cola: validar BR Code e exemplo para testes
description: Valide o Pix Copia e Cola (BR Code) em JavaScript, TypeScript e Node.js, com conferência do formato EMV e do CRC16. Veja como obter um código de teste.
---

# PIX Copy/Paste (BETA)

Valide Pix Copia e Cola (BR Code) com JavaScript e TypeScript.

Use o validador de Pix Copia e Cola para conferir o formato EMV e o CRC16 ao final da string, com implementação completa em JavaScript, TypeScript e Node.js na validation-br. É o texto que aparece quando alguém copia um Pix para colar em outro app. Não é a chave em si, e sim o código completo (BR Code), que já carrega valor, beneficiário e outras informações do pagamento. Aplicativos bancários geram esse texto ao criar uma cobrança, e é ele que costuma ser colado em um campo "Pix Copia e Cola" para efetuar o pagamento.

<Callout type="warning" badge="Beta">
  Esta funcionalidade está em <strong>beta</strong> e não é recomendada
  para uso em produção ainda.
</Callout>

<DocPlayground
  placeholder="Cole um payload Pix Copia e Cola para validar"
  valid-label="Payload válido"
  invalid-label="Payload inválido"
  generate-label="Ver exemplo válido"
  :show-mask-option="false"
  :validate="handleValidate"
  :generate="handleGenerate"
/>

## Gerar Pix Copia e Cola

Quem procura um gerador de Pix Copia e Cola para testes precisa saber de uma limitação: `PixCopyPaste` não possui `fake()`, porque o CRC16 depende de todo o restante do payload e um código aleatório não passaria na validação. Para gerar um código de teste, crie uma cobrança no app do seu banco ou no seu PSP, ou use o exemplo fixo do playground desta página. Em seguida, valide o resultado com a classe:

```js
const copyPaste = new PixCopyPaste(codigoGerado); // lança se inválido
```

## Exemplos (API)

```js
import { PixCopyPaste } from 'validation-br/pix-copy-paste';

const pix = '00020101021226820014br.gov.bcb.pix2560pix.stone.com.br/pix/v2/b411f5c8-e97f-4a18-af0e-fc66491748d7520400005303986540510.005802BR5925DIOGO DA SILVA SANTOS LTD6014RIO DE JANEIRO622905251e3afd7926983f8ffe086cdc16304FF60';

// Criar e validar (lança se inválido)
const copyPaste = new PixCopyPaste(pix);
copyPaste.value;      // -> string normalizada, sem espaços nas pontas
copyPaste.toString(); // -> string normalizada, sem espaços nas pontas
copyPaste.mask();     // -> igual a toString(), não há máscara pro Pix Copia e Cola
```

> `PixCopyPaste` não possui `fake()` nem `checksum()` isolado — o CRC16
> ao final da string é validado internamente contra todo o restante do
> payload, então não dá pra gerar um exemplo aleatório sem montar um
> BR Code completo e válido primeiro.

## Como a validação funciona

O payload segue o formato EMV (o mesmo padrão usado em QR Codes de
pagamento) — uma sequência de blocos `ID + tamanho + valor`. O
validador percorre esses blocos e confere duas coisas: que o último
bloco é o CRC16 (código `63`, tamanho `4`) e que o valor desse CRC
bate com o calculado sobre o restante da string.

<script setup lang="ts">
import { PixCopyPaste } from 'validation-br-v2/pix-copy-paste'

const EXAMPLE = '00020101021226820014br.gov.bcb.pix2560pix.stone.com.br/pix/v2/b411f5c8-e97f-4a18-af0e-fc66491748d7520400005303986540510.005802BR5925DIOGO DA SILVA SANTOS LTD6014RIO DE JANEIRO622905251e3afd7926983f8ffe086cdc16304FF60'

function handleValidate(value: string) {
  try {
    new PixCopyPaste(value)
    return true
  } catch {
    return false
  }
}

function handleGenerate() {
  return EXAMPLE
}
</script>
