---
outline: deep
title: Validador de e-mail e gerador de e-mail para testes
description: Valide formato de e-mail e gere e-mail para testes em JavaScript ou TypeScript, como validador isolado ou junto com a chave Pix.
---

# E-mail

Validação de e-mail e gerador de e-mail para testes.

Use o validador de e-mail para conferir rapidamente o formato de um endereço, isoladamente ou como apoio interno ao reconhecimento de chave Pix, com implementação completa em JavaScript, TypeScript e Node.js na validation-br. É uma validação básica de formato de e-mail — usada internamente pro `PixKey` reconhecer chaves do tipo e-mail, mas também é útil para checar rapidamente um campo de e-mail em formulários de cadastro sem precisar de uma dependência separada só para isso. Por fazer parte de uma biblioteca JavaScript e TypeScript, funciona tanto em Node.js quanto diretamente no navegador.

## Como validar e gerar e-mail em JavaScript

```js
import { isEmail } from 'validation-br';
import { Email } from 'validation-br/email';

// Validar sem lançar exceção (isEmail() é o mesmo que Email.isValid())
isEmail('user@example.com');       // -> true
isEmail(' user@example.com');      // -> false (espaço na ponta)
Email.isValid('user@example.com'); // -> true

const e = new Email('user@example.com');
e.value;    // -> 'user@example.com'
e.redact(); // -> 'us***r@example.com'

const newEmail = Email.generate(); // instância com um e-mail aleatório válido
newEmail.value; // ex.: 'osnibgzsxk@hotmail.com'
```
