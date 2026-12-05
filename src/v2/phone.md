---
outline: deep
title: Validador de telefone e gerador de celular para testes
description: Valide telefone fixo e celular brasileiro e gere telefone para testes em JavaScript ou TypeScript, com ou sem DDI, e use junto com a chave Pix.
---

# Telefone

Validação de telefone e gerador de telefone para testes.

Use o validador de telefone para conferir números fixos e celulares, com ou sem DDI, isoladamente ou como apoio ao reconhecimento de chave Pix, com implementação completa em JavaScript, TypeScript e Node.js na validation-br. É uma validação básica de números de telefone brasileiros — usada internamente pro `PixKey` reconhecer chaves do tipo telefone. Números de telefone aparecem em cadastros, autenticação por SMS e formulários de contato, então esse validador também pode ser usado isoladamente, fora do contexto do Pix.

## Como validar e gerar telefone em JavaScript

```js
import { isPhone } from 'validation-br';
import { Phone } from 'validation-br/phone';

// Validar sem lançar exceção (isPhone() é o mesmo que Phone.isValid())
isPhone('(11) 91234-5678');       // -> true
isPhone(' (11) 91234-5678');      // -> false (espaço na ponta)
Phone.isValid('(11) 91234-5678'); // -> true

const p = new Phone('(11) 91234-5678');
p.value;    // -> '+5511912345678'
p.mask();   // -> '11 912345678'
p.redact(); // -> '+55 11 9****-**78'

const newPhone = Phone.generate(); // instância com um telefone aleatório válido
newPhone.value;  // ex.: '+556932943003'
newPhone.mask(); // ex.: '69 32943003'
```

## Formato aceito

| Tipo | Formato | Regra |
| --- | --- | --- |
| Fixo (STFC/SCM) | DDD + 8 dígitos | O primeiro dígito do número deve ser de `2` a `6`. |
| Celular (SMP) | DDD + 9 dígitos | O número deve começar com `9`. |

O DDI `+55` é opcional, e o DDD precisa existir na lista de códigos nacionais do Brasil.

```js
import { isPhone } from 'validation-br';

isPhone('(21) 2345-6789'); // -> true  (fixo iniciado em 2)
isPhone('(11) 5555-1234'); // -> true  (fixo iniciado em 5)
isPhone('(84) 3331-1454'); // -> true
isPhone('(11) 7555-1234'); // -> false (7 é reserva técnica para fixos)
```

## Referências

A faixa de dígitos de números fixos segue a regulamentação da Anatel:

- [Resolução Anatel nº 749/2022 (Regulamento de Numeração)](https://informacoes.anatel.gov.br/legislacao/resolucoes/2022/1641-resolucao-749), art. 11, inciso I, alínea "a": o identificador de serviço N8 de "2" a "6" é destinado ao Serviço Telefônico Fixo Comutado (STFC) e ao Serviço de Comunicação Multimídia (SCM). Os demais dígitos são reserva técnica.
- Mesma resolução, art. 12, inciso I: o identificador N9 "7", "8" e "9" é destinado ao Serviço Móvel Pessoal (SMP). A validação atual aceita apenas o `9`, que é o utilizado na prática.
