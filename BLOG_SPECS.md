# Especificações do Blog — `validation-br`

Este documento define o padrão obrigatório para toda nova postagem publicada no blog em `/blog` (`src/blog/`).

## 1. Arquivos e nomenclatura

- **Artigo Markdown:** `src/blog/<slug-em-kebab-case>.md`
  - Exemplo: `src/blog/standard-schema-documentos-brasileiros.md`
  - Usar slug curto, descritivo, em minúsculas, sem acentos e com boas palavras-chave de busca.
- **Imagem de capa:** `src/public/blog/<slug>-cover.png`
  - Referenciada no frontmatter como `cover: /blog/<slug>-cover.png` (usada automaticamente em `og:image` e `twitter:image`).

## 2. Padrão visual da imagem de capa

- **Dimensões:** `1000 × 420 px` (proporção `2.38:1`, compatível com Dev.to, Open Graph e `BlogList.vue`).
- **Área segura de texto:** manter pelo menos `80 px` de margem interna nas laterais esquerda/direita e `48 px` no topo/base para que nenhum texto seja cortado em cards ou previews de redes sociais.
- **Paleta oficial (tríade do site):**
  - Fundo escuro principal: Azul-Marinho profundo `#0D1B38` ou `#0B1120` (evitar preto puro ou gradientes roxo/rosa).
  - Destaques técnicos / diagramas: Azul-Royal `#1D4ED8` (claro) / `#60A5FA` (escuro).
  - Marca / confirmação / versão: Verde-Esmeralda `#007A3D` (claro) / `#34D399` (escuro).
  - Selos e detalhes pontuais: Ouro-Fino `#9E6E1A` (claro) / `#E0B354` (escuro).
  - Superfícies claras (quando houver diagramas): `#F4F7FB`, `#EFF6FF`, bordas `#E2E8F0` e texto `#111827`.
- **Variação entre posts:** a paleta acima é a do site e das interfaces. Nas capas, cada post pode ter cor, estilo de fundo e posição do texto próprios (à esquerda, à direita ou em cartão), para não ficarem todas iguais. O que se mantém é a estrutura (chamada curta, título em duas linhas com a segunda em destaque, subtítulo e chips de código), a tipografia e a área segura.
- **Tipografia na capa:** `Public Sans` (títulos em peso 700–800) e `JetBrains Mono` (trechos de código, badges e versões).
- **Todo post tem capa.** Não publicar post sem a imagem no topo.

### Gerando a capa nesta máquina (ComfyUI em `F:/AI`)

Quando o trabalho estiver na máquina do autor, a arte de fundo das capas deve ser gerada no ComfyUI local, e não desenhada à mão nem buscada em banco de imagens.

- **Iniciar o ComfyUI:** `python F:/AI/comfy.py --offline` (em segundo plano). A API responde em `http://127.0.0.1:8188`.
- **Scripts:** ficam em `.temp/capas/` (pasta não versionada):
  - `gerar_fundos.py`: em `PROMPTS`, cada slug tem 2 conceitos; o script gera 2 sementes de cada (4 fundos) em `fundos/<slug>/` e pula o que já existe. Modelo `Juggernaut-XL_v9_RunDiffusionPhoto_v2.safetensors`, 1536 × 640, 28 passos, CFG 5,5, `dpmpp_2m_sde` + `karras`. O assunto fica à direita, com espaço vazio à esquerda, e o prompt negativo proíbe texto, pessoas e roxo.
  - `montar.py`: em `TEXTS` vão a chamada, o título em duas linhas (a linha com `*` ganha a cor de destaque), o subtítulo e os chips; em `THEMES`, o layout (`left`, `right` ou `panel`) e as cores; em `ESCOLHAS`, o fundo escolhido. `python montar.py --contatos` gera folhas de contato em `contatos/` para comparar os 4 fundos; `python montar.py` grava as capas finais em `src/public/blog/`.
