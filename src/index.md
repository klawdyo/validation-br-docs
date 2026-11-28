---
# https://vitepress.dev/reference/default-theme-home-page
layout: home

hero:
  name: "validation-br"
  text: "Valide documentos brasileiros sem reinventar a roda."
  tagline: CPF, CNPJ alfanumérico, CNH, PIS/PASEP, Boleto, Chave Pix, Título de Eleitor, RENAVAM, processos judiciais e mais — Value Objects imutáveis, ofuscação LGPD, Standard Schema v1 e zero dependências.
  actions:
    - theme: brand
      text: v2.2.0 (current)
      link: /v2/install
    - theme: alt
      text: Ver validadores
      link: '#o-que-valida'
    - theme: alt
      text: Standard Schema v1
      link: /v2/standard-schema/
    - theme: alt
      text: v1.6.4 (legacy)
      link: /v1

features:
  - icon: ⚡
    title: Standard Schema (v1)
    details: Suporte nativo via validation-br/standard-schema para TanStack Form, tRPC, Hono, React Hook Form e VeeValidate — sem adapters.
    link: /v2/standard-schema/
  - icon: 🥇
    title: CNPJ alfanumérico
    details: A primeira biblioteca do Brasil a implementar o novo formato de CNPJ com letras e números (2026).
    link: /v2/cnpj
  - icon: 🧱
    title: Value Objects imutáveis
    details: Única biblioteca modelada como Value Objects imutáveis — validação no construtor, .value, .mask() e .redact().
    link: /v2/value-object
  - icon: 🔒
    title: Ofuscação LGPD (.redact())
    details: Única biblioteca com ofuscação nativa em todos os 21 documentos para privacidade, logs e exibição segura.
    link: /v2/redact
  - icon: 🎭
    title: Dados fake para testes
    details: "CPF.fake(), CNPJ.fake({ alphanumeric: true }) e todos os documentos prontos para seeds e testes automatizados."
    link: /v2/fake
  - icon: 🔷
    title: 100% TypeScript + ESM & CJS
    details: Tipagem ponta a ponta sem @types extras e dual build nativo para ES Modules e CommonJS em Node.js e browser.
    link: /v2/install
  - icon: ✅
    title: 100% de cobertura de testes
    details: Todos os validadores, dígitos verificadores, máscaras, ofuscações e casos de borda garantidos por testes automatizados.
    link: /v2/install
  - icon: 🧰
    title: API flexível + 16 integrações
    details: Use funções isX, Value Objects ou Standard Schema com Zod, Valibot, ArkType, TypeBox, AJV, VineJS e mais.
    link: /v2/integrations/
---

<HomeSection eyebrow="Em ação" title="Simples assim">

<HeroCode :code="heroCode" />

</HomeSection>

<HomeSection>

<AlphaHighlight
  eyebrow="Primeira no Brasil"
  title="A primeira biblioteca com suporte ao CNPJ alfanumérico"
  :code="alphaCode"
  link-text="Ver documentação do CNPJ"
  link-href="/v2/cnpj"
>
  A partir da <a href="https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2024/maio/receita-federal-preve-a-utilizacao-de-letras-no-numero-do-cnpj-a-partir-de-2026" target="_blank" rel="noopener">Nota Técnica conjunta COCAD/SUARA/RFB nº 49</a>, de 14 de maio de 2024, os números de CNPJ poderão conter letras. A mudança entra em uso em 2026 — e o <code>validation-br</code> já valida, mascara, ofusca e gera exemplos dos dois formatos.
</AlphaHighlight>

</HomeSection>

<HomeSection eyebrow="Ecossistema" title="Integra com as bibliotecas de validação que você já usa">
  <template #description>
    Use <code>validation-br</code> diretamente com as principais ferramentas de schema e formulários do ecossistema JavaScript/TypeScript — ou sem <em>adapters</em> via <a href="/v2/standard-schema/">Standard Schema v1</a>.
  </template>

<IntegrationsMarquee />

</HomeSection>

<HomeSection eyebrow="O que valida" title="Vinte e um tipos de documento, uma API só" id="o-que-valida">

<DocGrid initial="cpf" :docs="docsV2" />

</HomeSection>

<HomeSection eyebrow="Blog" title="Últimas do blog">

<BlogList :limit="3" :compact="true" />

</HomeSection>

<div class="vp-doc" style="max-width: 720px; margin: 48px auto 72px; text-align: center;">

## Uma biblioteca JavaScript e TypeScript para Node.js e navegador

