---
outline: deep
sidebar: false
title: "Como criar um validador de RG de São Paulo em TypeScript"
description: "Estenda a classe Base da validation-br e crie um validador de RG de São Paulo com dígito verificador, máscara, ocultação parcial e geração de dados de teste."
date: 2026-11-09
cover: /blog/criar-validador-rg-sp-typescript-cover.png
tags:
  - typescript
  - value-object
  - rg
  - opensource
aside: false
editLink: false
---

# Como criar um validador de RG de São Paulo em TypeScript

![Capa do post sobre como criar um validador com a classe Base](/blog/criar-validador-rg-sp-typescript-cover.png)

Os validadores da `validation-br` estendem uma classe chamada `Base`, e você pode usar essa classe para criar os seus. Como a biblioteca não tem um validador de RG, ele serve bem de exemplo.

## Sobre o RG

Cada estado criou o próprio número de RG. Escolhi o de São Paulo porque ele tem um dígito verificador com uma regra conhecida. Também procurei uma regra do Ceará e não encontrei.

Não achei uma especificação oficial da SSP-SP. A regra abaixo é a que circula entre desenvolvedores, então vale avisar o usuário quando o dígito não bater e avaliar se o seu sistema deve mesmo bloquear o cadastro. A Carteira de Identidade Nacional (CIN) usa o número do CPF, e para ela basta validar o CPF.

## A regra do dígito

1. Multiplique os 8 primeiros dígitos pelos pesos de 2 a 9, da esquerda para a direita.
2. Some os resultados.
3. Calcule `11 - (soma % 11)`.
4. Se der 10, o dígito é `X`. Se der 11, é `0`.

Na base `39406714`, a soma é 178. O resto da divisão por 11 é 2, e `11 - 2` é 9. O RG completo fica `39.406.714-9`.

## O que implementar

Quem estende `Base` precisa destes membros:

| Membro | Para que serve |
| --- | --- |
| `_mask` | Modelo da máscara |
| `normalize()` | Tira a pontuação |
| `validate()` | Aplica as regras do documento |
| `redact()` | Esconde parte do valor para exibição |
| `static checksum()` | Calcula o dígito verificador |
| `static fake()` | Gera um valor válido para teste |

A classe já herda `.value`, `.toString()` e `.mask()`.

## O código

Instale a biblioteca com `npm install validation-br` e crie o arquivo `rg-sao-paulo.ts`:

```ts
import { Base } from 'validation-br/base'
import {
  EmptyValueException,
  InvalidChecksumException,
  InvalidFormatException,
} from 'validation-br/_exceptions/ValidationBRError'

export class RGSaoPaulo extends Base {
  protected _mask = '00.000.000-0'

  constructor(protected _value: string) {
    super(_value)
    this.normalize()

    if (!this.validate()) {
      throw new InvalidChecksumException()
    }
  }

  protected normalize(): void {
    this._value = this._value.replace(/[.\s-]/g, '').toUpperCase()
  }

  protected validate(): boolean {
    if (!this._value) throw new EmptyValueException()
    if (!/^\d{8}[\dX]$/.test(this._value)) throw new InvalidFormatException()

    return RGSaoPaulo.checksum(this._value.slice(0, 8)) === this._value.slice(8)
  }

  redact(): string {
    return `**.***.${this._value.slice(5, 8)}-*`
  }

  static checksum(base: string): string {
    if (!/^\d{8}$/.test(base)) throw new InvalidFormatException()

    const sum = [...base].reduce(
      (total, digit, index) => total + Number(digit) * (index + 2),
      0,
    )
    const result = 11 - (sum % 11)

    if (result === 10) return 'X'
    if (result === 11) return '0'
    return String(result)
  }

  static fake(): RGSaoPaulo {
    const base = String(Math.floor(Math.random() * 100_000_000)).padStart(8, '0')
    return new RGSaoPaulo(`${base}${RGSaoPaulo.checksum(base)}`)
  }
}
```

## Explicando o código

O construtor faz o mesmo que os outros validadores da biblioteca: normaliza e depois valida. Se a validação falhar, a instância não é criada.

O `normalize()` tira apenas pontos, traços e espaços. Se ele apagasse qualquer caractere estranho, um valor com lixo no meio poderia passar. O `toUpperCase()` é para aceitar o `x` minúsculo.

No `validate()`, valor vazio e formato errado lançam as suas próprias exceções. Quando só o dígito está errado, o método devolve `false`, e o construtor lança a exceção de dígito verificador.

## Usando

```ts
import { RGSaoPaulo } from './rg-sao-paulo'

const rg = new RGSaoPaulo('39.406.714-9')

rg.value // -> '394067149'
rg.mask() // -> '39.406.714-9'
rg.redact() // -> '**.***.714-*'

RGSaoPaulo.checksum('39406714') // -> '9'

new RGSaoPaulo('10.000.006-x').value // -> '10000006X'

new RGSaoPaulo('39.406.714-8') // lança 'Dígito verificador inválido'
```

## Criando o isRGSaoPaulo

Bibliotecas de formulários costumam pedir uma função que devolva `true` ou `false`:

```ts
export function isRGSaoPaulo(value: string): boolean {
  try {
    new RGSaoPaulo(value)
    return true
  } catch {
    return false
  }
}
```

## Criando o seu

Para outro documento, troque a máscara, a expressão regular e o cálculo. Se ele não tiver dígito verificador, o `validate()` confere só o formato.

Nos testes, use números válidos que você conferiu em outra fonte. Se o teste usar só o `fake()` e o `checksum()` da própria classe, um erro na regra passa despercebido.

## Links

- [Documentação da classe Base](/v2/base)
- [Value objects na validation-br](/v2/value-object)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
