---
outline: deep
title: Validador de UUID e gerador de UUID v4
description: Valide UUID e gere UUID v4 para testes em JavaScript ou TypeScript, como validador isolado ou para a chave aleatória (EVP) do Pix.
---

# UUID

Validação de UUID e gerador de UUID para testes.

Use o validador de UUID isoladamente ou como apoio interno ao reconhecimento de chave Pix aleatória, com implementação completa em JavaScript, TypeScript e Node.js na validation-br. É a validação de identificadores UUID — usada internamente como apoio pro `PixKey` reconhecer chaves aleatórias (EVP), que são sempre um UUID. UUIDs também aparecem como identificador único em bancos de dados, filas e APIs, então esse validador pode ser usado sozinho, fora do contexto do Pix. Como o restante da biblioteca, funciona tanto em Node.js quanto no navegador, com tipos TypeScript inclusos.

## Como validar e gerar UUID em JavaScript

```js
import { isUUID } from 'validation-br';
import { UUID } from 'validation-br/uuid';

// Validar sem lançar exceção (isUUID() é o mesmo que UUID.isValid())
isUUID('550e8400-e29b-41d4-a716-446655440000');       // -> true
isUUID(' 550e8400-e29b-41d4-a716-446655440000');      // -> false (espaço na ponta)
UUID.isValid('550e8400-e29b-41d4-a716-446655440000'); // -> true

const id = new UUID('550e8400-e29b-41d4-a716-446655440000');
id.value;    // -> '550e8400e29b41d4a716446655440000'
id.mask();   // -> '550e8400-e29b-41d4-a716-446655440000'
id.redact(); // -> '550e8400-****-****-****-********0000'

const newUuid = UUID.generate(); // instância com um UUID v4 aleatório
newUuid.mask(); // ex.: '03513734-7387-4290-85e2-027588578731'
```
