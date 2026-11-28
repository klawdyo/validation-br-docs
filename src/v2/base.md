---
outline: deep
title: Base — classe abstrata comum a todos os validadores
description: Entenda a classe abstrata Base da validation-br em TypeScript, responsável pela imutabilidade, .value, .toString(), .mask(), .redact() e criação de validadores customizados.
---

# Base

A classe abstrata comum a todos os 21 validadores da `validation-br`.

Toda classe de documento da `validation-br` (`CPF`, `CNPJ`, `Boleto`, `PixKey`, etc.) herda de `Base`. Ela define o contrato padrão de [Value Object imutável](/v2/value-object) da biblioteca: normalização, validação, `.value`, `.toString()`, `.mask()`, [`.redact()`](/v2/redact) e os métodos estáticos `checksum()` e `fake()`.

Você não instancia `Base` diretamente, mas pode estendê-la para criar validadores próprios do seu domínio com a mesma ergonomia — e ainda transformá-los em schemas compatíveis com [Standard Schema v1](/v2/standard-schema/) usando `createSchema()`.

## Contrato da classe `Base`

| Membro | Tipo | Descrição |
| --- | --- | --- |
| `value` | `get value(): string` | Retorna o valor interno normalizado. |
| `toString()` | `string` | Retorna `this.value` (permite coerção em templates e strings). |
| `mask()` | `string` | Aplica `_mask` ao valor normalizado (ou retorna `_value` quando `_mask` é `null`). |
| `redact()` | `abstract redact(): string` | Retorna o valor parcialmente ofuscado para exibição segura (LGPD). |
| `normalize()` | `protected abstract normalize()` | Normaliza o valor recebido (removendo pontuação/máscara). |
| `validate()` | `protected abstract validate(): boolean` | Executa as regras de formato e dígito verificador. |
| `static checksum(value)` | `string \| null` | Calcula o dígito verificador quando aplicável ao documento. |
| `static fake(options?)` | `unknown` | Gera uma instância válida aleatória para testes. |

## Criando um validador customizado estendendo `Base`

```ts
import { Base } from 'validation-br/base'
import { InvalidFormatException } from 'validation-br/_exceptions/ValidationBRError'
import { createSchema } from 'validation-br/standard-schema'

export class Matricula extends Base {
  protected _mask = '0000-0'

  constructor(protected _value: string) {
    super(_value)
    this.normalize()

    if (!this.validate()) {
      throw new InvalidFormatException()
    }
  }

  protected normalize(): void {
    this._value = this._value.replace(/-/g, '').trim()
  }

  protected validate(): boolean {
    return /^\d{5}$/.test(this._value)
  }

  redact(): string {
    return `**${this._value.slice(2, 4)}-*`
  }
}

const m = new Matricula('1234-5')
m.value    // -> '12345'
m.mask()   // -> '1234-5'
m.redact() // -> '**34-*'

// Ganha suporte completo ao Standard Schema v1 automaticamente
export const matriculaSchema = createSchema(Matricula)
```
