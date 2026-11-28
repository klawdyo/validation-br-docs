import { DefaultTheme } from 'vitepress';

export const sideBar: DefaultTheme.SidebarItem[] = [
  { text: 'Home', link: '/' },
  { text: 'Instalação', link: '/v2/install' },
  { text: 'Standard Schema (v1)', link: '/v2/standard-schema/' },
  { text: 'Migrando da 1.x', link: '/v2/migration' },

  {
    text: 'Conceitos & Recursos',
    items: [
      { text: 'Value Objects imutáveis', link: '/v2/value-object' },
      { text: 'Ofuscação LGPD (.redact())', link: '/v2/redact' },
      { text: 'Dados fake (.fake())', link: '/v2/fake' },
      { text: 'Classe Base', link: '/v2/base' },
    ],
  },

  {
    text: 'Documentos principais',
    items: [
      { text: 'CPF', link: '/v2/cpf' },
      { text: 'CNPJ', link: '/v2/cnpj' },
      { text: 'CNH', link: '/v2/cnh' },
      { text: 'Placa (CarPlate)', link: '/v2/carplate' },
      { text: 'PIS / PASEP', link: '/v2/pis-pasep' },
      { text: 'NUP17', link: '/v2/nup17' },
      { text: 'Processo Judicial', link: '/v2/judicial-process' },
      { text: 'RENAVAM', link: '/v2/renavam' },
      { text: 'Título de Eleitor', link: '/v2/tituloEleitor' },
      { text: 'Cód. Rastreamento Postal', link: '/v2/postal-track-code' },
      { text: 'Boleto', link: '/v2/boleto' },
      { text: 'CAEPF', link: '/v2/caepf' },
      { text: 'CEP', link: '/v2/cep' },
      { text: 'Certidão', link: '/v2/certidao' },
      { text: 'CBI Sinter', link: '/v2/cbi_sinter' },
      { text: 'Chave Pix', link: '/v2/pix-key' },
      { text: 'Pix Copia e Cola', link: '/v2/pix-copy-paste' },
    ],
  },

  {
    text: 'Validações auxiliares',
    items: [
      { text: 'E-mail', link: '/v2/email' },
      { text: 'Telefone', link: '/v2/phone' },
      { text: 'UUID', link: '/v2/uuid' },
      { text: 'UF', link: '/v2/uf' },
    ],
  },

  {
    text: 'Integrações',
    items: [
      { text: 'Todas as integrações', link: '/v2/integrations/' },
      { text: 'Zod', link: '/v2/integrations/zod' },
      { text: 'Valibot', link: '/v2/integrations/valibot' },
      { text: 'ArkType', link: '/v2/integrations/arktype' },
      { text: 'TypeBox', link: '/v2/integrations/typebox' },
      { text: 'AJV', link: '/v2/integrations/ajv' },
      { text: 'Superstruct', link: '/v2/integrations/superstruct' },
      { text: 'Effect Schema', link: '/v2/integrations/effect-schema' },
      { text: 'VineJS', link: '/v2/integrations/vinejs' },
      { text: 'TanStack Form', link: '/v2/integrations/tanstack-form' },
      { text: 'Vest', link: '/v2/integrations/vest' },
      { text: 'VeeValidate', link: '/v2/integrations/vee-validate' },
      { text: 'Joi', link: '/v2/integrations/joi' },
      { text: 'Yup', link: '/v2/integrations/yup' },
      { text: 'Class Validator', link: '/v2/integrations/class-validator' },
      { text: 'Indicative', link: '/v2/integrations/indicative' },
      { text: 'Vuelidate', link: '/v2/integrations/vuelidate' },
    ],
  },
];
