---
outline: deep
title: Value Objects imutáveis em TypeScript — arquitetura da validation-br
description: Entenda como a validation-br modela CPF, CNPJ, Boleto, Chave Pix e outros documentos brasileiros como Value Objects imutáveis em TypeScript com validação no construtor, .value, .mask() e .redact().
---

# Value Objects imutáveis

Valide uma vez na borda da aplicação e carregue a garantia de validade pelo domínio inteiro.

A `validation-br` é a única biblioteca de documentos brasileiros modelada nativamente como **Value Objects imutáveis** (conceito de *Domain-Driven Design* / DDD). Em vez de espalhar chamadas repetidas de `isCPF(str)` e `removeMask(str)` por serviços, repositórios e controladores, cada documento é uma classe tipada em TypeScript que **normaliza e valida o valor no construtor** — se a instância existe, o documento é garantidamente válido.

## Por que usar Value Objects em vez de `string` solta?

Quando uma função recebe `cpf: string`, ela nunca sabe se o valor já foi validado, se veio com pontos e traço ou se está vazio. Quando ela recebe `cpf: CPF`:

- **Validação garantida na construção:** tentar criar `new CPF('000.000.000-00')` lança uma exceção tipada (`ValidationBRError`), impedindo que dados inválidos entrem no seu domínio.
- **Normalização única e imutável:** `.value` (e `.toString()`) sempre devolvem o formato normalizado, sem precisar limpar a string de novo antes de salvar no banco.
- **Formatação e privacidade embutidas:** `.mask()` formata para exibição e [`.redact()`](/v2/redact) ofusca para LGPD e logs, sem helpers externos.
- **Propriedades ricas de domínio:** documentos compostos já expõem suas partes tipadas — como `boleto.amount`, `boleto.expiresAt`, `boleto.bank`, `pixKey.type`, `judicialProcess.year`, `phone.ddd` e `phone.isMobile`.

## Anatomia de um Value Object da `validation-br`

Todas as 21 classes de documento herdam de [Base](/v2/base) e seguem o mesmo contrato:

```ts
import { CPF } from 'validation-br/cpf'
import { Boleto } from 'validation-br/boleto'

// 1. Construtor: normaliza e valida (lança ValidationBRError se inválido)
const cpf = new CPF('280.012.389-38')

// 2. Valor normalizado e imutável
cpf.value      // -> '28001238938'
cpf.toString() // -> '28001238938'

// 3. Formatação para UI
cpf.mask()     // -> '280.012.389-38'

// 4. Ofuscação segura para LGPD e logs
cpf.redact()   // -> '***.012.389-**'

// 5. Helpers estáticos da classe
CPF.checksum('280012389') // -> '38'
CPF.generate()                // -> instância válida de CPF

// 6. Documentos compostos expõem propriedades de domínio
const boleto = new Boleto('34198.53241 94297.019419 40804.574073 7 16770000123456')
boleto.bank      // -> '341'
boleto.amount    // -> 1234.56
boleto.expiresAt // -> Date
```

## Usando Value Objects com APIs, formulários e schemas

Você pode receber Value Objects diretamente nos handlers da sua API usando [Standard Schema v1](/v2/standard-schema) com `output: 'object'` ou com transformações no [Zod](/v2/integrations/zod), [Valibot](/v2/integrations/valibot), [Effect Schema](/v2/integrations/effect-schema) e outras integrações:

```ts
import { cpfSchema } from 'validation-br/standard-schema'

// Entrega a instância de CPF já validada e tipada (StandardSchemaV1<string, CPF>)
const schema = cpfSchema({ output: 'object' })
```

E se em algum ponto você precisar apenas de um booleano simples (`true`/`false`) sem exceções, as funções `isCPF`, `isCNPJ`, `isBoleto` e as demais continuam disponíveis no entrypoint principal `validation-br`.

## Quer criar seu próprio Value Object?

Veja a documentação da classe abstrata [Base](/v2/base) para estender a `validation-br` com documentos próprios do seu domínio e ainda ganhar suporte automático ao [Standard Schema v1](/v2/standard-schema) via `createSchema()`.