- **Fluxo:** acrescentar o slug em `PROMPTS`, `TEXTS` e `THEMES` → gerar os fundos → olhar a folha de contato → registrar a escolha em `ESCOLHAS` → montar → conferir a imagem final e o `git status` (só as capas esperadas devem mudar).
- Se `.temp/capas/` não existir, recriar os scripts com os parâmetros acima. As fontes (`PublicSans.ttf` e `JetBrainsMono.ttf`, variáveis) ficam em `.temp/capas/fontes/`.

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

- `title`: direto ao ponto, contendo as palavras-chave principais sem frase de efeito.
- `description`: aparece na listagem de `/blog`, na Home e nas meta tags `description` / `og:description`.
- `date`: formato ISO `YYYY-MM-DD` (ordenação automática por `src/blog/posts.data.ts`).
- `tags`: entre 3 e 5 tags curtas, todas em minúsculas e sem `#`.

## 4. Tamanho e estilo do texto

- **Extensão recomendada:** `600 a 1.400 palavras` (3 a 6 minutos de leitura) — longo o suficiente para resolver o assunto com código real, curto o suficiente para leitura rápida.
- **Parágrafos e ritmo:** parágrafos curtos de `2 a 4 linhas`, com subtítulos `##` objetivos (ex.: `Como funciona`, `Exemplo prático`, `Quando usar`) — evitar subtítulos com frases de efeito ou *eyebrows*.
- **Tom de voz:** técnico, claro e direto, em `pt-BR`, de desenvolvedor para desenvolvedor. Sem adjetivos inflados ("revolucionário", "incrível", "game changer"), sem jargão de marketing e sem emojis no corpo do texto.
- **Links internos canônicos:** sempre sem barra no final (`/blog`, `/v2/standard-schema`, `/v2/integrations`, `/v2/cpf`, etc.) para manter paridade total com o `sitemap.xml` e evitar redirecionamentos 308.

## 5. Estrutura e regras técnicas do conteúdo

1. **Abertura:** `<h1>` igual ou equivalente ao `title`, seguido da imagem de capa (`![Descrição acessível](/blog/<slug>-cover.png)`) e 1 parágrafo introdutório que diga logo de início qual problema o artigo resolve.
2. **Exemplos de código reais:**
   - Sempre em TypeScript/JavaScript executável, coerente com a versão da `validation-br` disponível na data do post.
   - **Sem métodos encadeados:** guardar o resultado numa variável e chamar o método depois (`const cpf = CPF.generate()` e, na linha seguinte, `cpf.mask()`), em vez de `CPF.generate().mask()`.
   - **`generate()`, nunca `fake()`:** o `fake()` está depreciado desde a 2.10.
   - **Regra do Standard Schema:** nunca expor `['~standard'].validate(...)` diretamente em exemplos; sempre mostrar o uso real com ferramentas compatíveis (TanStack Form, tRPC, Hono, VeeValidate, etc.).
3. **SEO natural:** incluir termos que desenvolvedores realmente buscam (ex.: validação de CPF/CNPJ em TypeScript, CNPJ alfanumérico 2026, LGPD, Standard Schema v1, zero dependências) sem repetição artificial.
4. **Fechamento:** links diretos para a documentação relacionada (`/v2/...`), npm e repositório GitHub.

## 6. Revisão obrigatória com `/humanizer`

- **Antes de finalizar ou commitar qualquer postagem**, executar sempre a skill `/humanizer` sobre o texto completo do artigo para remover marcas de escrita artificial (contrastes "não é X, é Y", fechamentos dramáticos de uma linha, trios forçados, excesso de travessões, rótulos em negrito repetitivos e termos inflados), preservando a precisão técnica e o estilo direto do autor em `pt-BR`.

## 7. Datas de publicação

- As datas das postagens estão em [`CRONOGRAMA_BLOG.md`](CRONOGRAMA_BLOG.md).
- Não há publicação agendada: nenhum post recebe `date` no futuro. Novos temas são definidos pelo autor.
- As datas não seguem um intervalo fixo.
- Um post não deve citar recurso que ainda não tinha sido publicado no npm na data dele, e o código dele precisa funcionar na versão disponível naquela data.
