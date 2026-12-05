---
outline: deep
sidebar: false
title: "isValid() e generate(): o que mudou na validation-br 2.10"
description: "CPF.isValid() valida sem try/catch, generate() substitui o fake() e o formato estrito impede que CPF com espaço ou barra chegue ao banco de dados."
date: 2026-11-30
cover: /blog/isvalid-generate-validation-br-cover.png
tags:
  - typescript
  - javascript
  - cpf
  - validation-br
aside: false
editLink: false
---

# isValid() e generate(): o que mudou na validation-br 2.10

![Capa do post sobre isValid() e generate() na validation-br](/blog/isvalid-generate-validation-br-cover.png)

Na versão 2.10 da `validation-br`, toda classe ganhou o método estático `isValid()`, o `fake()` passou a se chamar `generate()` e o formato do documento passou a ser conferido antes de qualquer limpeza. A última mudança pode quebrar código que funcionava, então vale ler até o fim antes de atualizar.

```bash
npm install validation-br@2.10.0
```

## fake() virou generate()

Desde a 2.0, toda classe tinha um `fake()` que criava um documento válido. O nome fazia sentido enquanto o método só servia para preencher teste e seed de banco. Com o tempo, algumas classes passaram a receber opções e começaram a montar dados de verdade.

O caso mais claro é o Pix. A classe `Pix` recebe a chave, o nome e a cidade de quem recebe e devolve um Pix Copia e Cola que qualquer banco aceita. Chamar isso de `Pix.fake()` dava a entender que o código não funcionava. A certidão é parecida: com o CNS do cartório, o livro, a folha e o termo, o método monta a matrícula daquele registro, com os dígitos verificadores certos.

Por isso o método passou a se chamar `generate()`:

```ts
import { CPF } from 'validation-br/cpf'
import { Pix } from 'validation-br/pix'
import { Certidao, CertidaoServico, CertidaoTipoLivro } from 'validation-br/certidao'

// Para teste, como antes
const cpf = CPF.generate()
cpf.mask() // ex.: '906.259.666-51'

// Um Pix que pode ser pago
const pix = Pix.generate({
  key: 'fulano@exemplo.com',
  name: 'Fulano de Tal',
  city: 'Natal',
  amount: 25,
})
pix.value // -> '00020126400014BR.GOV.BCB.PIX0118fulano@exemplo.com...'

// A matrícula de um registro de nascimento
const certidao = Certidao.generate({
  cns: '104539',
  servico: CertidaoServico.RegistroCivilPessoasNaturais,
  tipoLivro: CertidaoTipoLivro.Nascimento,
  ano: 2026,
  livro: 12,
  folha: 34,
  termo: 5678,
})
certidao.mask() // -> '104539 01 55 2026 1 00012 034 0005678 91'
```

O `fake()` continua funcionando e chama o `generate()` por dentro. Ele está marcado como depreciado e sai numa versão futura, então vale trocar quando mexer no código.

## isValid() sem try/catch

As classes validam no construtor e lançam exceção quando o valor é inválido. Isso é bom quando você quer o objeto, mas atrapalha quando a pergunta é só "isso é um CPF?". Até a 2.2, a resposta exigia capturar a exceção. A própria biblioteca fazia assim no `isCPF()`:

```ts
// validation-br 2.2
function validate(fn: () => void) {
  try {
    fn()
    return true
  } catch {
    return false
  }
}

export function isCPF(value: string) {
  return validate(() => new CPF(value))
}
```

Quem importava só a classe acabava escrevendo o mesmo `try/catch` no próprio projeto. Isso é exceção usada como controle de fluxo. Além de criar um objeto que vai direto para o lixo, o `catch` engole qualquer erro, inclusive um que não tenha nada a ver com o CPF.

Agora toda classe tem o método estático `isValid()`, que faz os mesmos passos do construtor e devolve um booleano:

```ts
import { CPF } from 'validation-br/cpf'

CPF.isValid('906.259.666-51') // -> true
CPF.isValid('906.259.666-52') // -> false
CPF.isValid('111.111.111-11') // -> false
```

O `isCPF()` e as outras funções `isXxx()` continuam existindo e agora chamam o `isValid()` da classe.

## Formato estrito

Até a 2.2, a limpeza do valor removia espaços, barras e outros separadores antes de conferir o formato. O `isCPF()` aceitava entradas como estas:

```ts
// validation-br 2.2
isCPF(' 906.259.666-51 ') // -> true
isCPF('906/259/666-51') // -> true
```

A classe funcionava como value object: quem usava `new CPF(valor).value` recebia o número limpo. Mas muita gente só chamava `isCPF()` para conferir e gravava o texto como tinha chegado do formulário. O banco ficava com `' 906.259.666-51 '`, com espaço, e uma busca por `'90625966651'` não encontrava o registro.

Na 2.2 nem o `.value` do CPF estava livre disso, porque a limpeza da classe só removia pontos e hífen:

```ts
// validation-br 2.2
new CPF(' 906.259.666-51 ').value // -> ' 90625966651 '
new CPF('906/259/666-51').value // -> '906/259/66651'
```

Na 2.10, o formato é conferido no valor exatamente como chegou, antes de qualquer limpeza. Espaço nas pontas ou separador fora do lugar tornam o valor inválido:

```ts
// validation-br 2.10
CPF.isValid(' 906.259.666-51 ') // -> false
CPF.isValid('906/259/666-51') // -> false
CPF.isValid('906.259.666-51') // -> true
CPF.isValid('90625966651') // -> true

new CPF('906/259/666-51') // lança InvalidFormatException
```

A máscara continua opcional: com ou sem pontos e hífen, o CPF é aceito, e o `.value` sai sempre com os 11 dígitos. A mesma regra vale para CNPJ, CNH, PIS, título de eleitor, Renavam e os outros documentos.

## Como fica no formulário

Se o valor vem de um campo de texto, faça o `trim()` antes de validar. Depois de validado, grave o `.value`, e não o texto digitado:

```ts
import { CPF } from 'validation-br/cpf'

function readCpf(input: string): string | null {
  const typed = input.trim()

  if (!CPF.isValid(typed)) {
    return null
  }

  const cpf = new CPF(typed)
  return cpf.value
}

readCpf(' 906.259.666-51 ') // -> '90625966651'
readCpf('906/259/666-51') // -> null
```

## O que trocar ao atualizar

- `CPF.fake()` por `CPF.generate()`, e o mesmo nas outras classes.
- `try { new CPF(valor) } catch {}` por `CPF.isValid(valor)` quando só precisar do booleano.
- Conferir se algum formulário manda o valor com espaços nas pontas e incluir o `trim()`.
- `CBISinter` por `CIB` e `PixCopyPaste` por `Pix`. Os nomes antigos continuam funcionando, mas estão depreciados.

A [página de migração](/v2/migration) tem a tabela com tudo o que mudou da 2.4 à 2.10.

## Links

- [Gerador de dados válidos com generate()](/v2/generate)
- [Guia de migração](/v2/migration)
- [Documentação do CPF](/v2/cpf)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
