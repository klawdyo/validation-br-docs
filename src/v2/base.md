---
outline: deep
title: Base — classe abstrata comum a todos os validadores
description: Entenda a classe abstrata Base da validation-br em TypeScript, responsável pela imutabilidade, .value, .toString(), .mask(), .redact() e criação de validadores customizados.
---

# Base

A classe abstrata comum a todos os 21 validadores da `validation-br`.

Toda classe de documento da `validation-br` (`CPF`, `CNPJ`, `Boleto`, `PixKey`, etc.) herda de `Base`. Ela define o contrato padrão de [Value Object imutável](/v2/value-object) da biblioteca: `.value`, `.toString()`, `.mask()`, [`.redact()`](/v2/redact) e os métodos estáticos `isValid()`, `checksum()` e `generate()`.

Você não instancia `Base` diretamente, mas pode estendê-la para criar validadores do seu domínio com a mesma ergonomia, e ainda transformá-los em schemas do [Standard Schema v1](/v2/standard-schema) com `createSchema()`.

## Contrato da classe `Base`

| Membro | Tipo | Descrição |
| --- | --- | --- |
| `value` | `get value(): string` | Retorna o valor interno normalizado. |
| `toString()` | `string` | Retorna `this.value` (permite coerção em templates e strings). |
| `mask()` | `string` | Aplica `_mask` ao valor normalizado (ou retorna `_value` quando `_mask` é `null`). |
| `redact()` | `abstract redact(): string` | Retorna o valor parcialmente ofuscado para exibição segura (LGPD). |
| `static isValid(value)` | `boolean` | Diz se o valor é válido, sem criar instância e sem lançar exceção. |
| `static checksum(value)` | `string \| null` | Calcula o dígito verificador quando o documento tem um. |
| `static generate(options?)` | `unknown` | Gera uma instância válida aleatória para testes. |
| `static fake(options?)` | `unknown` | **Depreciado.** Use `generate()`. |

## Criando um validador customizado estendendo `Base`

As classes da lib seguem sempre a mesma ordem: conferem o formato no valor exatamente como chegou, sem `trim()`, e só depois guardam o valor limpo.

```ts
import { Base } from 'validation-br/base'
import { InvalidFormatException } from 'validation-br/_exceptions/ValidationBRError'
import { createSchema } from 'validation-br/standard-schema'

export class Matricula extends Base {
  protected _mask = '0000-0'

  // Formato aceito: 5 dígitos, com hífen opcional antes do último
  private static readonly _pattern = /^\d{4}-?\d$/

  constructor(protected _value: string) {
    super(_value)

    // 1. Confere o formato no valor exatamente como chegou
    if (!Matricula.isValid(this._value)) {
      throw new InvalidFormatException()
    }

    // 2. Guarda o valor limpo
    this._value = this._value.replace('-', '')
  }

  static isValid(value: string): boolean {
    return typeof value === 'string' && Matricula._pattern.test(value)
  }

  redact(): string {
    return `**${this._value.slice(2, 4)}-*`
  }
}

const m = new Matricula('1234-5')
m.value    // -> '12345'
m.mask()   // -> '1234-5'
m.redact() // -> '**34-*'
Matricula.isValid(' 1234-5') // -> false

// Ganha suporte ao Standard Schema v1
export const matriculaSchema = createSchema(Matricula)
```
