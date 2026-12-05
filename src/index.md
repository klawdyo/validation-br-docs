---
layout: home
title: validation-br — Valide documentos brasileiros em JavaScript e TypeScript
description: Biblioteca TypeScript com zero dependências para gerar e validar Pix, CPF, CNPJ alfanumérico, CNH, Boleto, RENAVAM e mais 15 documentos brasileiros, com máscara, ofuscação LGPD e dados válidos para testes.
---

<HomeHero />

<HomeCapabilities />

<HomeSection title="API consistente">
  <template #description>
    Todo documento segue o mesmo padrão: <code>CPF.isValid()</code> para validar, <code>new CPF()</code> com <code>.mask()</code> e <code>.redact()</code>, e <code>CPF.generate()</code> para gerar dados válidos para testes.
  </template>

<HeroCode :code="heroCode" />

</HomeSection>

<HomeSection>

<AlphaHighlight
  title="A primeira biblioteca com suporte ao CNPJ alfanumérico"
  :code="alphaCode"
  link-text="Ver documentação do CNPJ"
  link-href="/v2/cnpj"
>
  A partir da <a href="https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2024/maio/receita-federal-preve-a-utilizacao-de-letras-no-numero-do-cnpj-a-partir-de-2026" target="_blank" rel="noopener">Nota Técnica conjunta COCAD/SUARA/RFB nº 49</a>, de 14 de maio de 2024, os números de CNPJ poderão conter letras. A mudança entra em uso em 2026 — e o <code>validation-br</code> já valida, mascara, ofusca e gera exemplos dos dois formatos.
</AlphaHighlight>

</HomeSection>

<HomeSection title="Exemplos de integração com outras bibliotecas">
  <template #description>
    A <code>validation-br</code> não depende de nenhuma biblioteca. Veja exemplos de como usá-la com as principais ferramentas de schema e formulários do ecossistema JavaScript/TypeScript, ou sem <em>adapters</em> via <a href="/v2/standard-schema">Standard Schema v1</a>.
  </template>

<IntegrationsMarquee />

</HomeSection>

<HomeSection title="Exemplos de uso" id="o-que-valida">

<DocGrid initial="cpf" :docs="docsV2" />

</HomeSection>

<HomeSection title="Últimas do blog">

<BlogList :limit="3" :compact="true" />

</HomeSection>

<section class="vbr-home-about">
  <div class="vbr-home-about-inner">
    <h2>Uma biblioteca JavaScript e TypeScript para Node.js e navegador</h2>
    <p>
      <code>validation-br</code> é distribuída via <a href="https://npmjs.com/package/validation-br" target="_blank" rel="noopener">npm</a> como pacote <strong>100% TypeScript</strong> com <strong>zero dependências</strong> e <strong>dual build (ESM e CommonJS)</strong>, sem necessidade de <code>@types</code> separados. Funciona em projetos Node.js (Express, NestJS, Fastify, Hono, tRPC, AdonisJS), em aplicações front-end com Vite, Next.js, Vue ou React, e em qualquer runtime moderno.
    </p>
    <p>
      Já usa a versão 1.x? <a href="/v2/migration">Veja por que e como migrar para a 2.x →</a>
    </p>
  </div>
</section>

<script setup lang="ts">
const heroCode = `import { CPF } from 'validation-br/cpf';

// Validar sem lançar exceção
CPF.isValid('906.259.666-51');  // -> true
CPF.isValid(' 906.259.666-51'); // -> false (espaço na ponta)

// Criar a instância (lança exceção se for inválido)
const cpf = new CPF('906.259.666-51');
cpf.value;    // -> '90625966651'
cpf.mask();   // -> '906.259.666-51'
cpf.redact(); // -> '***.259.666-**'

// Gerar um CPF válido para testes
const newCpf = CPF.generate();
newCpf.mask(); // ex.: '340.311.239-06'`

const alphaCode = `import { CNPJ } from 'validation-br/cnpj';

// Gerar um CNPJ alfanumérico para testes
const newCnpj = CNPJ.generate({ alphanumeric: true });
newCnpj.mask(); // ex.: '7V.T2G.WP8/0001-81'

// Validar e formatar
CNPJ.isValid('7V.T2G.WP8/0001-81'); // -> true
const cnpj = new CNPJ('7V.T2G.WP8/0001-81');
cnpj.value;    // -> '7VT2GWP8000181'
cnpj.redact(); // -> '**.***.WP8/0001-**'`

