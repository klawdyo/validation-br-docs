<template>
  <section class="hc-section" aria-label="Principais recursos da validation-br">
    <div class="hc-inner">
      <div class="hc-grid">
        <a
          v-for="item in items"
          :key="item.title"
          :href="item.link"
          class="hc-cell"
        >
          <div class="hc-cell-top">
            <span class="hc-icon" aria-hidden="true" v-html="item.svg" />
            <span class="hc-arrow" aria-hidden="true">→</span>
          </div>
          <h3 class="hc-title">{{ item.title }}</h3>
          <p class="hc-details" v-html="item.details" />
        </a>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
interface Capability {
  title: string
  /** Aceita HTML: use <code> para destacar nomes de código */
  details: string
  link: string
  svg: string
}

const icon = (paths: string) =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`

const items: Capability[] = [
  {
    title: 'Gere e valide Pix',
    details: 'Crie o Pix Copia e Cola e o QR Code de um Pix estático com <code>Pix.generate()</code>, e valide ou leia qualquer código com <code>Pix.isValid()</code> e <code>Pix.parse()</code>.',
    link: '/v2/pix',
    svg: icon('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3z"/><path d="M20 14v.01"/><path d="M14 20h.01"/><path d="M17 20h4v-3"/>'),
  },
  {
    title: 'CNPJ alfanumérico',
    details: 'A primeira biblioteca do Brasil a implementar o novo formato de CNPJ com letras e números (2026). Gere com <code>CNPJ.generate({ alphanumeric: true })</code>.',
    link: '/v2/cnpj',
    svg: icon('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h4"/><path d="M7 13h10"/><path d="M15 9h2"/>'),
  },
  {
    title: 'Value Objects imutáveis',
    details: 'Cada documento é uma classe que valida no construtor e guarda o valor limpo em <code>.value</code>, com <code>.mask()</code> e <code>.redact()</code>.',
    link: '/v2/value-object',
    svg: icon('<path d="M12 2l8 4.5v11L12 22l-8-4.5v-11L12 2z"/><path d="M12 12l8-4.5"/><path d="M12 12v10"/><path d="M12 12L4 7.5"/>'),
  },
  {
    title: 'Ofuscação LGPD',
    details: 'Oculte parte do número com <code>.redact()</code> em todos os 21 documentos, para logs, telas e relatórios.',
    link: '/v2/redact',
    svg: icon('<path d="M12 3l7 3v5c0 5-3.2 8.7-7 10-3.8-1.3-7-5-7-10V6l7-3z"/><path d="M9.5 12l1.8 1.8L15 10"/>'),
  },
  {
    title: 'Dados válidos para testes',
    details: 'Gere CPF, CNPJ, CNH, boleto e os outros documentos com <code>CPF.generate()</code>, prontos para seeds e testes automatizados.',
    link: '/v2/generate',
    svg: icon('<path d="M9 3h6"/><path d="M10 3v5.5L5.5 18a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 8.5V3"/><path d="M8.5 14h7"/>'),
  },
  {
    title: '100% TypeScript',
    details: 'Tipagem completa, sem pacote <code>@types</code> separado e sem nenhuma dependência.',
    link: '/v2/install',
    svg: icon('<polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/><line x1="14" y1="5" x2="10" y2="19"/>'),
  },
  {
    title: '100% de cobertura de testes',
    details: 'Validação, dígitos verificadores, máscaras, ofuscação e casos de borda cobertos por testes automatizados.',
    link: '/v2/install',
    svg: icon('<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.3 2.3 4.8-5.3"/>'),
  },
  {
    title: 'Standard Schema (v1)',
    details: 'Schemas prontos em <code>validation-br/standard-schema</code> para TanStack Form, tRPC, Hono, React Hook Form e VeeValidate, sem adapters.',
    link: '/v2/standard-schema',
    svg: icon('<path d="M12 3v18"/><path d="M5 8l7-5 7 5"/><path d="M5 16l7 5 7-5"/>'),
  },
  {
    title: 'Exemplos de integração',
    details: 'A lib não depende de nenhuma outra. Veja exemplos de uso com Zod, Valibot, Yup, Joi, AJV, VineJS e mais, usando <code>isCPF</code> ou <code>CPF.isValid()</code>.',
    link: '/v2/integrations',
    svg: icon('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6h7"/><path d="M6 8.5v7"/><path d="M18 8.5v7"/><path d="M8.5 18h7"/>'),
  },
]
</script>

<style scoped>
.hc-section {
  padding: 0 24px 16px;
}

.hc-inner {
  max-width: 1152px;
  margin: 0 auto;
}

/* Grade arquitetônica com filetes compartilhados de 1px */
.hc-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-divider);
  gap: 1px;
  margin-top: 32px;
}

.hc-cell {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 22px 20px;
  background: var(--vp-c-bg);
  text-decoration: none;
  color: inherit;
  transition: background-color 0.15s ease;
}

.hc-cell:hover {
  background: var(--vp-c-bg-soft);
}

.hc-cell-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.hc-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--vp-c-brand-1);
}

.hc-arrow {
  font-size: 14px;
  color: var(--vp-c-text-3);
  transition: transform 0.15s ease, color 0.15s ease;
}

.hc-cell:hover .hc-arrow {
  color: var(--vp-c-brand-1);
  transform: translateX(3px);
}

.hc-title {
  margin: 0;
  font-size: 15.5px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
}

.hc-details {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

/* Código citado no texto do card, no estilo do `código` do markdown */
.hc-details :deep(code) {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px;
  overflow-wrap: anywhere;
}

@media (max-width: 960px) {
  .hc-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .hc-grid {
    grid-template-columns: 1fr;
  }
}
</style>
