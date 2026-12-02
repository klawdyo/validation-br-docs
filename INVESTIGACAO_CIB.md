# Briefing de investigação: CIB (Cadastro Imobiliário Brasileiro)

Este documento resume o que já foi levantado sobre o CIB e lista o que ainda precisa ser investigado. Ele é destinado a um assistente de pesquisa. Leia tudo antes de começar.

## 1. Contexto do projeto

- `validation-br` é uma biblioteca open source em TypeScript que valida, formata e gera documentos brasileiros (CPF, CNPJ, CNH, CEP etc.). Repositório: https://github.com/klawdyo/validation-br
- A lib tem um validador para o CIB chamado `CBISinter`. O nome está errado: a sigla correta é **CIB**, e "CBI" foi uma inversão de letras.
- Vamos renomear o validador, corrigir a documentação, publicar uma nova versão e escrever um post sobre o CIB, com versões para o blog do projeto, o TabNews e o dev.to.
- A investigação precisa dar base confiável para tudo isso: nome correto, base legal, algoritmo do dígito verificador e estado da implantação no país.

## 2. Achados até agora

Nível de confiança:
- **Alto:** várias fontes independentes concordam, inclusive páginas oficiais, mas o texto ainda não foi lido na íntegra
- **Médio:** fonte única ou trecho de busca
- **Baixo:** hipótese a verificar

Nenhum item foi conferido no texto integral das normas. Os sites do governo (planalto.gov.br, in.gov.br, gov.br e normas.receita.fazenda.gov.br) estavam bloqueados no ambiente da primeira pesquisa, então todos os trechos vieram de resultados de busca.

### 2.1. Nome e sigla

| Afirmação | Confiança | Fonte indicada |
|---|---|---|
| CIB significa **Cadastro Imobiliário Brasileiro**. Nenhuma fonte oficial usa "Código Imobiliário Brasileiro". | Alto | IN RFB nº 2.030/2021, art. 1º; LC nº 214/2025, art. 59; páginas da Receita Federal |
| O identificador de cada imóvel se chama **código CIB**. | Médio | IN RFB nº 2.030/2021, art. 4º |
| SINTER significa **Sistema Nacional de Gestão de Informações Territoriais**. | Alto | Decreto nº 8.764/2016 e Decreto nº 11.208/2022 |

### 2.2. Base legal

| Norma | O que faz | Confiança |
|---|---|---|
| Lei nº 11.977/2009, art. 41 | Base do registro eletrônico, regulamentada pelo decreto do SINTER | Médio |
| Decreto nº 8.764, de 10/05/2016 | Criou o SINTER. **Revogado** pelo Decreto 11.208/2022 | Alto |
| IN RFB nº 2.030, de 24/06/2021 | Institui o CIB, que integra o SINTER. Não há indício de revogação | Alto |
| Decreto nº 11.208, de 26/09/2022 | Dispõe sobre o SINTER e o CIB e revoga o 8.764/2016 | Alto |
| LC nº 214, de 16/01/2025 (reforma tributária) | Art. 59, § 1º, III, lista o CIB entre os cadastros da Receita; art. 265 obriga a inscrição de imóveis urbanos e rurais; art. 266 fixa os prazos | Alto |
| IN RFB nº 2.275, de 15/08/2025 | Regulamenta a adoção do CIB pelos cartórios e o compartilhamento de dados pelo SINTER | Médio |
| LC nº 227/2026 | Teria incluído multas de 10 UPF relacionadas ao CIB | Baixo |

### 2.3. Prazos de obrigatoriedade

- Imóveis urbanos das capitais e do Distrito Federal: 2026 (Médio, TCE-SP e Receita)
- Demais municípios: a partir de 1º/01/2027 (Médio)
- Imóveis rurais: a FAQ da Receita diz que todos já devem ter código CIB (Médio)

### 2.4. Formato e dígito verificador

- Pela norma: 7 caracteres alfanuméricos mais 1 dígito verificador, no formato `AAAAAAA-D` (Médio, IN 2.030/2021, art. 4º).
- A norma **não menciona Base 32 de Crockford** (Médio).
- O algoritmo oficial está no manual da DOI, da Receita, na seção "Regra de formação e cálculo do dígito verificador do código CIB": https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/manuais/doi/doi-importacao.pdf
- Trechos do manual vistos na busca (Médio):
  - "o hífen tem a função apenas de particionar o código entre os caracteres originais e o dígito verificador"
  - "O cálculo do dígito verificador será diferente a depender dos caracteres originais serem exclusivamente numéricos ou não"
  - exemplo citado: `A3N8Z4F-Y`

### 2.5. Como a lib calcula hoje

Arquivos: `src/cbi_sinter.ts` e `src/_helpers/crockford.ts`.

1. Normaliza a entrada: maiúsculas; remove hífen, ponto e espaço; troca `I` e `L` por `1` e `O` por `0`; rejeita `U`.
2. Alfabeto Base 32 de Crockford: `0123456789ABCDEFGHJKMNPQRSTVWXYZ` (valores 0 a 31).
3. Pesos, da esquerda para a direita: `4, 3, 9, 5, 7, 1, 8`.
4. Soma de valor × peso; DV = soma mod 31, convertido de volta pelo mesmo alfabeto.
5. Consequência: o DV nunca é `Z`.

