---
outline: deep
title: Ofuscação de documentos para LGPD (.redact()) em JavaScript e TypeScript
description: Oculte parcialmente CPF, CNPJ, telefone, e-mail, chave Pix e outros 16 documentos brasileiros com .redact() da validation-br para privacidade, logs e conformidade com a LGPD.
---

# Ofuscação de documentos (LGPD / `.redact()`)

Oculte parcialmente documentos sensíveis para exibição segura e conformidade com a LGPD.

A `validation-br` é a única biblioteca de validação de documentos brasileiros com **ofuscação nativa** via método `.redact()` em todas as 21 classes de documento. Em vez de escrever expressões regulares frágeis em cada tela, relatório ou log da aplicação, você instancia o documento e chama `.redact()` para obter uma representação parcialmente mascarada — pronta para telas de confirmação, extratos, notificações, e-mails transacionais e trilhas de auditoria alinhadas à **LGPD (Lei Geral de Proteção de Dados)**.

## Como usar

O método `.redact()` está disponível em qualquer instância de Value Object da v2 (herdada de [Base](/v2/base)):

```ts
import { CPF } from 'validation-br/cpf'
import { CNPJ } from 'validation-br/cnpj'
import { Phone } from 'validation-br/phone'
import { Email } from 'validation-br/email'
import { PixKey } from 'validation-br/pix-key'

// CPF — padrão Bacen / CGU: oculta os 3 primeiros e os 2 DVs
new CPF('280.012.389-38').redact()
// -> '***.012.389-**'

// CNPJ — oculta os 5 primeiros da raiz e os 2 DVs, mantendo filial
new CNPJ('11.222.333/0001-81').redact()
// -> '**.***.333/0001-**'

// Telefone — mantém DDI, DDD, dígito 9 (se celular) e 2 últimos dígitos
new Phone('(84) 99966-2587').redact()
// -> '+55 84 9****-**87'

// E-mail — oculta o miolo da parte local e mantém o domínio
new Email('klawdyo@gmail.com').redact()
// -> 'kl***o@gmail.com'

// Chave Pix — delega automaticamente para CPF, CNPJ, Email, Phone ou UUID
new PixKey('280.012.389-38').redact()
// -> '***.012.389-**'
```

## O que `.redact()` retorna em cada um dos 21 documentos

Cada documento aplica uma estratégia de ofuscação pensada para preservar apenas o contexto mínimo necessário para conferência humana (como o miolo do CPF no padrão Bacen/CGU, o número da filial do CNPJ, o domínio do e-mail ou o ano de um processo/certidão), escondendo o restante com `*`.

