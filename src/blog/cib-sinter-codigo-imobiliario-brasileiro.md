---
outline: deep
sidebar: false
title: "CIB, o CPF dos imóveis: o que é e como validar em TypeScript"
description: "O CIB passa a ser obrigatório para todos os municípios em janeiro de 2027. Veja o que é o cadastro, o formato do código e como validar e gerar CIB em TypeScript."
date: 2026-12-01
cover: /blog/cib-sinter-codigo-imobiliario-brasileiro-cover.png
tags:
  - cib
  - imoveis
  - reforma-tributaria
  - typescript
aside: false
editLink: false
---

# CIB, o CPF dos imóveis: o que é e como validar em TypeScript

![Capa do post sobre o CIB, o Cadastro Imobiliário Brasileiro](/blog/cib-sinter-codigo-imobiliario-brasileiro-cover.png)

O CIB, Cadastro Imobiliário Brasileiro, é o número nacional de cada imóvel do país, urbano ou rural. Ele vem sendo chamado de "CPF dos imóveis" e passa a ser exigido de todos os municípios em janeiro de 2027. Escrevi sobre o CIB em outubro, quando o validador ainda se chamava `CBISinter`. De lá para cá, a classe mudou de nome, o cálculo do dígito foi corrigido e o prazo ficou mais perto, então reescrevi o post.

## O que é o CIB

O CIB é gerido pela Receita Federal e faz parte do SINTER, o Sistema Nacional de Gestão de Informações Territoriais. Cada imóvel recebe um código único, válido em todo o país. Cartórios, prefeituras e órgãos públicos passam a se referir ao mesmo imóvel pelo mesmo número.

O cadastro foi criado pela Instrução Normativa RFB nº 2.030, de 2021, e substituiu o NIRF, o número dos imóveis rurais no CAFIR. O NIRF tinha 7 números e um dígito verificador, menos de 10 milhões de combinações. Em 2021, mais de 9,5 milhões já tinham sido emitidos. Desde setembro de 2024, os códigos novos usam letras e números.

Os NIRFs antigos não mudaram. Um imóvel rural cadastrado há anos continua com o mesmo número, que agora vale como CIB.

O CIB não substitui a matrícula do imóvel. Escritura, registro e certidão continuam com o cartório, que passa a informar o CIB nos documentos.

## A reforma tributária e o cronograma

A Lei Complementar nº 214/2025, que regulamenta a reforma tributária do consumo, obriga os cartórios a enviar ao SINTER os dados de toda operação com imóveis logo depois da escritura ou do registro. Ela também criou o valor de referência dos imóveis, que a Receita usa para conferir o valor declarado nas operações. Para cruzar esses dados entre cartório, prefeitura e Receita, o imóvel é identificado pelo CIB.

A Instrução Normativa RFB nº 2.275, de 15 de agosto de 2025, definiu como os cartórios se integram ao SINTER e o prazo de cada um:

| Desde | Quem precisa informar o CIB |
| --- | --- |
| Janeiro de 2026 | Órgãos federais, cartórios, prefeituras das capitais e do Distrito Federal |
| Janeiro de 2027 | Órgãos estaduais e os demais municípios |

Quem gera o código é o SINTER, a partir dos dados que a prefeitura envia do cadastro dela. O proprietário não precisa pedir nada.

No Paraná, por exemplo, o código passou a valer em Curitiba em 2026 e chega aos outros 398 municípios do estado em janeiro. Quem tem sistema de cadastro imobiliário, de locação, de cartório ou de contabilidade vai começar a receber esse campo nos próximos meses.

## O formato

São 8 caracteres: 7 de base e 1 dígito verificador. A máscara é `0000000-0`, como em `41DNR43-3`.

As letras seguem a Base 32 de Crockford, um alfabeto feito para códigos que pessoas leem e digitam:

- maiúsculas e minúsculas valem o mesmo;
- as letras `I`, `L`, `O` e `U` não fazem parte do alfabeto, e nenhum código é emitido com elas;
- um código antigo, só com números, continua válido.

## Validando

```bash
npm install validation-br
```

```ts
import { isCIB } from 'validation-br'

isCIB('41DNR43-3') // -> true
isCIB('41dnr433') // -> true
isCIB(' 41DNR43-3') // -> false, espaço na ponta
isCIB('9999999-4') // -> true, código só com números
```

A classe guarda o código normalizado, sem hífen e em maiúsculas:

```ts
import { CIB } from 'validation-br/cib'

const cib = new CIB('41dnr43-3')

cib.value // -> '41DNR433'
cib.mask() // -> '41DNR43-3'
cib.redact() // -> '41***43-*'
```

Para saber se o código é válido sem criar a instância, use `CIB.isValid()`. Ele não lança exceção.

Até a versão 2.2, a classe se chamava `CBISinter`, e a função, `isCBISinter()`. Esses nomes ainda funcionam, mas estão depreciados.

## Cadastros antigos digitados à mão

O manual da Receita diz que, na leitura, `I` e `L` valem `1` e `O` vale `0`. Isso serve para converter cadastros antigos em que alguém digitou a letra no lugar do número. A validação não faz essa troca: um código com essas letras é inválido.

