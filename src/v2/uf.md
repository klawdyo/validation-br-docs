---
outline: deep
title: Validador de UF e gerador de estado brasileiro
description: Valide sigla de UF, obtenha o nome do estado brasileiro e gere UF aleatória para testes em JavaScript ou TypeScript.
---

# UF

Validação de UF e gerador de UF para testes.

Use o validador de UF para conferir a sigla de duas letras de um estado ou do Distrito Federal, obtenha o nome completo de cada unidade federativa e gere valores aleatórios para testes em Node.js e no navegador com a validation-br. UF é usada em endereços, documentos e faixas de CEP, e esse validador conhece as 27 unidades federativas do Brasil. É usado internamente por outros validadores da biblioteca, como o CEP, para checar a qual estado uma faixa pertence.

## Como validar e gerar UF em JavaScript

```js
import { isUF } from 'validation-br';
import { UF } from 'validation-br/uf';

// Validar sem lançar exceção (isUF() é o mesmo que UF.isValid())
isUF('SP');       // -> true
isUF(' SP');      // -> false (espaço na ponta)
UF.isValid('SP'); // -> true

isUF('sp'); // -> true (minúsculas são aceitas)
isUF('XX'); // -> false

const uf = new UF('SP');
uf.value; // -> 'SP'
uf.short; // -> 'SP'
uf.name;  // -> 'São Paulo'

// Atalhos para cada estado e a lista completa
UF.SP.name;          // -> 'São Paulo'
UF.getList().length; // -> 27
UF.find('RN');       // -> { name: 'Rio Grande do Norte', short: 'RN' }

// Gerar uma UF aleatória para testes
const newUf = UF.generate(); // o mesmo que UF.getRandom()
newUf.short; // ex.: 'RN'
newUf.name;  // ex.: 'Rio Grande do Norte'
```