| Documento | Exemplo de entrada | Saída de `.redact()` | Regra aplicada |
| --- | --- | --- | --- |
| [CPF](/v2/cpf) | `280.012.389-38` | `***.012.389-**` | Oculta os 3 primeiros dígitos e os 2 DVs (padrão Bacen/CGU). |
| [CNPJ](/v2/cnpj) | `11.222.333/0001-81` | `**.***.333/0001-**` | Oculta os 5 primeiros dígitos da raiz e os 2 DVs, mantendo os 3 últimos da raiz e a filial (vale para numérico e alfanumérico). |
| [CNH](/v2/cnh) | `624729276-37` | `******276-**` | Oculta os 6 primeiros dígitos e os 2 DVs, mantendo os 3 finais antes do traço. |
| [PIS / PASEP](/v2/pis-pasep) | `268.27649.96-0` | `***.***49.96-*` | Oculta os 6 primeiros dígitos e o DV, mantendo os 4 finais antes do traço. |
| [Título de Eleitor](/v2/tituloEleitor) | `5250.2888.1694` | `****.****.1694` | Oculta os 8 dígitos sequenciais, mantendo o bloco final (UF + DVs). |
| [NUP17](/v2/nup17) | `23037.001462/2021-65` | `23037.******/2021-**` | Oculta o número sequencial e os 2 DVs, mantendo o código do órgão e o ano. |
| [Processo Judicial](/v2/judicial-process) | `0002080-25.2012.5.15.0049` | `*******-**.2012.5.15.0049` | Oculta o sequencial e os 2 DVs, mantendo ano, segmento, tribunal e origem. |
| [Rastreio Postal](/v2/postal-track-code) | `JT718252423BR` | `JT******423BR` | Oculta os 6 primeiros dígitos, mantendo tipo do objeto, 3 últimos dígitos e país. |
| [RENAVAM](/v2/renavam) | `9505984597-6` | `******4597-*` | Oculta os 6 primeiros dígitos e o DV, mantendo os 4 dígitos antes do traço. |
| [Placa (CarPlate)](/v2/carplate) | `ABC-1D23` | `ABC-**23` | Oculta os 2 caracteres centrais, mantendo as 3 letras iniciais e os 2 últimos dígitos. |
| [Boleto](/v2/boleto) | `34198.53241 ... 16770000123456` | `34198.***** *****.****** *****.****** * **********3456` | Mantém os 5 primeiros dígitos (banco + moeda) e os 4 últimos do valor. |
| [CAEPF](/v2/caepf) | `411.422.600/001-01` | `***.422.600/***-**` | Oculta os 3 primeiros dígitos, o sequencial da atividade e os 2 DVs. |
| [CEP](/v2/cep) | `01310-100` | `01***-***` | Oculta a identificação de logradouro, mantendo os 2 primeiros dígitos da região postal. |
| [Certidão](/v2/certidao) | `104539 01 55 2013 1 00012 021 0000123 21` | `****** ** ** 2013 * ***** *** ******* **` | Oculta cartório, acervo, serviço, livro, folha, termo e DVs, mantendo apenas o ano. |
| [CBI / SINTER](/v2/cbi_sinter) | `A3N8Z4F-Y` | `A3***4F-*` | Oculta os 3 caracteres centrais da base e o DV, mantendo os 2 primeiros e os 2 últimos da base. |
| [Chave Pix](/v2/pix-key) | `user@example.com` | `us***r@example.com` | Delega automaticamente para `CPF`, `CNPJ`, `Email`, `Phone` ou `UUID` conforme o tipo detectado. |
| [Pix Copia e Cola](/v2/pix-copy-paste) | `000201010212...6304FF60` | `000201010212...***...6304FF60` | Oculta o miolo do payload EMV (chave, recebedor, cidade e valor), mantendo cabeçalho e CRC. |
| [Telefone](/v2/phone) | `(11) 91234-5678` | `+55 11 9****-**78` | Oculta 6 dígitos, mantendo DDI, DDD, dígito `9` (em celulares) e os 2 últimos dígitos. Em fixos: `+55 11 ****-**78`. |
| [E-mail](/v2/email) | `user@example.com` | `us***r@example.com` | Para parte local até 2 chars: `a***@dominio`; acima disso: 2 primeiros + `***` + último + `@dominio`. |
| [UUID](/v2/uuid) | `550e8400-e29b-41d4-a716-446655440000` | `550e8400-****-****-****-********0000` | Oculta os blocos centrais, mantendo o primeiro bloco (8 chars) e os 4 últimos caracteres. |
| [UF](/v2/uf) | `SP` | `**` | Oculta integralmente a sigla de 2 caracteres da UF. |

## Combinando com Standard Schema

Ao usar `output: 'object'` com o [Standard Schema v1](/v2/standard-schema/), seu handler já recebe o Value Object pronto para persistir `.value` no banco e registrar `.redact()` nos logs:

```ts
import { initTRPC } from '@trpc/server'
import { cpfSchema } from 'validation-br/standard-schema'

const t = initTRPC.create()

export const appRouter = t.router({
  consultarCliente: t.procedure
    .input(cpfSchema({ output: 'object' }))
    .query(({ input }) => {
      console.info('Consulta solicitada para CPF:', input.redact())
      // -> Consulta solicitada para CPF: ***.012.389-**
      return { cpfOfuscado: input.redact() }
    }),
})
```
