# Ideias para o blog

Sem data. Viram post quando o autor pedir.

## Gerar um Pix Copia e Cola com QR Code na página do validador

**Ideia (28/11/2026):** na página [`/v2/pix-copy-paste`](src/v2/pix-copy-paste.md), a pessoa informa chave, valor, cidade e estado e recebe o código Copia e Cola com o QR Code. Depois de pronta, a funcionalidade rende um post.

### Como está hoje

- `PixCopyPaste` só valida. Não monta o código e não tem `fake()`.
- A biblioteca já calcula o CRC16 em `_helpers/crc`. É um arquivo interno: o gerador deve ficar dentro da lib ou o CRC precisa virar parte da API pública.
- O `DocPlayground` tem um campo de validação e um botão de exemplo. Não serve para um formulário com vários campos.
- O site não tem dependência para desenhar QR Code.

### O que falta

**Na biblioteca (`validation-br`)**

1. Um método que monte o código, por exemplo `PixCopyPaste.create({ key, amount, name, city, txid })`.
2. Os blocos do BR Code. Conferir no Manual de Padrões para Iniciação do Pix, do Banco Central, antes de implementar.

   | ID | Conteúdo |
   | --- | --- |
   | `00` | Versão do formato, `01` |
   | `26` | Dados do Pix: `00` = `br.gov.bcb.pix`, `01` = chave, `02` = descrição (opcional) |
   | `52` | Categoria do recebedor, `0000` quando não informada |
   | `53` | Moeda, `986` (real) |
   | `54` | Valor com ponto e duas casas (opcional) |
   | `58` | País, `BR` |
   | `59` | Nome do recebedor, até 25 caracteres |
   | `60` | Cidade, até 15 caracteres |
   | `62` | `05` = identificador da transação, `***` quando não houver |
   | `63` | CRC16, calculado sobre todo o texto, incluindo o `6304` |

3. Chave no formato do DICT. Hoje o `PixKey` mantém a pontuação do CPF, deixa o CNPJ alfanumérico em minúsculas e aceita telefone sem `+55`.
4. Tratamento de nome, cidade e descrição: tirar acentos, limitar o tamanho e respeitar o limite do bloco `26`.
5. Validação do valor (positivo, duas casas).
6. Para sair do beta, o validador precisa conferir os campos do Pix. Hoje qualquer texto com blocos bem formados e CRC correto é aceito.

**No site (`validation-br-docs`)**

1. Um componente novo com o formulário e a validação de cada campo.
2. Uma biblioteca de QR Code como dependência do site. A `validation-br` continua sem dependências de runtime.
3. Botão de copiar o código e opção de baixar o QR Code.
4. Geração só no navegador, sem enviar chave ou valor para servidor, e um aviso disso na tela.

### Sobre os campos pedidos

- **Estado:** o BR Code não tem campo para UF. Ele pode ficar fora do formulário.
- **Nome do recebedor:** não estava na lista, mas é obrigatório. Precisa entrar no formulário.

### Antes de publicar

Testar o QR Code e o Copia e Cola em aplicativos de pelo menos dois bancos, conferindo o recebedor e o valor exibidos. Essa parte precisa de uma pessoa com conta em banco.