const docsV2 = [
  {
    id: 'pix',
    tag: 'Pix',
    title: 'Pix',
    details: '',
    href: '/v2/pix',
    code: `import { Pix } from 'validation-br/pix';

// Gerar um Pix Copia e Cola (o mesmo texto do QR Code)
const newPix = Pix.generate({
  key: 'fulano@exemplo.com',
  name: 'Fulano de Tal',
  city: 'Brasília',
  amount: 12.5,
});
newPix.value; // -> '00020126400014...6304D482'

// Validar sem lançar exceção
Pix.isValid(newPix.value); // -> true

// Ler os campos de um código recebido
const dados = Pix.parse(newPix.value);
dados.name;   // -> 'Fulano de Tal'
dados.amount; // -> '12.50'`,
  },
  {
    id: 'cpf',
    tag: 'CPF',
    title: 'CPF',
    details: '',
    href: '/v2/cpf',
    code: `import { CPF } from 'validation-br/cpf';

// Validar sem lançar exceção
CPF.isValid('280.012.389-38'); // -> true

// Criar a instância (lança exceção se for inválido)
const cpf = new CPF('280.012.389-38');
cpf.value;    // -> '28001238938'
cpf.mask();   // -> '280.012.389-38'
cpf.redact(); // -> '***.012.389-**'

// Gerar um CPF para testes
const newCpf = CPF.generate();
newCpf.mask(); // ex.: '429.089.927-79'

// Calcular o dígito verificador
CPF.checksum('280012389'); // -> '38'`,
  },
  {
    id: 'cnpj',
    tag: 'CNPJ',
    title: 'CNPJ',
    details: '',
    href: '/v2/cnpj',
    code: `import { CNPJ } from 'validation-br/cnpj';

// Validar sem lançar exceção
CNPJ.isValid('55.585.709/0001-98'); // -> true

// Criar a instância (lança exceção se for inválido)
const cnpj = new CNPJ('55.585.709/0001-98');
cnpj.value;    // -> '55585709000198'
cnpj.mask();   // -> '55.585.709/0001-98'
cnpj.redact(); // -> '**.***.709/0001-**'

// Gerar um CNPJ alfanumérico para testes
const newCnpj = CNPJ.generate({ alphanumeric: true });
newCnpj.mask(); // ex.: '35.T4H.3VU/0001-07'

// Calcular o dígito verificador
CNPJ.checksum('555857090001'); // -> '98'`,
  },
  {
    id: 'cnh',
    tag: 'CNH',
    title: 'CNH',
    details: '',
    href: '/v2/cnh',
    code: `import { CNH } from 'validation-br/cnh';

// Validar sem lançar exceção
CNH.isValid('624729276-37'); // -> true

// Criar a instância (lança exceção se for inválido)
const cnh = new CNH('624729276-37');
cnh.value;    // -> '62472927637'
cnh.mask();   // -> '624729276-37'
cnh.redact(); // -> '******276-**'

// Gerar uma CNH para testes
const newCnh = CNH.generate();
newCnh.mask(); // ex.: '060219580-02'

// Calcular o dígito verificador
CNH.checksum('624729276'); // -> '37'`,
  },
  {
    id: 'pis',
    tag: 'PIS',
    title: 'PIS / PASEP / NIS / NIT',
    details: '',
    href: '/v2/pis-pasep',
    code: `import { PIS } from 'validation-br/pis-pasep';

// Validar sem lançar exceção
PIS.isValid('712.82677.38-0'); // -> true

// Criar a instância (lança exceção se for inválido)
const pis = new PIS('712.82677.38-0');
pis.value;    // -> '71282677380'
pis.mask();   // -> '712.82677.38-0'
pis.redact(); // -> '***.***77.38-*'

// Gerar um PIS para testes
const newPis = PIS.generate();
newPis.mask(); // ex.: '114.73429.40-9'

// Calcular o dígito verificador
PIS.checksum('7128267738'); // -> '0'`,
  },
  {
    id: 'titulo',
    tag: 'TituloEleitor',
    title: 'Título de Eleitor',
    details: '',
    href: '/v2/tituloEleitor',
    code: `import { TituloEleitor } from 'validation-br/tituloEleitor';

// Validar sem lançar exceção
TituloEleitor.isValid('5250 2888 1694'); // -> true

// Criar a instância (lança exceção se for inválido)
const titulo = new TituloEleitor('5250 2888 1694');
titulo.value;    // -> '525028881694'
titulo.mask();   // -> '5250.2888.1694'
titulo.redact(); // -> '****.****.1694'

// Gerar um título para testes
const newTituloEleitor = TituloEleitor.generate();
newTituloEleitor.mask(); // ex.: '2720.7915.2445'

// Calcular o dígito verificador
TituloEleitor.checksum('5250288816'); // -> '94'`,
  },
  {
    id: 'nup17',
    tag: 'NUP17',
    title: 'NUP-17',
    details: '',
    href: '/v2/nup17',
    code: `import { NUP17 } from 'validation-br/nup17';

// Validar sem lançar exceção
NUP17.isValid('23037.001462/2021-65'); // -> true

// Criar a instância (lança exceção se for inválido)
const nup = new NUP17('23037.001462/2021-65');
nup.value;    // -> '23037001462202165'
nup.mask();   // -> '23037.001462/2021-65'
nup.redact(); // -> '23037.******/2021-**'

// Gerar um NUP17 para testes
const newNup17 = NUP17.generate();
newNup17.mask(); // ex.: '27176.635495/2020-99'

// Calcular o dígito verificador
NUP17.checksum('230370014622021'); // -> '65'`,
  },
  {
    id: 'judicial',
    tag: 'JudicialProcess',
    title: 'Processo Judicial',
    details: '',
    href: '/v2/judicial-process',
    code: `import { JudicialProcess } from 'validation-br/judicial-process';

// Validar sem lançar exceção
JudicialProcess.isValid('0002080-25.2012.5.15.0049'); // -> true

// Criar a instância (lança exceção se for inválido)
const processo = new JudicialProcess('0002080-25.2012.5.15.0049');
processo.value;  // -> '00020802520125150049'
processo.mask(); // -> '0002080-25.2012.5.15.0049'
processo.year;   // -> '2012'
processo.court;  // -> '5'

// Gerar um processo para testes
const newJudicialProcess = JudicialProcess.generate();
newJudicialProcess.mask(); // ex.: '0914423-61.2020.2.92.5899'

// Calcular o dígito verificador
JudicialProcess.checksum('000208020125150049'); // -> '25'`,
  },
  {
    id: 'postal',
    tag: 'PostalTrackCode',
    title: 'Rastreio dos Correios',
    details: '',
    href: '/v2/postal-track-code',
    code: `import { PostalTrackCode } from 'validation-br/postal-track-code';

// Validar sem lançar exceção
PostalTrackCode.isValid('JT718252423BR'); // -> true

// Criar a instância (lança exceção se for inválido)
const rastreio = new PostalTrackCode('JT718252423BR');
rastreio.value;    // -> 'JT718252423BR'
rastreio.redact(); // -> 'JT******423BR'

// Gerar um código para testes
const newPostalTrackCode = PostalTrackCode.generate();
newPostalTrackCode.value; // ex.: 'EA327588725BR'

// Calcular o dígito verificador
PostalTrackCode.checksum('71825242'); // -> '3'`,
  },
  {
    id: 'renavam',
    tag: 'Renavam',
    title: 'RENAVAM',
    details: '',
    href: '/v2/renavam',
    code: `import { Renavam } from 'validation-br/renavam';

// Validar sem lançar exceção
Renavam.isValid('9505984597-6'); // -> true

// Criar a instância (lança exceção se for inválido)
const renavam = new Renavam('9505984597-6');
renavam.value;    // -> '95059845976'
renavam.mask();   // -> '9505984597-6'
renavam.redact(); // -> '******4597-*'

// Gerar um RENAVAM para testes
const newRenavam = Renavam.generate();
newRenavam.mask(); // ex.: '5073562469-7'

// Calcular o dígito verificador
Renavam.checksum('9505984597'); // -> '6'`,
  },
  {
    id: 'phone',
    tag: 'Phone',
    title: 'Telefone',
    details: '',
    href: '/v2/phone',
    code: `import { Phone } from 'validation-br/phone';

// Validar sem lançar exceção
Phone.isValid('(11) 91234-5678'); // -> true

// Criar a instância (lança exceção se for inválido)
const telefone = new Phone('(11) 91234-5678');
telefone.value;    // -> '+5511912345678'
telefone.mask();   // -> '11 912345678'
telefone.redact(); // -> '+55 11 9****-**78'

// Gerar um celular para testes
const newPhone = Phone.generate({ ddd: '11', isMobile: true });
newPhone.mask(); // ex.: '11 975421274'`,
  },
  {
    id: 'cep',
    tag: 'CEP',
    title: 'CEP',
    details: '',
    href: '/v2/cep',
    code: `import { CEP } from 'validation-br/cep';
import { UF } from 'validation-br/uf';

// Validar sem lançar exceção
CEP.isValid('01310-100'); // -> true

// Criar a instância (lança exceção se for inválido)
const cep = new CEP('01310-100');
cep.value;  // -> '01310100'
cep.mask(); // -> '01310-100'

// Gerar um CEP de SP para testes
const newCep = CEP.generate({ uf: UF.SP });
newCep.mask(); // ex.: '05393-595'`,
  },
  {
    id: 'uf',
    tag: 'UF',
    title: 'UF',
    details: '',
    href: '/v2/uf',
    code: `import { UF } from 'validation-br/uf';

// Validar sem lançar exceção
UF.isValid('SP'); // -> true

// Criar a instância (lança exceção se for inválido)
const uf = new UF('SP');
uf.value; // -> 'SP'
uf.name;  // -> 'São Paulo'

// Gerar uma UF para testes
const newUf = UF.generate();
newUf.short; // ex.: 'CE'
newUf.name;  // ex.: 'Ceará'`,
  },
  {
    id: 'pixkey',
    tag: 'PixKey',
    title: 'Chave Pix',
    details: '',
    href: '/v2/pix-key',
    code: `import { PixKey } from 'validation-br/pix-key';

// Validar sem lançar exceção
PixKey.isValid('fulano@exemplo.com'); // -> true

// Criar a instância (lança exceção se for inválido)
const chave = new PixKey('fulano@exemplo.com');
chave.value;    // -> 'fulano@exemplo.com'
chave.type;     // -> 'email'
chave.redact(); // -> 'fu***o@exemplo.com'

// Gerar uma chave aleatória para testes
const newPixKey = PixKey.generate({ type: 'evp' });
newPixKey.value; // ex.: '07488358-2672-4407-80f0-938176995668'`,
  },
  {
    id: 'boleto',
    tag: 'Boleto',
    title: 'Boleto',
    details: '',
    href: '/v2/boleto',
    code: `import { Boleto } from 'validation-br/boleto';

// Validar sem lançar exceção
Boleto.isValid('34198.53241 94297.019419 40804.574073 7 16770000123456'); // -> true

// Criar a instância (lança exceção se for inválido)
const boleto = new Boleto('34198.53241 94297.019419 40804.574073 7 16770000123456');
boleto.toBarcode(); // -> '34197167700001234568532494297019414080457407'
boleto.bank;        // -> '341'
boleto.amount;      // -> 1234.56

// Gerar um boleto para testes
const newBoleto = Boleto.generate({ bank: '341', amount: 150 });
newBoleto.mask(); // ex.: '34194.61524 68998.390782 13362.871124 4 36840000015000'`,
  },
  {
    id: 'caepf',
    tag: 'CAEPF',
    title: 'CAEPF',
    details: '',
    href: '/v2/caepf',
    code: `import { CAEPF } from 'validation-br/caepf';

// Validar sem lançar exceção
CAEPF.isValid('411.422.600/001-01'); // -> true

// Criar a instância (lança exceção se for inválido)
const caepf = new CAEPF('411.422.600/001-01');
caepf.value;    // -> '41142260000101'
caepf.mask();   // -> '411.422.600/001-01'
caepf.redact(); // -> '***.422.600/***-**'

// Gerar um CAEPF para testes
const newCaepf = CAEPF.generate();
newCaepf.mask(); // ex.: '375.246.556/661-30'

// Calcular o dígito verificador
CAEPF.checksum('411422600001'); // -> '01'`,
  },
  {
    id: 'carplate',
    tag: 'CarPlate',
    title: 'Placa de carro',
    details: '',
    href: '/v2/carplate',
    code: `import { CarPlate } from 'validation-br/carplate';

// Validar sem lançar exceção
CarPlate.isValid('ABC-1D23'); // -> true

// Criar a instância (lança exceção se for inválido)
const placa = new CarPlate('ABC-1D23');
placa.value;    // -> 'ABC1D23'
placa.mask();   // -> 'ABC-1D23'
placa.redact(); // -> 'ABC-**23'

// Gerar uma placa Mercosul para testes
const newCarPlate = CarPlate.generate();
newCarPlate.mask(); // ex.: 'HAQ-6R61'`,
  },
  {
    id: 'cib',
    tag: 'CIB',
    title: 'CIB',
    details: '',
    href: '/v2/cib',
    code: `import { CIB } from 'validation-br/cib';

// Validar sem lançar exceção
CIB.isValid('A3N8Z4F-Y'); // -> true

// Criar a instância (lança exceção se for inválido)
const cib = new CIB('A3N8Z4F-Y');
cib.value;    // -> 'A3N8Z4FY'
cib.mask();   // -> 'A3N8Z4F-Y'
cib.redact(); // -> 'A3***4F-*'

// Gerar um CIB para testes
const newCib = CIB.generate();
newCib.mask(); // ex.: '4189458-8'

// Calcular o dígito verificador
CIB.checksum('A3N8Z4F'); // -> 'Y'`,
  },
  {
    id: 'certidao',
    tag: 'Certidao',
    title: 'Certidão',
    details: '',
    href: '/v2/certidao',
    code: `import { Certidao } from 'validation-br/certidao';

// Validar sem lançar exceção
Certidao.isValid('104539015520131000120210000123-21'); // -> true

// Criar a instância (lança exceção se for inválido)
const certidao = new Certidao('104539015520131000120210000123-21');
certidao.mask();   // -> '104539 01 55 2013 1 00012 021 0000123 21'
certidao.redact(); // -> '****** ** ** 2013 * ***** *** ******* **'

// Gerar uma certidão para testes
const newCertidao = Certidao.generate();
newCertidao.mask(); // ex.: '401709 01 55 2026 1 31096 037 6595765 60'

// Calcular o dígito verificador
Certidao.checksum('104539015520131000120210000123'); // -> '21'`,
  },
  {
    id: 'email',
    tag: 'Email',
    title: 'E-mail',
    details: '',
    href: '/v2/email',
    code: `import { Email } from 'validation-br/email';

// Validar sem lançar exceção
Email.isValid('fulano@exemplo.com'); // -> true

// Criar a instância (lança exceção se for inválido)
const email = new Email('fulano@exemplo.com');
email.value;    // -> 'fulano@exemplo.com'
email.redact(); // -> 'fu***o@exemplo.com'

// Gerar um e-mail para testes
const newEmail = Email.generate();
newEmail.value; // ex.: 'ewtsvgsxta@gmail.com'`,
  },
  {
    id: 'uuid',
    tag: 'UUID',
    title: 'UUID',
    details: '',
    href: '/v2/uuid',
    code: `import { UUID } from 'validation-br/uuid';

// Validar sem lançar exceção
UUID.isValid('550e8400-e29b-41d4-a716-446655440000'); // -> true

// Criar a instância (lança exceção se for inválido)
const uuid = new UUID('550e8400-e29b-41d4-a716-446655440000');
uuid.value;    // -> '550e8400e29b41d4a716446655440000'
uuid.redact(); // -> '550e8400-****-****-****-********0000'

// Gerar um UUID v4 para testes
const newUuid = UUID.generate();
newUuid.mask(); // ex.: '26584748-5962-4712-9c3b-464798324882'`,
  },
]
</script>