Exemplo da própria lib: `A3N8Z4F` dá soma 619; 619 mod 31 = 30; o DV é `Y`. Esse resultado bate com o exemplo do manual, `A3N8Z4F-Y`.

**Suspeita principal:** a lib usa o mesmo cálculo para todos os códigos. Se o manual define um cálculo diferente para códigos só com números, a lib erra o DV justamente nesses casos (Baixo, a verificar).

### 2.6. Notícia de referência

CATVE, 01/12/2026: "CPF do imóvel: CIB passa a ser obrigatório em todo o Paraná em janeiro de 2027". https://catve.com/noticia/6/489240/cpf-do-imovel-cib-passa-a-ser-obrigatorio-em-todo-o-parana-em-janeiro-de-2027

- Curitiba entrou em 2026; os outros 398 municípios do Paraná entram em janeiro de 2027.
- A prefeitura envia os dados ao SINTER, que gera o código. O processo é gratuito para o cidadão.
- Abrange imóveis urbanos e rurais, públicos e privados, e os BICE (Bens Imóveis de Características Especiais).
- O código será pedido em compra, venda, doação, registro, financiamento, locação, alvará e pagamento de impostos.
- Cada imóvel terá localização geográfica (ponto, linha ou polígono).
- O CIB não substitui a matrícula do cartório.
- **Atenção:** a matéria chama o CIB de "Cadastro de Imóveis Brasileiros", o que contradiz as fontes oficiais.

## 3. O que investigar

Use fontes primárias sempre que possível: planalto.gov.br, in.gov.br (DOU), normas.receita.fazenda.gov.br (Sijut) e gov.br/receitafederal. Use notícias e blogs só como pista e diga quando uma informação vier deles.

### 3.1. Confirmar as normas (prioridade alta)

1. Leia o texto integral da IN RFB nº 2.030/2021 e copie literalmente os arts. 1º e 4º. Confirme no Sijut se ela está vigente ou foi alterada ou revogada.
2. Leia o Decreto nº 11.208/2022 e copie o artigo que define o CIB e o código, além do artigo que revoga o Decreto 8.764/2016.
3. Leia a LC nº 214/2025 no texto compilado do Planalto e copie os arts. 59 (§ 1º, III), 265 e 266. Verifique se a LC 227/2026, ou outra, alterou esses artigos.
4. Leia a IN RFB nº 2.275/2025 e resuma o que ela muda.
5. Confirme se alguma norma usa "Código Imobiliário Brasileiro", ou se isso é só um erro de terceiros.

### 3.2. Algoritmo do dígito verificador (prioridade alta)

1. Abra o manual da DOI (link na seção 2.4) e transcreva **na íntegra** a seção sobre a regra de formação e o cálculo do dígito do código CIB.
2. Responda:
   - Qual é o alfabeto oficial? É Base 32 de Crockford ou outro?
   - Quais letras são excluídas? Como tratar `I`, `L`, `O` e `U`?
   - Quais são os pesos e o módulo?
   - Como funciona o cálculo quando os 7 caracteres são só números?
   - O DV pode ser letra, número ou ambos? Pode ser `Z`?
3. Copie todos os exemplos do manual (entrada e DV esperado), principalmente os numéricos, para virarem casos de teste.
4. Compare o resultado com o algoritmo descrito na seção 2.5 e diga exatamente onde há divergência, se houver.
5. Procure outras implementações públicas (bibliotecas em outras linguagens, calculadoras de cartórios ou da Receita) e compare com o manual.

### 3.3. Implantação por estado (prioridade média)

1. Levante quais estados e municípios já exigem ou já emitem o CIB. Para cada um, informe a data e a fonte (portal da prefeitura, tribunal de justiça, corregedoria, associação de registradores, Receita).
2. Verifique a situação das 27 capitais em relação ao prazo de 2026.
3. Veja se a Receita ou o SINTER publicam algum painel ou estatística de adesão (número de municípios aderentes, imóveis com CIB).
4. Liste notícias recentes, de novembro e dezembro de 2026, que sirvam de gancho para o post.

### 3.4. Conteúdo para o post (prioridade média)

1. Explique, com fontes, para que serve o CIB, quem gera o código, como o cidadão consulta o código do seu imóvel e onde ele será exigido.
2. Explique a relação entre CIB, matrícula do cartório, cadastro municipal (inscrição do IPTU), CAR, CCIR e NIRF/ITR.
3. Diga se existe serviço oficial de consulta pública do CIB (portal, API) e como funciona.

## 4. Formato da resposta

Entregue um único markdown com:

1. Uma seção para cada item da seção 3, com:
   - a resposta;
   - o **trecho literal** entre aspas, quando houver;
   - a **URL exata** da fonte;
   - a data de acesso;
   - o nível de confiança (Alto, Médio ou Baixo).
2. Uma tabela de correções: cada achado da seção 2 que estiver errado ou incompleto, com o valor certo e a fonte.
3. Os casos de teste do dígito verificador em formato de tabela (código base, DV esperado, fonte).
4. Uma lista clara do que **não** foi possível confirmar e por quê.

Regras:
- Não invente citações. Se não conseguir abrir uma página, diga isso em vez de resumir de memória.
- Diferencie o que a norma diz do que notícias e blogs dizem.
- Escreva em português.
