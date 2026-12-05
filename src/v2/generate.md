---
outline: deep
title: Gerador de documentos para testes (.generate()) — CPF, CNPJ alfanumérico e mais
description: Gere CPF para teste, CNPJ numérico ou alfanumérico, CNH, Boleto, Chave Pix e outros documentos brasileiros válidos em JavaScript e TypeScript com .generate().
---

# Dados para testes e desenvolvimento (`.generate()`)

Gere CPF, CNPJ alfanumérico, CNH, Boleto, Chave Pix e outros documentos brasileiros válidos em uma linha de código.

Toda classe da `validation-br` tem o método estático `.generate()`. Ele devolve uma instância de [Value Object](/v2/value-object) já validada, pronta para usar sem máscara (`.value`), formatada (`.mask()`) ou ocultada (`.redact()`). Serve para *seeds* de banco de dados, *fixtures* e testes automatizados com Jest, Vitest ou Playwright.

::: tip `fake()` está depreciado
Até a versão 2.5, o método se chamava `fake()`. Ele continua funcionando e chama o `generate()`, mas será removido em uma versão futura. Troque `CPF.fake()` por `CPF.generate()`, e o mesmo nas outras classes.
:::

## Gerando CPF e CNPJ

```ts
import { CPF } from 'validation-br/cpf'
import { CNPJ } from 'validation-br/cnpj'

// CPF válido aleatório
const newCpf = CPF.generate()
newCpf.value     // ex.: '90625966651' (só dígitos, para o banco de dados)
newCpf.mask()    // ex.: '906.259.666-51' (formatado, para a tela)
newCpf.redact()  // ex.: '***.259.666-**' (oculto, para logs)

// CNPJ numérico
const newCnpj = CNPJ.generate()
newCnpj.mask() // ex.: '73.043.412/0001-82'

// CNPJ alfanumérico (Receita Federal, 2026)
const newCnpjAlfa = CNPJ.generate({ alphanumeric: true })
newCnpjAlfa.mask() // ex.: 'EH.UE9.1HR/0001-82'
```

## Opções de geração

Alguns documentos aceitam opções para montar o cenário do teste:

```ts
import { Phone } from 'validation-br/phone'
import { CEP } from 'validation-br/cep'
import { UF } from 'validation-br/uf'
import { Boleto } from 'validation-br/boleto'
import { PixKey, PixKeys } from 'validation-br/pix-key'

// Celular de um DDD específico
const newPhone = Phone.generate({ ddd: '11', isMobile: true })
newPhone.mask() // ex.: '11 996175323'

// CEP dentro da faixa do Rio Grande do Norte
const newCep = CEP.generate({ uf: UF.RN })
newCep.mask() // ex.: '59007-998'

// Boleto com banco, valor e vencimento
const newBoleto = Boleto.generate({ bank: '341', amount: 1234.56, expiresAt: new Date('2026-12-31') })
newBoleto.mask() // ex.: '34198.48811 00076.684786 49542.323941 1 16770000123456'

// Chave Pix de um tipo (cpf, cnpj, email, phone ou evp)
const newPixKey = PixKey.generate({ type: PixKeys.evp })
newPixKey.value // ex.: '37531712-9215-4768-8c34-107898996457'
```

> **Atenção:** os valores gerados são aleatórios e só respeitam o formato e o dígito verificador de cada documento. Use-os apenas em testes, desenvolvimento, *staging* e *seeds*.

## Documentos com `generate()`

- [CPF](/v2/cpf): `CPF.generate()`
- [CNPJ](/v2/cnpj): `CNPJ.generate()` e `CNPJ.generate({ alphanumeric: true })`
- [CNH](/v2/cnh): `CNH.generate()`
- [PIS / PASEP / NIS / NIT](/v2/pis-pasep): `PIS.generate()`
- [Título de Eleitor](/v2/tituloEleitor): `TituloEleitor.generate()`
- [NUP17](/v2/nup17): `NUP17.generate()`
- [Processo Judicial](/v2/judicial-process): `JudicialProcess.generate({ year, court, subCourt, origin })`
- [Código de Rastreamento Postal](/v2/postal-track-code): `PostalTrackCode.generate()`
- [RENAVAM](/v2/renavam): `Renavam.generate()`
- [Placa de Veículo](/v2/carplate): `CarPlate.generate()`
- [Boleto](/v2/boleto): `Boleto.generate({ bank, amount, expiresAt })`
- [CAEPF](/v2/caepf): `CAEPF.generate()`
- [CEP](/v2/cep): `CEP.generate({ uf })`
- [Certidão](/v2/certidao): `Certidao.generate({ ano, tipoLivro, servico, ... })`
- [CIB](/v2/cib): `CIB.generate()`
- [Chave Pix](/v2/pix-key): `PixKey.generate({ type })`
- [Pix Copia e Cola](/v2/pix): `Pix.generate({ key, name, city, ... })`
- [E-mail](/v2/email): `Email.generate()`
- [Telefone](/v2/phone): `Phone.generate({ ddd, isMobile, isLandline })`
- [UUID](/v2/uuid): `UUID.generate()`
- [UF](/v2/uf): `UF.generate()` (igual ao `UF.getRandom()`)

## Referências

- [Receita Federal: CNPJ alfanumérico](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/cnpj-alfanumerico)