Para converter, use a classe `Crockford` antes de validar:

```ts
import { Crockford } from 'validation-br'
import { CIB } from 'validation-br/cib'

const typed = '41dnr4i-j' // "i" no lugar de "1"
CIB.isValid(typed) // -> false

const fixed = Crockford.normalize(typed) // -> '41DNR41J'
CIB.isValid(fixed) // -> true
```

Faça essa conversão só na importação de dados antigos. No formulário, é melhor avisar a pessoa de que o código está errado do que corrigir sem ela saber.

## Como o dígito verificador é calculado

Como o CIB aceita os códigos antigos do NIRF, o dígito é calculado de dois jeitos.

**Base só com números.** É o módulo 11 do NIRF. Cada número é multiplicado pelos pesos `8, 7, 6, 5, 4, 3, 2` e os produtos são somados. O dígito é 11 menos o resto da divisão da soma por 11. Se o resto for 0 ou 1, o dígito é 0. Em `9999999`, a soma é 315, o resto é 7 e o dígito é 4.

**Base com letras.** Cada caractere vira um número de 0 a 31 pela tabela de Crockford. Esses números são multiplicados pelos pesos `4, 3, 9, 5, 7, 1, 8` e somados. O dígito é o resto da divisão por 31, convertido de volta para o alfabeto. Na base `41DNR43`, as letras `D`, `N` e `R` valem 13, 21 e 24:

| Caractere | 4 | 1 | D | N | R | 4 | 3 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Valor | 4 | 1 | 13 | 21 | 24 | 4 | 3 |
| Peso | 4 | 3 | 9 | 5 | 7 | 1 | 8 |
| Produto | 16 | 3 | 117 | 105 | 168 | 4 | 24 |

A soma é 437, e o resto de 437 por 31 é 3. O código completo é `41DNR43-3`. Como o maior resto possível é 30, que corresponde ao `Y`, o dígito verificador nunca é `Z`.

```ts
CIB.checksum('41DNR43') // -> '3'
CIB.checksum('9999999') // -> '4'
```

A primeira versão do validador usava o módulo 31 também nos códigos só com números, e por isso recusava NIRFs válidos. A correção entrou junto com a troca do nome para `CIB`.

## No banco de dados e no formulário

Grave os 8 caracteres do `.value` em um campo de texto. No formulário, não use teclado numérico e não remova as letras ao limpar a entrada.

## Gerando códigos para teste

```ts
import { CIB } from 'validation-br/cib'

const numeric = CIB.generate()
numeric.mask() // ex.: '5965529-1'

const alphanumeric = CIB.generate({ alphanumeric: true })
alphanumeric.mask() // ex.: 'GPA5J4S-H'
```

A validação é local e não consulta o SINTER. Ela diz se o código está bem formado, mas não se ele foi emitido para algum imóvel.

## Referências

- [Sobre o Cadastro Imobiliário Brasileiro, Receita Federal](https://www.gov.br/receitafederal/pt-br/acesso-a-informacao/acoes-e-programas/programas-e-atividades/sinter/cib)
- [Portal do SINTER, Receita Federal](https://www.gov.br/receitafederal/pt-br/portais/sinter)
- [Lei Complementar nº 214/2025](https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm)
- [Reforma tributária 47: CIB e a Instrução Normativa RFB 2.275/25, Migalhas](https://www.migalhas.com.br/depeso/441583/reforma-tributaria-47-cib-e-a-instrucao-normativa-rfb-2-275-25)
- [Receita Federal regulamenta adoção do Cadastro Imobiliário Brasileiro, CBIC](https://cbic.org.br/receita-federal-regulamenta-adocao-do-cadastro-imobiliario-brasileiro/)
- ["CPF dos imóveis": órgãos federais e cartórios iniciam obrigatoriedade do CIB, Jornal Contábil](https://jornalcontabil.com.br/noticia/cpf-dos-imoveis-orgaos-federais-e-cartorios-iniciam-obrigatoriedade-do-cib/amp/)
- [CIB passa a ser obrigatório em todo o Paraná em janeiro de 2027, Catve](https://catve.com/noticia/6/489240/cpf-do-imovel-cib-passa-a-ser-obrigatorio-em-todo-o-parana-em-janeiro-de-2027)
- [NIRF é substituído pelo Cadastro Imobiliário Brasileiro, Fenacon](https://fenacon.org.br/noticias/nirf-e-substituido-pelo-cadastro-imobiliario-brasileiro-cib/)
- [Darf numerado para ITR de imóveis com CIB alfanumérico, LegisWeb](https://www.legisweb.com.br/noticia/?id=29610)
- [Manual da DOI, Receita Federal, seção 4](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/manuais/doi/doi-importacao.pdf)
- [Base 32 de Douglas Crockford](https://www.crockford.com/base32.html)

## Links

- [Documentação e gerador de CIB](/v2/cib)
- [Pacote no npm](https://npmjs.com/package/validation-br)
- [Repositório no GitHub](https://github.com/klawdyo/validation-br)

---

[← Voltar para o blog](/blog)
