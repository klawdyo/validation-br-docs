# Especificações do Blog — `validation-br`

Este documento define o padrão obrigatório para toda nova postagem publicada no blog em `/blog/` (`src/blog/`).

## 1. Arquivos e nomenclatura

- **Artigo Markdown:** `src/blog/<slug-em-kebab-case>.md`
  - Exemplo: `src/blog/validation-br-2-2-standard-schema-redact.md`
  - Usar slug curto, descritivo, em minúsculas, sem acentos e com boas palavras-chave de busca.
- **Imagem de capa:** `src/public/blog/<slug>-cover.png`
  - Referenciada no frontmatter como `cover: /blog/<slug>-cover.png` (também usada automaticamente em `og:image` e `twitter:image`).

## 2. Padrão da imagem de capa

- **Dimensões:** `1000 × 420 px` (proporção `2.38:1`, compatível com Dev.to, Open Graph e o card do `BlogList.vue`).
- **Área segura de texto:** manter pelo menos `80 px` de margem interna nas laterais esquerda/direita e `48 px` no topo/base para que nenhum texto seja cortado em previews de redes sociais.
- **Identidade visual:** fundo escuro (`#071318` / `#0D2118`), destaques em verde-esmeralda (`#34D399` / `#00753A`) e ouro-fino (`#E0B354`), sem gradientes genéricos roxo/rosa.

## 3. Frontmatter obrigatório

```yaml
---
title: Título claro e direto do artigo (50–70 caracteres)
description: Resumo objetivo para SEO e card do blog (120–160 caracteres).
date: 2026-11-28
cover: /blog/<slug>-cover.png
tags:
  - typescript
  - javascript
  - opensource
  - brasil
aside: false
editLink: false
---
```

- `title`: deve conter as palavras-chave principais sem exagero promocional.
- `description`: aparece na listagem do `/blog/`, na Home e nas meta tags `description` / `og:description`.
- `date`: formato ISO `YYYY-MM-DD` (usado pelo `src/blog/posts.data.ts` para ordenar da mais recente para a mais antiga).
- `tags`: entre 3 e 5 tags curtas, todas em minúsculas e sem `#`.

## 4. Estrutura e regras técnicas do conteúdo

1. **Abertura:** `<h1>` igual ou equivalente ao `title`, seguido da imagem de capa (`![Descrição acessível](/blog/<slug>-cover.png)`) e um parágrafo introdutório que vá direto ao ponto (o problema real e o que a novidade resolve).
2. **Exemplos de código reais:**
   - Sempre em TypeScript/JavaScript executável, coerente com a versão atual da `validation-br`.
   - **Regra do Standard Schema:** nunca expor `['~standard'].validate(...)` diretamente em exemplos; sempre mostrar o uso real com ferramentas compatíveis (TanStack Form, tRPC, Hono, VeeValidate, etc.).
3. **SEO natural:** incluir termos reais que desenvolvedores buscam (ex.: validação de CPF/CNPJ em TypeScript, CNPJ alfanumérico 2026, LGPD, Standard Schema v1, zero dependências) sem repetição artificial.
4. **Fechamento:** link direto para a documentação relacionada (`/v2/...`), npm e repositório GitHub.

## 5. Revisão obrigatória com `/humanizer`

- **Antes de finalizar ou commitar qualquer postagem**, executar sempre a skill `/humanizer` sobre o texto completo do artigo para remover marcas de escrita artificial (contrastes "não é X, é Y", fechamentos dramáticos de uma linha, trios forçados, excesso de travessões, palavras genéricas de marketing e termos inflados), preservando a precisão técnica e o estilo direto do autor em `pt-BR`.
