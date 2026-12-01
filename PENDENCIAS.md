# Pendências

## CIB/SINTER: trocar "CBI" por "CIB" e corrigir o nome do cadastro

Registrado em 01/12/2026. Revisar em 02/12/2026 à noite.

### Contexto

- A sigla correta é **CIB**. "CBI" foi uma inversão de letras que nasceu no nome da classe da lib (`CBISinter`) e passou para a documentação.
- CIB significa **Cadastro Imobiliário Brasileiro**, não "Código Imobiliário Brasileiro". O identificador de cada imóvel é o **código CIB** (IN RFB nº 2.030/2021, art. 4º).
- SINTER é o Sistema Nacional de Gestão de Informações Territoriais. Foi criado pelo Decreto nº 8.764/2016, que foi revogado pelo **Decreto nº 11.208/2022**. Hoje a base legal é:
  - IN RFB nº 2.030/2021, que institui o CIB
  - Decreto nº 11.208/2022, que trata do SINTER e do CIB
  - LC nº 214/2025, art. 59, § 1º, III, e art. 265, que tornam a inscrição no CIB obrigatória
  - IN RFB nº 2.275/2025, que trata da adoção do CIB pelos cartórios
- A norma define o formato como 7 caracteres alfanuméricos mais 1 dígito verificador (`AAAAAAA-D`) e **não cita Base 32 de Crockford**. O algoritmo do dígito está no manual da DOI, da Receita Federal.

Atenção: essas informações vieram de buscas, porque os sites do governo estavam bloqueados na sessão. A redação literal das normas ainda precisa ser conferida.

### Decisão

Usar só **CIB** e eliminar o nome antigo, sem manter aliases com `CBI`. Isso depende da renomeação na lib (veja `todo.md` no repositório `validation-br`).

### Tarefas

- [ ] Renomear `src/v2/cbi_sinter.md` para `src/v2/cib_sinter.md`, ou para o nome que a lib adotar, e ajustar sidebar, links e redirects
- [ ] Trocar todo "CBI" por "CIB" no texto e nos exemplos de código, usando os novos nomes da lib
- [ ] Trocar "Código Imobiliário Brasileiro" por "Cadastro Imobiliário Brasileiro" em `src/v2/cbi_sinter.md` e em `src/blog/cib-sinter-codigo-imobiliario-brasileiro.md`, inclusive no título do post
- [ ] Revisar as outras menções: `src/v2/redact.md`, `src/v2/standard-schema/index.md` (`cbiSinterSchema`), `src/blog/validation-br-2-0-lancamento.md`, `src/blog/validadores-documentos-brasileiros-javascript.md` e `src/blog/redact-ocultar-cpf-lgpd.md`
- [ ] Renomear o diagrama `/diagrams/cbi-sinter-check-digits.svg`
- [ ] Citar a base legal atual (IN 2.030/2021 e Decreto 11.208/2022) na página do validador
- [ ] Apresentar a Base 32 de Crockford como escolha da lib, não como regra da norma, a menos que o manual da DOI confirme
- [ ] Conferir no manual da DOI se o dígito verificador muda quando os 7 caracteres são só números
