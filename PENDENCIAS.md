# Pendências

## Projeto CIB: lib, documentação, blog e divulgação

Registrado em 01/12/2026. Revisar em 02/12/2026 à noite.

Objetivo: corrigir o nome do validador de "CBI" para **CIB** em todo lugar, lançar a nova versão da lib e aproveitar o assunto, que está em alta com a obrigatoriedade do CIB, para publicar um post e divulgar.

### Contexto

- A sigla correta é **CIB**. "CBI" foi uma inversão de letras que nasceu no nome da classe da lib (`CBISinter`) e passou para a documentação.
- CIB significa **Cadastro Imobiliário Brasileiro**, não "Código Imobiliário Brasileiro". O identificador de cada imóvel é o **código CIB** (IN RFB nº 2.030/2021, art. 4º).
- SINTER é o Sistema Nacional de Gestão de Informações Territoriais. Foi criado pelo Decreto nº 8.764/2016, que foi revogado pelo **Decreto nº 11.208/2022**. Base legal atual:
  - IN RFB nº 2.030/2021, que institui o CIB
  - Decreto nº 11.208/2022, que trata do SINTER e do CIB
  - LC nº 214/2025, art. 59, § 1º, III, e art. 265, que tornam a inscrição obrigatória para imóveis urbanos e rurais
  - IN RFB nº 2.275/2025, que trata da adoção do CIB pelos cartórios
- Prazos (LC 214/2025, art. 266): imóveis urbanos das capitais e do DF em 2026, demais municípios a partir de 1º/01/2027. Todos os imóveis rurais já devem ter código CIB.
- A norma define o formato como 7 caracteres alfanuméricos mais 1 dígito verificador (`AAAAAAA-D`) e **não cita Base 32 de Crockford**. O algoritmo do dígito está no manual da DOI, da Receita Federal: https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/manuais/doi/doi-importacao.pdf

Atenção: essas informações vieram de buscas, porque os sites do governo estavam bloqueados na sessão. A redação literal das normas ainda precisa ser conferida.

### Referências salvas

- Notícia da CATVE (01/12/2026), "CPF do imóvel: CIB passa a ser obrigatório em todo o Paraná em janeiro de 2027"
  - Link: https://catve.com/noticia/6/489240/cpf-do-imovel-cib-passa-a-ser-obrigatorio-em-todo-o-parana-em-janeiro-de-2027
  - Cópia em PDF: `referencias/2026-12-01-catve-cib-obrigatorio-parana-2027.pdf`
  - Pontos úteis para o post:
    - apelido "CPF do imóvel"
    - abrange imóveis urbanos e rurais, públicos e privados, e também os BICE (escolas, hospitais, praças, estradas)
    - no Paraná, Curitiba já em 2026 e os outros 398 municípios em janeiro de 2027
    - a prefeitura envia os dados ao SINTER, que gera o código, e o processo é gratuito para o cidadão
    - o código será pedido em compra, venda, doação, registro, financiamento, locação, alvará e pagamento de impostos
    - cada imóvel terá localização geográfica (ponto, linha ou polígono)
    - o CIB não substitui a matrícula do cartório
  - Cuidado: a matéria chama o CIB de "Cadastro de Imóveis Brasileiros", o que está errado. Não copiar esse nome.

### Decisão

Usar só **CIB** e eliminar o nome antigo, sem manter aliases com `CBI`. É uma mudança que quebra compatibilidade, então sai numa versão major da lib.

### 1. Pesquisa

- [ ] Conferir a redação literal das normas (IN 2.030/2021, Decreto 11.208/2022, LC 214/2025 arts. 59, 265 e 266, IN 2.275/2025)
- [ ] Ler no manual da DOI o algoritmo oficial do dígito verificador e conferir se ele muda quando os 7 caracteres são só números
- [ ] Levantar em quais estados e municípios o CIB já foi implantado, com fonte oficial para cada um
- [ ] Juntar notícias recentes sobre a obrigatoriedade (como a da CATVE) para dar gancho ao post

### 2. Lib (`validation-br`)

- [ ] Renomear `src/cbi_sinter.ts`, a classe `CBISinter`, a função `isCBISinter`, o schema `cbiSinterSchema` e o subcaminho `validation-br/cbi_sinter` para nomes com CIB
- [ ] Atualizar `src/index.ts`, os exports do `package.json`, os testes, os exemplos e o readme
- [ ] Corrigir comentários e mensagens que digam "Código Imobiliário Brasileiro"
- [ ] Corrigir o algoritmo do dígito, se a pesquisa mostrar divergência, e incluir testes com casos do manual (por exemplo `A3N8Z4F-Y`)
- [ ] Escrever o changelog com a quebra de compatibilidade e um guia de migração (de `CBISinter` para o novo nome)
- [ ] Publicar a nova versão major no npm

### 3. Documentação (`validation-br-docs`)

- [ ] Renomear `src/v2/cbi_sinter.md` para o nome novo e ajustar sidebar, links e redirects (manter a URL antiga redirecionando para não perder SEO)
- [ ] Trocar todo "CBI" por "CIB" no texto e nos exemplos de código
- [ ] Trocar "Código Imobiliário Brasileiro" por "Cadastro Imobiliário Brasileiro"
- [ ] Revisar as outras menções: `src/v2/redact.md`, `src/v2/standard-schema/index.md`, `src/blog/validation-br-2-0-lancamento.md`, `src/blog/validadores-documentos-brasileiros-javascript.md` e `src/blog/redact-ocultar-cpf-lgpd.md`
- [ ] Renomear o diagrama `/diagrams/cbi-sinter-check-digits.svg`
- [ ] Citar a base legal atual na página do validador
- [ ] Apresentar a Base 32 de Crockford como escolha da lib, não como regra da norma, a menos que o manual da DOI confirme
- [ ] Documentar a migração da versão anterior

### 4. Blog

- [ ] Corrigir o post `src/blog/cib-sinter-codigo-imobiliario-brasileiro.md`: nome do cadastro, título, exemplos com os nomes novos e link da documentação
- [ ] Escrever um post novo sobre o CIB: o que é, para que serve, a obrigatoriedade e os prazos, o mapa de implantação por estado, como validar com a lib, e anúncio da nova versão
- [ ] Incluir o post novo no `CRONOGRAMA_BLOG.md`

### 5. Divulgação

- [ ] Adaptar o post para o **TabNews**: texto em português, mais direto, com foco no conteúdo e link para o blog no final (a comunidade não gosta de texto que parece propaganda)
- [ ] Adaptar o post para o **dev.to**: versão em inglês, com tags (por exemplo `javascript`, `typescript`, `opensource`, `brazil`) e `canonical_url` apontando para o post do blog
- [ ] Publicar as versões depois que a lib e a documentação estiverem no ar
