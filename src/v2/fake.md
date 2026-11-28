---
outline: deep
title: Gerador de dados fake (.fake()) — CPF, CNPJ alfanumérico e documentos para testes
description: Gere CPF para teste, CNPJ numérico ou alfanumérico para desenvolvimento, CNH, Boleto, Chave Pix e outros documentos brasileiros válidos em JavaScript e TypeScript com .fake().
---

# Dados fake para testes e desenvolvimento (`.fake()`)

Gere CPF, CNPJ alfanumérico, CNH, Boleto, Chave Pix e outros documentos brasileiros matematicamente válidos em uma linha de código.

Precisa **gerar CPF para teste**, **gerar CNPJ para desenvolvimento** (incluindo o novo CNPJ alfanumérico de 2026), popular *seeds* de banco de dados ou criar *fixtures* para testes automatizados com Jest, Vitest ou Playwright? Na `validation-br` v2, os validadores possuem o método estático `.fake()`, que devolve diretamente uma instância de [Value Object](/v2/value-object) já validada — pronta para ser usada sem máscara (`.value`), formatada (`.mask()`) ou ofuscada (`.redact()`).

## Exemplo prático: gerando CPF e CNPJ para testes

```ts
import { CPF } from 'validation-br/cpf'
import { CNPJ } from 'validation-br/cnpj'

// Gera um CPF válido para testes e seeds
const cpf = CPF.fake()
cpf.value     // -> '90625966651' (somente dígitos, ideal para banco de dados)
cpf.mask()    // -> '906.259.666-51' (formatado, ideal para formulários e UI)
cpf.redact()  // -> '***.259.666-**' (ofuscado para LGPD)

// Gera um CNPJ numérico válido
const cnpjNumerico = CNPJ.fake()
cnpjNumerico.mask() // -> '55.585.709/0001-98'

// Gera um CNPJ alfanumérico válido (padrão Receita Federal 2026)
const cnpjAlfa = CNPJ.fake({ alphanumeric: true })
cnpjAlfa.value  // -> 'WXBC21FX000100'
cnpjAlfa.mask() // -> 'WX.BC2.1FX/0001-00'
```

## Exemplos com opções específicas

Alguns documentos aceitam opções no `.fake()` para controlar o cenário do seu teste:

```ts
import { Phone } from 'validation-br/phone'
import { CEP } from 'validation-br/cep'
import { UF } from 'validation-br/uf'
import { Boleto } from 'validation-br/boleto'
import { PixKey, PixKeys } from 'validation-br/pix-key'

// Telefone celular de um DDD específico
Phone.fake({ ddd: '11', isMobile: true }).mask()
// -> '11 991234567'

// CEP válido dentro da faixa de São Paulo
CEP.fake({ uf: UF.SP }).mask()
// -> '01310-100'

// Boleto bancário com banco, valor e vencimento definidos
Boleto.fake({ bank: '341', amount: 149.9, expiresAt: new Date('2026-12-31') }).mask()

// Chave Pix de um tipo específico (cpf, cnpj, email, phone ou evp)
PixKey.fake({ type: PixKeys.evp }).value
```

> **Atenção:** os números gerados por `.fake()` são criados aleatoriamente apenas respeitando as regras matemáticas de formato e dígito verificador de cada documento. Use-os exclusivamente para testes, desenvolvimento, *staging* e *seeds*.

## Todos os documentos com suporte a geração de dados fake

Cada documento da biblioteca possui documentação própria com exemplos interativos no navegador (incluindo botão de gerar exemplo). Consulte a página de cada documento:

- [CPF](/v2/cpf) — `CPF.fake()`
- [CNPJ](/v2/cnpj) — `CNPJ.fake()` e `CNPJ.fake({ alphanumeric: true })`
- [CNH](/v2/cnh) — `CNH.fake()`
- [PIS / PASEP / NIS / NIT](/v2/pis-pasep) — `PIS.fake()`
- [Título de Eleitor](/v2/tituloEleitor) — `TituloEleitor.fake()`
- [NUP17](/v2/nup17) — `NUP17.fake()`
- [Processo Judicial](/v2/judicial-process) — `JudicialProcess.fake({ year, court, subCourt, origin })`
- [Código de Rastreamento Postal](/v2/postal-track-code) — `PostalTrackCode.fake()`
- [RENAVAM](/v2/renavam) — `Renavam.fake()`
- [Placa de Veículo (CarPlate)](/v2/carplate) — `CarPlate.fake()`
- [Boleto](/v2/boleto) — `Boleto.fake({ bank, amount, expiresAt })`
- [CAEPF](/v2/caepf) — `CAEPF.fake()`
- [CEP](/v2/cep) — `CEP.fake({ uf })`
- [Certidão](/v2/certidao) — `Certidao.fake({ ano, tipoLivro, servico, ... })`
- [CBI / SINTER](/v2/cbi_sinter) — `CBISinter.fake()`
- [Chave Pix](/v2/pix-key) — `PixKey.fake({ type })`
- [E-mail](/v2/email) — `Email.fake()`
- [Telefone](/v2/phone) — `Phone.fake({ ddd, isMobile, isLandline })`
- [UUID](/v2/uuid) — `UUID.fake()`
- [UF](/v2/uf) — `UF.getRandom()`