`validation-br` é distribuída via [npm](https://npmjs.com/package/validation-br) como pacote **100% TypeScript** com **zero dependências** e **dual build (ESM e CommonJS)**, sem necessidade de `@types` separados. Funciona em projetos Node.js (Express, NestJS, Fastify, Hono, tRPC, AdonisJS), em aplicações front-end com Vite, Next.js, Vue ou React, e em qualquer runtime moderno.

Já usa a versão 1.x? [Veja por que e como migrar para a 2.x →](/v2/migration)

</div>

<script setup lang="ts">
const heroCode = `// Modo simples
import { isCPF } from 'validation-br';
isCPF('098.765.432-10'); // -> true

// Modo Value Object
import { CPF } from 'validation-br/cpf';
const cpf = new CPF('098.765.432-10');
cpf.value;    // -> '09876543210'
cpf.mask();   // -> '098.765.432-10'
cpf.redact(); // -> '***.765.432-**'

// Modo Standard Schema (v1)
import { cpfSchema } from 'validation-br/standard-schema';
const schema = cpfSchema({ output: 'object' });`

const alphaCode = `import { CNPJ } from 'validation-br/cnpj';

// Gera um CNPJ alfanumérico de exemplo
CNPJ.fake({ alphanumeric: true }).mask();
// -> 'WX.BC2.1FX/0001-00'

const cnpj = new CNPJ('WX.BC2.1FX/0001-00');
cnpj.value;    // -> 'WXBC21FX000100'
cnpj.redact(); // -> '**.***.1FX/0001-**'`

const docsV2 = [
  {
    id: 'cpf',
    tag: 'CPF',
    title: 'CPF',
    details: 'Cálculo de dígito verificador, máscara, ofuscação LGPD e dados fake para testes.',
    href: '/v2/cpf',
    code: `// Modo simples
import { isCPF } from 'validation-br';
isCPF('280.012.389-38'); // -> true

// Modo Value Object
import { CPF } from 'validation-br/cpf';
const cpf = new CPF('280.012.389-38');
cpf.value;    // -> '28001238938'
cpf.mask();   // -> '280.012.389-38'
cpf.redact(); // -> '***.012.389-**'

// Modo Standard Schema (v1)
import { cpfSchema } from 'validation-br/standard-schema';
const schema = cpfSchema({ output: 'value' });`,
  },
  {
    id: 'cnpj',
    tag: 'CNPJ',
    title: 'CNPJ',
    details: 'Numérico e alfanumérico — suporte ao formato que entra em vigor em 2026.',
    href: '/v2/cnpj',
    code: `// Modo simples
import { isCNPJ } from 'validation-br';
isCNPJ('55.585.709/0001-98'); // -> true

// Modo Value Object
import { CNPJ } from 'validation-br/cnpj';
const cnpj = new CNPJ('55.585.709/0001-98');
cnpj.value;    // -> '55585709000198'
cnpj.mask();   // -> '55.585.709/0001-98'
cnpj.redact(); // -> '**.***.709/0001-**'

// Modo Standard Schema (v1)
import { cnpjSchema } from 'validation-br/standard-schema';
const schema = cnpjSchema({ output: 'masked' });`,
  },
  {
    id: 'cnh',
    tag: 'CNH',
    title: 'CNH',
    details: 'Validação da Carteira Nacional de Habilitação.',
    href: '/v2/cnh',
    code: `// Modo simples
import { isCNH } from 'validation-br';
isCNH('62472927637'); // -> true

// Modo Value Object
import { CNH } from 'validation-br/cnh';
const cnh = new CNH('624729276-37');
cnh.value;    // -> '62472927637'
cnh.mask();   // -> '624729276-37'
cnh.redact(); // -> '******276-**'

// Modo Standard Schema (v1)
import { cnhSchema } from 'validation-br/standard-schema';
const schema = cnhSchema({ output: 'value' });`,
  },
  {
    id: 'pis',
    tag: 'PIS',
    title: 'PIS / PASEP / NIS / NIT',
    details: 'Um único algoritmo para os quatro tipos de cadastro.',
    href: '/v2/pis-pasep',
    code: `// Modo simples
import { isPIS } from 'validation-br';
isPIS('712.82677.38-0'); // -> true

// Modo Value Object
import { PIS } from 'validation-br/pis-pasep';
const pis = new PIS('712.82677.38-0');
pis.value;    // -> '71282677380'
pis.mask();   // -> '712.82677.38-0'
pis.redact(); // -> '***.***77.38-*'

// Modo Standard Schema (v1)
import { pisSchema } from 'validation-br/standard-schema';
const schema = pisSchema({ output: 'value' });`,
  },
  {
    id: 'titulo',
    tag: 'TituloEleitor',
    title: 'Título de Eleitor',
    details: 'Validação do título eleitoral e seu dígito verificador.',
    href: '/v2/tituloEleitor',
    code: `// Modo simples
import { isTituloEleitor } from 'validation-br';
isTituloEleitor('5250.2888.1694'); // -> true

// Modo Value Object
import { TituloEleitor } from 'validation-br/tituloEleitor';
const t = new TituloEleitor('5250.2888.1694');
t.value;    // -> '525028881694'
t.mask();   // -> '5250.2888.1694'
t.redact(); // -> '****.****.1694'

// Modo Standard Schema (v1)
import { tituloEleitorSchema } from 'validation-br/standard-schema';
const schema = tituloEleitorSchema({ output: 'value' });`,
  },
  {
    id: 'nup17',
    tag: 'NUP17',
    title: 'NUP-17',
    details: 'Protocolo Unificado do Governo Federal, usado por todos os órgãos do executivo.',
    href: '/v2/nup17',
    code: `// Modo simples
import { isNUP17 } from 'validation-br';
isNUP17('23037.001462/2021-65'); // -> true

// Modo Value Object
import { NUP17 } from 'validation-br/nup17';
const nup = new NUP17('23037.001462/2021-65');
nup.value;    // -> '23037001462202165'
nup.mask();   // -> '23037.001462/2021-65'
nup.redact(); // -> '23037.******/2021-**'

// Modo Standard Schema (v1)
import { nup17Schema } from 'validation-br/standard-schema';
const schema = nup17Schema({ output: 'value' });`,
  },
  {
    id: 'judicial',
    tag: 'JudicialProcess',
    title: 'Processo Judicial',
    details: 'Padrão nacional adotado em 2010: cível, eleitoral, militar e mais.',
    href: '/v2/judicial-process',
    code: `// Modo simples
import { isJudicialProcess } from 'validation-br';
isJudicialProcess('0002080-25.2012.5.15.0049'); // -> true

// Modo Value Object
import { JudicialProcess } from 'validation-br/judicial-process';
const p = new JudicialProcess('0002080-25.2012.5.15.0049');
p.value;    // -> '00020802520125150049'
p.mask();   // -> '0002080-25.2012.5.15.0049'
p.redact(); // -> '*******-**.2012.5.15.0049'
p.year;     // -> '2012'

// Modo Standard Schema (v1)
import { judicialProcessSchema } from 'validation-br/standard-schema';
const schema = judicialProcessSchema({ output: 'object' });`,
  },
  {
    id: 'postal',
    tag: 'PostalTrackCode',
    title: 'Rastreio dos Correios',
    details: 'Códigos de rastreamento de objetos postais registrados.',
    href: '/v2/postal-track-code',
    code: `// Modo simples
import { isPostalTrackCode } from 'validation-br';
isPostalTrackCode('JT718252423BR'); // -> true

// Modo Value Object
import { PostalTrackCode } from 'validation-br/postal-track-code';
const p = new PostalTrackCode('JT718252423BR');
p.value;    // -> 'JT718252423BR'
p.mask();   // -> 'JT718252423BR'
p.redact(); // -> 'JT******423BR'

// Modo Standard Schema (v1)
import { postalTrackCodeSchema } from 'validation-br/standard-schema';
const schema = postalTrackCodeSchema({ output: 'value' });`,
  },
  {
    id: 'renavam',
    tag: 'Renavam',
    title: 'RENAVAM',
    details: 'Registro Nacional de Veículos Automotores.',
    href: '/v2/renavam',
    code: `// Modo simples
import { isRenavam } from 'validation-br';
isRenavam('9505984597-6'); // -> true

// Modo Value Object
import { Renavam } from 'validation-br/renavam';
const r = new Renavam('9505984597-6');
r.value;    // -> '95059845976'
r.mask();   // -> '9505984597-6'
r.redact(); // -> '******4597-*'

// Modo Standard Schema (v1)
import { renavamSchema } from 'validation-br/standard-schema';
const schema = renavamSchema({ output: 'value' });`,
  },
  {
    id: 'phone',
    tag: 'Phone',
    title: 'Telefone',
    details: 'Fixos e celulares, com ou sem DDD.',
    href: '/v2/phone',
    code: `// Modo simples
import { isPhone } from 'validation-br';
isPhone('(11) 91234-5678'); // -> true

// Modo Value Object
import { Phone } from 'validation-br/phone';
const p = new Phone('(11) 91234-5678');
p.value;    // -> '+5511912345678'
p.mask();   // -> '11 912345678'
p.redact(); // -> '+55 11 9****-**78'

// Modo Standard Schema (v1)
import { phoneSchema } from 'validation-br/standard-schema';
const schema = phoneSchema({ output: 'value' });`,
  },
  {
    id: 'cep',
    tag: 'CEP',
    title: 'CEP',
    details: 'Código postal — sabe a qual UF cada faixa de CEP pertence.',
    href: '/v2/cep',
    code: `// Modo simples
import { isCEP } from 'validation-br';
isCEP('01310-100'); // -> true

// Modo Value Object
import { CEP } from 'validation-br/cep';
const cep = new CEP('01310-100');
cep.value;    // -> '01310100'
cep.mask();   // -> '01310-100'
cep.redact(); // -> '01***-***'

// Modo Standard Schema (v1)
import { cepSchema } from 'validation-br/standard-schema';
const schema = cepSchema({ output: 'value' });`,
  },
  {
    id: 'uf',
    tag: 'UF',
    title: 'UF',
    details: 'Sigla de estado (SP, RJ, MG...) usada em endereços e documentos.',
    href: '/v2/uf',
    code: `// Modo simples
import { isUF } from 'validation-br';
isUF('SP'); // -> true

// Modo Value Object
import { UF } from 'validation-br/uf';
const uf = new UF('SP');
uf.value;    // -> 'SP'
uf.name;     // -> 'São Paulo'
uf.redact(); // -> '**'

// Modo Standard Schema (v1)
import { ufSchema } from 'validation-br/standard-schema';
const schema = ufSchema({ output: 'value' });`,
  },
  {
    id: 'pixkey',
    tag: 'PixKey',
    title: 'Chave Pix',
    details: 'Reconhece automaticamente CPF, CNPJ, e-mail, telefone ou chave aleatória (EVP).',
    href: '/v2/pix-key',
    code: `// Modo simples
import { isPixKey } from 'validation-br';
isPixKey('user@example.com'); // -> true

// Modo Value Object
import { PixKey } from 'validation-br/pix-key';
const pk = new PixKey('user@example.com');
pk.value;    // -> 'user@example.com'
pk.type;     // -> 'email'
pk.redact(); // -> 'us***r@example.com'

// Modo Standard Schema (v1)
import { pixKeySchema } from 'validation-br/standard-schema';
const schema = pixKeySchema({ output: 'object' });`,
  },
  {
    id: 'pixcopypaste',
    tag: 'PixCopyPaste',
    title: 'Pix Copia e Cola',
    details: 'Validação estrutural e de checksum CRC-16 do payload EMV (BR Code).',
    href: '/v2/pix-copy-paste',
    code: `// Modo simples
import { isPixCopyPaste } from 'validation-br';
isPixCopyPaste(brCode); // -> true

// Modo Value Object
import { PixCopyPaste } from 'validation-br/pix-copy-paste';
const pix = new PixCopyPaste(brCode);
pix.value;    // -> '000201010212...6304FF60'
pix.redact(); // -> '000201010212...***...6304FF60'

// Modo Standard Schema (v1)
import { pixCopyPasteSchema } from 'validation-br/standard-schema';
const schema = pixCopyPasteSchema({ output: 'object' });`,
  },
  {
    id: 'boleto',
    tag: 'Boleto',
    title: 'Boleto',
    details: 'Linha digitável (47 dígitos) e código de barras (44 dígitos), com conversão entre os dois.',
    href: '/v2/boleto',
    code: `// Modo simples
import { isBoleto } from 'validation-br';
isBoleto('34198.53241 94297.019419 40804.574073 7 16770000123456'); // -> true

// Modo Value Object
import { Boleto } from 'validation-br/boleto';
const b = new Boleto('34198.53241 94297.019419 40804.574073 7 16770000123456');
b.bank;     // -> '341'
b.amount;   // -> 1234.56
b.redact(); // -> '34198.***** *****.****** *****.****** * **********3456'

// Modo Standard Schema (v1)
import { boletoSchema } from 'validation-br/standard-schema';
const schema = boletoSchema({ output: 'object' });`,
  },
  {
    id: 'caepf',
    tag: 'CAEPF',
    title: 'CAEPF',
    details: 'Cadastro de atividade econômica de pessoa física sem CNPJ (produtor rural etc.).',
    href: '/v2/caepf',
    code: `// Modo simples
import { isCAEPF } from 'validation-br';
isCAEPF('411.422.600/001-01'); // -> true

// Modo Value Object
import { CAEPF } from 'validation-br/caepf';
const caepf = new CAEPF('411.422.600/001-01');
caepf.value;    // -> '41142260000101'
caepf.mask();   // -> '411.422.600/001-01'
caepf.redact(); // -> '***.422.600/***-**'

// Modo Standard Schema (v1)
import { caepfSchema } from 'validation-br/standard-schema';
const schema = caepfSchema({ output: 'value' });`,
  },
  {
    id: 'carplate',
    tag: 'CarPlate',
    title: 'Placa de veículo',
    details: 'Formato antigo (AAA-0000) e padrão Mercosul (AAA0A00).',
    href: '/v2/carplate',
    code: `// Modo simples
import { isCarPlate } from 'validation-br';
isCarPlate('ABC-1D23'); // -> true

// Modo Value Object
import { CarPlate } from 'validation-br/carplate';
const plate = new CarPlate('ABC-1D23');
plate.value;    // -> 'ABC1D23'
plate.mask();   // -> 'ABC-1D23'
plate.redact(); // -> 'ABC-**23'

// Modo Standard Schema (v1)
import { carPlateSchema } from 'validation-br/standard-schema';
const schema = carPlateSchema({ output: 'value' });`,
  },
  {
    id: 'cbisinter',
    tag: 'CBISinter',
    title: 'CBI / SINTER',
    details: 'Código Imobiliário Brasileiro — identificador único nacional de um imóvel.',
    href: '/v2/cbi_sinter',
    code: `// Modo simples
import { isCBISinter } from 'validation-br';
isCBISinter('41DNR433'); // -> true

// Modo Value Object
import { CBISinter } from 'validation-br/cbi_sinter';
const cib = new CBISinter('41DNR433');
cib.value;    // -> '41DNR433'
cib.mask();   // -> '41DNR43-3'
cib.redact(); // -> '41***43-*'

// Modo Standard Schema (v1)
import { cbiSinterSchema } from 'validation-br/standard-schema';
const schema = cbiSinterSchema({ output: 'value' });`,
  },
  {
    id: 'certidao',
    tag: 'Certidao',
    title: 'Certidão',
    details: 'Matrícula de certidão de cartório (nascimento, casamento, óbito) no padrão CNJ.',
    href: '/v2/certidao',
    code: `// Modo simples
import { isCertidao } from 'validation-br';
isCertidao('104539015520131000120210000123-21'); // -> true

// Modo Value Object
import { Certidao } from 'validation-br/certidao';
const c = new Certidao('104539015520131000120210000123-21');
c.value;    // -> '10453901552013100012021000012321'
c.mask();   // -> '104539 01 55 2013 1 00012 021 0000123 21'
c.redact(); // -> '****** ** ** 2013 * ***** *** ******* **'

// Modo Standard Schema (v1)
import { certidaoSchema } from 'validation-br/standard-schema';
const schema = certidaoSchema({ output: 'value' });`,
  },
  {
    id: 'email',
    tag: 'Email',
    title: 'E-mail',
    details: 'Validação de formato de e-mail — também usada internamente pelo PixKey.',
    href: '/v2/email',
    code: `// Modo simples
import { isEmail } from 'validation-br';
isEmail('user@example.com'); // -> true

// Modo Value Object
import { Email } from 'validation-br/email';
const email = new Email('user@example.com');
email.value;    // -> 'user@example.com'
email.redact(); // -> 'us***r@example.com'

// Modo Standard Schema (v1)
import { emailSchema } from 'validation-br/standard-schema';
const schema = emailSchema({ output: 'value' });`,
  },
  {
    id: 'uuid',
    tag: 'UUID',
    title: 'UUID',
    details: 'Identificadores UUID v4 — também usados pelo PixKey nas chaves aleatórias (EVP).',
    href: '/v2/uuid',
    code: `// Modo simples
import { isUUID } from 'validation-br';
isUUID('550e8400-e29b-41d4-a716-446655440000'); // -> true

// Modo Value Object
import { UUID } from 'validation-br/uuid';
const uuid = new UUID('550e8400-e29b-41d4-a716-446655440000');
uuid.value;    // -> '550e8400e29b41d4a716446655440000'
uuid.mask();   // -> '550e8400-e29b-41d4-a716-446655440000'
uuid.redact(); // -> '550e8400-****-****-****-********0000'

// Modo Standard Schema (v1)
import { uuidSchema } from 'validation-br/standard-schema';
const schema = uuidSchema({ output: 'value' });`,
  },
]
</script>
