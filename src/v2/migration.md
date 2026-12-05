---
title: Migração 1.x → 2.0 — guia de breaking changes
description: Guia de migração da validation-br — como a API de funções soltas da versão 1.x virou classes imutáveis em TypeScript na versão 2.0, com exemplos.
---

# Migrando da 1.x para a 2.x

Migre da API de funções soltas da 1.x para os Value Objects imutáveis da 2.x.

## Por que migrar para a 2.x?

Na 1.x, cada documento era um conjunto de funções soltas (`validate`, `dv`, `fake`, `mask`, `normalize`). Na 2.x, cada documento é uma **[classe imutável (Value Object)](/v2/value-object)** que já valida no construtor e guarda o valor normalizado — menos chamadas repetidas, menos chance de esquecer de normalizar antes de validar, além de recursos exclusivos da v2 como **CNPJ alfanumérico**, **ofuscação LGPD (`.redact()`)** e suporte nativo ao **[Standard Schema v1](/v2/standard-schema)**.

As funções importadas diretamente de `validation-br`, como `isCPF` e `isCNPJ`, continuam funcionando exatamente como antes — a mudança afeta só quem importava os submódulos (`validation-br/cpf`, `validation-br/cnpj` etc).

| 1.x (submódulo) | 2.0 (submódulo) | O que muda |
| --- | --- | --- |
| `validate('01234567890')` → `true`/`false` | `new CPF('01234567890')` → lança `ValidationBRError` se inválido | O construtor não retorna mais `false`. Se só quiser um booleano, use `isCPF()` ou `CPF.isValid()` |
| `dv('906.259.666')` → `'51'` | `CPF.checksum('906259666')` → `'51'` | `dv()` foi removido, veja "`checksum()`" abaixo |
| `fake()` → `'90625966651'` / `fake(true)` → `'906.259.666-51'` | `CPF.generate()` → **instância** de `CPF` | Veja "`generate()`" abaixo |
| `mask('90625966651')` → `'906.259.666-51'` | `new CPF('90625966651').mask()` | Veja "`mask()`" abaixo |
| `normalize('906.259.666-51')` → `'90625966651'` | `new CPF('906.259.666-51').value` (ou `.toString()`) | Veja "`normalize()`" abaixo |
| `import { CPF } from 'validation-br/dist/cpf'` | `import { CPF } from 'validation-br/cpf'` | O caminho perdeu o prefixo `dist/` |

## A classe é imutável (value object)

O valor passado no construtor é validado e convertido para o formato
interno normalizado nesse momento — e não muda mais depois disso.

```js
const cpf = new CPF('906.259.666-51')
cpf.value // -> '90625966651', sempre o mesmo valor para essa instância
```

## `checksum()` não faz mais suposições sobre o formato

Em 1.x, `dv()` tentava adivinhar o formato do valor recebido: aceitava
número ou string, com ou sem máscara, e limpava tudo o que não fosse
dígito antes de calcular. Em 2.0, `checksum()` espera receber exatamente
os dígitos esperados — sem máscara, sem conversão implícita.

```js
// 1.x
dv(906259666)          // -> '51'
dv('906.259.666')      // -> '51'

// 2.0
CPF.checksum('906259666')   // -> '51'
CPF.checksum('906.259.666') // -> lança exceção, limpe antes de chamar
```

## `fake()` virou `generate()` e retorna uma instância

```js
const cpf = CPF.generate()
cpf.value  // -> somente o número, ex.: '90625966651'
cpf.mask() // -> com máscara, ex.: '906.259.666-51'
```

Até a 2.5, o método da 2.x se chamava `fake()`. Ele ainda funciona, mas está depreciado.

## `mask()` agora é método de instância

```js
new CPF('90625966651').mask() // -> '906.259.666-51'
```

## `normalize()` não existe mais

```js
new CPF('906.259.666-51').value // -> '90625966651'
```

## Mudanças dentro da 2.x (2.4 a 2.10)

Nenhuma delas remove um nome antigo. O que foi renomeado continua funcionando, marcado como depreciado.

| Versão | O que mudou | O que fazer |
| --- | --- | --- |
| 2.4 | **Formato estrito.** O formato é conferido no valor exatamente como chegou: espaço nas pontas ou separador fora do lugar tornam o valor inválido. O `value` sai sempre limpo. Vazio, curto e longo lançam `InvalidFormatException`. | Se o valor vem de um formulário, faça `trim()` antes de validar. |
| 2.4 | **`CBISinter` virou `CIB`**, com o dígito verificador corrigido para códigos só com números. | Use `CIB` de `validation-br/cib`, `isCIB()` e `cibSchema`. |
| 2.5 | **`isValid()`** em todas as classes: diz se o valor é válido sem lançar exceção. `Certidao.validate()` e `CarPlate.validate()` estão depreciados. | Troque `try { new CPF(v) }` por `CPF.isValid(v)` quando só precisar do booleano. |
| 2.10 | **`generate()`** em todas as classes. `fake()` está depreciado. | Troque `CPF.fake()` por `CPF.generate()`, e o mesmo nas outras classes. |

Quer continuar na 1.x por enquanto? A documentação da <a href="/v1">versão legacy está aqui</a>.
