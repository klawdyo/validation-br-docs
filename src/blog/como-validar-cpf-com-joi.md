---
outline: deep
sidebar: false
title: "Como validar CPF com Joi e validation-br no Node.js"
description: "Instale o Joi, crie uma regra de CPF com isCPF da validation-br, com erro em português, e valide o corpo das suas requisições em Node.js."
date: 2026-08-19
cover: /blog/como-validar-cpf-com-joi-cover.png
tags:
  - joi
  - nodejs
  - javascript
  - cpf
aside: false
editLink: false
---

# Como validar CPF com Joi e validation-br no Node.js

![Capa do tutorial de validação de CPF com Joi](/blog/como-validar-cpf-com-joi-cover.png)

O [Joi](https://github.com/hapijs/joi) já resolve textos, números, datas e objetos. Para conferir o dígito verificador do CPF, ele precisa de uma regra customizada. Vou montar essa regra com a `validation-br`.

## 1. Criando o projeto

Se você já tem um projeto Node.js, pode ir para o passo 2.

```bash
mkdir validacao-joi
cd validacao-joi
npm init -y
npm pkg set type=module
```

A última linha libera o uso de `import` nos arquivos `.js`.

## 2. Instalando o Joi e a validation-br

```bash
npm install joi validation-br
```

Testei os exemplos com o Joi 18.

## 3. Primeiro schema

Crie o arquivo `index.js`:

```js
import Joi from 'joi'

const userSchema = Joi.object({
  nome: Joi.string().required(),
  cpf: Joi.string().required(),
})

const { error } = userSchema.validate({ nome: 'Ana', cpf: '123' })

console.log(error) // -> undefined
```

Repare que `'123'` passou. Para esse schema, o CPF é um texto qualquer.

## 4. Criando a regra de CPF

O método `.custom()` recebe uma função. O primeiro parâmetro é o valor do campo e o segundo tem os métodos auxiliares do Joi. Dentro dela, chamo o `isCPF`:

```js
import Joi from 'joi'
import { isCPF } from 'validation-br'

const validateCpf = (value, helpers) => {
  if (!isCPF(value)) {
    return helpers.message({ custom: 'CPF inválido' })
  }
  return value
}

const userSchema = Joi.object({
  nome: Joi.string().required(),
  cpf: Joi.string().custom(validateCpf).required(),
})
```

O `isCPF` aceita o CPF com ou sem pontuação. Ele confere o tamanho e os dígitos verificadores, e também recusa sequências repetidas como `11111111111`.

## 5. Testando

```js
const valido = userSchema.validate({ nome: 'Ana', cpf: '906.259.666-51' })
console.log(valido.error) // -> undefined

const invalido = userSchema.validate({ nome: 'Ana', cpf: '906.259.666-52' })
console.log(invalido.error.message) // -> 'CPF inválido'
```

Para rodar:

```bash
node index.js
```

## 6. Recebendo o CPF sem máscara

No exemplo acima, o CPF sai do jeito que entrou. Se você prefere receber sempre sem máscara, tire a pontuação dentro da própria regra. O retorno da função passada ao `.custom()` vira o valor do campo.

```js
import Joi from 'joi'
import { isCPF } from 'validation-br'

const cpfRule = Joi.string().custom((value, helpers) =>
  isCPF(value)
    ? value.replace(/\D/g, '')
    : helpers.message({ custom: 'CPF inválido' }),
)

const userSchema = Joi.object({ cpf: cpfRule.required() })

userSchema.validate({ cpf: '906.259.666-51' }).value
// -> { cpf: '90625966651' }
```

## 7. Usando em uma API com Express

Agora vou colocar o schema em um middleware:

```bash
npm install express
```

```js
import express from 'express'
import Joi from 'joi'
import { isCPF } from 'validation-br'

const app = express()
app.use(express.json())

const userSchema = Joi.object({
  nome: Joi.string().required(),
  cpf: Joi.string()
    .custom((value, helpers) =>
      isCPF(value) ? value : helpers.message({ custom: 'CPF inválido' }),
    )
    .required(),
})

const validateBody = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body ?? {}, { abortEarly: false })

  if (error) {
    return res.status(400).json({
      erros: error.details.map((detail) => detail.message),
    })
  }

  req.body = value
  next()
}

app.post('/usuarios', validateBody(userSchema), (req, res) => {
  res.status(201).json(req.body)
})

app.listen(3000)
```

Com `abortEarly: false`, a resposta traz todos os erros de uma vez. As mensagens das regras do próprio Joi continuam em inglês, e a do CPF sai no texto que definimos.

## E o CNPJ?

É só trocar `isCPF` por `isCNPJ`, que valida o CNPJ numérico e o alfanumérico:

```js
import Joi from 'joi'
import { isCNPJ } from 'validation-br'

const cnpjRule = Joi.string().custom((value, helpers) =>
  isCNPJ(value) ? value : helpers.message({ custom: 'CNPJ inválido' }),
)
```

## Outras integrações

A `validation-br` tem vários outros exemplos de integração com bibliotecas de validação e de formulários. Veja todos na [página de integrações](/v2/integrations).

## Links

- [Guia de integração com Joi](/v2/integrations/joi)
- [Documentação do validador de CPF](/v2/cpf)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
