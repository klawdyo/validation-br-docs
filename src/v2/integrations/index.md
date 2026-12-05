---
outline: deep
title: Integrações com bibliotecas de validação — validation-br
description: Veja como integrar a validation-br com Zod, Valibot, ArkType, TypeBox, AJV, Superstruct, Effect Schema, VineJS, TanStack Form, Vest, VeeValidate, Joi, Yup, Class-Validator, Indicative e Vuelidate.
---

# Integrações

Pluge os validadores de documentos brasileiros da `validation-br` na biblioteca de validação ou formulário que você já usa no projeto.

A `validation-br` foi pensada para funcionar em harmonia com qualquer ferramenta do ecossistema JavaScript e TypeScript. Você pode integrá-la de três formas:

1. **Standard Schema v1 (sem *adapters*):** bibliotecas e frameworks compatíveis com [Standard Schema v1](/v2/standard-schema) — como **TanStack Form**, **React Hook Form**, **VeeValidate**, **tRPC** e **Hono** — consomem diretamente `cpfSchema()`, `cnpjSchema()` e os demais 19 schemas de `validation-br/standard-schema`.
2. **Funções booleanas (`isCPF`, `isCNPJ` e as demais):** qualquer biblioteca que aceite uma função customizada (`refine`, `check`, `addFormat`, `test`, `custom`) pode usar `isCPF`, `isCNPJ`, `isBoleto`, etc. diretamente.
3. **Transformação para Value Object:** em validadores com suporte a transformação/coerção (Zod, Valibot, ArkType, TypeBox, Superstruct, Effect Schema, VineJS), você pode validar com `isCPF` e converter a saída diretamente para uma instância de [Value Object](/v2/value-object) (`new CPF(value)`), ganhando `.value`, `.mask()` e [`.redact()`](/v2/redact) já tipados.

## Todas as 16 integrações documentadas

| Biblioteca | Onde é usada | Guia |
| --- | --- | --- |
| **Zod** | Validação de schemas com inferência estática (`z.infer`) e transformação para Value Object (`CPF`). | [Ver exemplo →](/v2/integrations/zod) |
| **Valibot** | Alternativa modular e ultraleve ao Zod, focada em bundle size reduzido e inferência de tipos. | [Ver exemplo →](/v2/integrations/valibot) |
| **ArkType** | Validador de runtime com sintaxe inspirada na tipagem nativa do TypeScript e foco em performance. | [Ver exemplo →](/v2/integrations/arktype) |
| **TypeBox** | Geração de JSON Schemas compatíveis com OpenAPI e inferência de tipos (Fastify, ElysiaJS etc.). | [Ver exemplo →](/v2/integrations/typebox) |
| **AJV** | Validador de JSON Schema de alta performance muito utilizado em APIs Node.js corporativas. | [Ver exemplo →](/v2/integrations/ajv) |
| **Superstruct** | Validação declarativa de dados em runtime com coerção para Value Object (`CPF`). | [Ver exemplo →](/v2/integrations/superstruct) |
| **Effect Schema** | Validação e parseamento bidirecional (`decode`/`encode`) no ecossistema funcional Effect. | [Ver exemplo →](/v2/integrations/effect-schema) |
| **VineJS** | Biblioteca oficial de validação do AdonisJS v6 (sucessora do Indicative), com foco em performance e TypeScript. | [Ver exemplo →](/v2/integrations/vinejs) |
| **TanStack Form** | Gerenciador de formulários headless para React, Vue, Solid e Angular (também compatível com Standard Schema v1). | [Ver exemplo →](/v2/integrations/tanstack-form) |
| **Vest** | Validação declarativa inspirada em testes unitários, muito usada em formulários React e agnóstica de framework. | [Ver exemplo →](/v2/integrations/vest) |
| **VeeValidate** | Validação de formulários no Vue.js com regras customizadas ou schemas (incluindo Standard Schema v1). | [Ver exemplo →](/v2/integrations/vee-validate) |
| **Joi** | Validação de esquemas em aplicações Node.js, Express, Hapi e mais. | [Ver exemplo →](/v2/integrations/joi) |
| **Yup** | Validação de esquemas em aplicações React (Formik, React Hook Form etc.). | [Ver exemplo →](/v2/integrations/yup) |
| **Class-Validator** | NestJS, TypeORM e outros frameworks baseados em decorators TypeScript. | [Ver exemplo →](/v2/integrations/class-validator) |
| **Indicative** | Biblioteca padrão de validação em versões legadas do AdonisJS. | [Ver exemplo →](/v2/integrations/indicative) |
| **Vuelidate** | Validação de estado em aplicações Vue.js. | [Ver exemplo →](/v2/integrations/vuelidate) |
