<template>
  <header class="hh-section">
    <div class="hh-inner">
      <div class="hh-copy">
        <div class="hh-meta">
          <span class="hh-pkg">validation-br</span>
          <span class="hh-sep" aria-hidden="true">·</span>
          <a href="/v2/install" class="hh-version">v2.10.0</a>
          <span class="hh-sep" aria-hidden="true">·</span>
          <span class="hh-spec">TypeScript · 0 dependências</span>
        </div>

        <h1 class="hh-title">
          Valide documentos brasileiros sem reinventar a roda.
        </h1>

        <p class="hh-tagline">
          Gere e valide Pix, CPF, CNPJ alfanumérico, CNH, PIS/PASEP, Boleto, Título de Eleitor,
          RENAVAM, processos judiciais e mais — Value Objects imutáveis, ofuscação LGPD,
          dados válidos para testes e zero dependências.
        </p>

        <div class="hh-installer">
          <div class="hh-pm-tabs" role="tablist" aria-label="Gerenciador de pacotes">
            <button
              v-for="pm in packageManagers"
              :key="pm.id"
              type="button"
              role="tab"
              class="hh-pm-tab"
              :class="{ active: activePm === pm.id }"
              :aria-selected="activePm === pm.id"
              @click="activePm = pm.id"
            >
              <span class="hh-pm-icon" aria-hidden="true" v-html="pm.icon" />
              <span>{{ pm.label }}</span>
            </button>
          </div>
          <div class="hh-install-row">
            <code class="hh-cmd">{{ currentCommand }}</code>
            <button
              type="button"
              class="hh-copy-btn"
              :aria-label="copied ? 'Comando copiado' : 'Copiar comando de instalação'"
              @click="copyInstall"
            >
              {{ copied ? 'Copiado' : 'Copiar' }}
            </button>
          </div>
        </div>

        <div class="hh-actions">
          <a href="/v2/install" class="hh-btn hh-btn-primary">
            Começar na v2.10.0
            <span aria-hidden="true">→</span>
          </a>
          <a href="#o-que-valida" class="hh-btn hh-btn-secondary">
            Ver 21 validadores
          </a>
          <a href="/v2/standard-schema" class="hh-btn hh-btn-ghost">
            Standard Schema v1
          </a>
          <a href="/v1" class="hh-legacy">
            v1.6.4 (legacy)
          </a>
        </div>
      </div>

      <div class="hh-crest-col">
        <div class="hh-crest-card">
          <div class="hh-crest-frame">
            <img
              src="/logo-transparent.png"
              alt="Logo oficial da biblioteca validation-br"
              class="hh-logo"
              width="264"
              height="264"
              fetchpriority="high"
            />
          </div>

          <dl class="hh-ledger">
            <div class="hh-ledger-item">
              <dt>Documentos</dt>
              <dd>21</dd>
            </div>
            <div class="hh-ledger-item">
              <dt>Exemplos de integração</dt>
              <dd>16</dd>
            </div>
            <div class="hh-ledger-item">
              <dt>Cobertura</dt>
              <dd>100%</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </header>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'

type PmId = 'npm' | 'yarn' | 'pnpm'

interface PackageManager {
  id: PmId
  label: string
  command: string
  icon: string
}

const packageManagers: PackageManager[] = [
  {
    id: 'npm',
    label: 'npm',
    command: 'npm install validation-br',
    icon: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none"><rect width="16" height="16" rx="2" fill="#CB3837"/><path d="M3 3h10v10H9.5V5.5h-2V13H3V3z" fill="#fff"/></svg>',
  },
  {
    id: 'yarn',
    label: 'yarn',
    command: 'yarn add validation-br',
    icon: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none"><circle cx="8" cy="8" r="7" fill="#2C8EBB"/><path d="M5.2 10.8c1.2-.2 2.4-1.2 2.9-2.5.4-1 .2-2.2-.3-3 .9.4 1.6 1.2 1.8 2.2.5-.3 1.1-.4 1.6-.2-.6.6-1 1.3-1.1 2.2.4.3.8.7 1.1 1.2-.8-.1-1.6-.3-2.3-.7-.9.6-2.1 1-3.7.8z" fill="#fff"/></svg>',
  },
  {
    id: 'pnpm',
    label: 'pnpm',
    command: 'pnpm add validation-br',
    icon: '<svg viewBox="0 0 16 16" width="14" height="14" fill="none"><rect x="1" y="1" width="4" height="4" fill="#F9AD00"/><rect x="6" y="1" width="4" height="4" fill="#F9AD00"/><rect x="11" y="1" width="4" height="4" fill="#F9AD00"/><rect x="11" y="6" width="4" height="4" fill="#F9AD00"/><rect x="6" y="6" width="4" height="4" fill="#4E4E4E"/><rect x="6" y="11" width="4" height="4" fill="#4E4E4E"/><rect x="1" y="11" width="4" height="4" fill="#4E4E4E"/><rect x="11" y="11" width="4" height="4" fill="#4E4E4E"/></svg>',
  },
]

const activePm = ref<PmId>('npm')
const currentCommand = computed(
  () => packageManagers.find((pm) => pm.id === activePm.value)?.command ?? packageManagers[0].command
)

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copyInstall() {
  try {
    await navigator.clipboard.writeText(currentCommand.value)
    copied.value = true
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    copied.value = false
  }
}
</script>

<style scoped>
.hh-section {
  padding: 52px 24px 44px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  overflow-x: clip;
}

.hh-inner {
  max-width: 1152px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(280px, 0.85fr);
  gap: 56px;
  align-items: center;
}

.hh-copy,
.hh-crest-col {
  min-width: 0;
}

.hh-meta {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  color: var(--vp-c-text-2);
  margin-bottom: 18px;
}

.hh-pkg {
  font-weight: 700;
  color: var(--vbr-emerald, #007a3d);
}

.hh-version {
  font-weight: 600;
  color: var(--vbr-gold);
  background: var(--vbr-gold-soft);
  border: 1px solid var(--vbr-gold-border);
  padding: 1px 8px;
  border-radius: 5px;
  text-decoration: none;
}

.hh-version:hover {
  text-decoration: underline;
}

.hh-sep {
  color: var(--vp-c-text-3);
}

.hh-title {
  margin: 0 0 18px;
  font-size: clamp(34px, 4.4vw, 52px);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.035em;
  color: var(--vp-c-text-1);
  text-wrap: balance;
}

.hh-tagline {
  margin: 0 0 26px;
  font-size: 16.5px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  max-width: 60ch;
}

/* Bloco de instalação com abas npm / yarn / pnpm */
.hh-installer {
  margin-bottom: 24px;
  max-width: 440px;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}

.hh-pm-tabs {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 0 8px;
  background: var(--vp-c-bg-alt);
  border-bottom: 1px solid var(--vp-c-divider);
}

.hh-pm-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 12px;
  border: none;
  border-bottom: 2px solid transparent;
  margin-bottom: -1px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-base);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.hh-pm-tab:hover {
  color: var(--vp-c-text-1);
}

.hh-pm-tab.active {
  color: var(--vp-c-text-1);
  border-bottom-color: var(--vp-c-brand-1);
}

.hh-pm-icon {
  display: inline-flex;
  align-items: center;
}

.hh-install-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 11px 12px 11px 16px;
  background: var(--vp-c-bg);
}

.hh-cmd {
  font-family: var(--vp-font-family-mono);
  font-size: 13.5px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  white-space: nowrap;
  overflow-x: auto;
  background: transparent !important;
  padding: 0 !important;
}

.hh-copy-btn {
  flex-shrink: 0;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-base);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.hh-copy-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.hh-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.hh-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 11px 20px;
  border-radius: 8px;
  font-size: 14.5px;
  font-weight: 700;
  text-decoration: none !important;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.hh-btn-primary {
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text) !important;
  border: 1px solid transparent;
}

.hh-btn-primary:hover {
  background: var(--vp-button-brand-hover-bg);
  color: var(--vp-button-brand-text) !important;
}

.hh-btn-secondary {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1) !important;
  border: 1px solid var(--vp-c-divider);
}

.hh-btn-secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
}

.hh-btn-ghost {
  background: transparent;
  color: var(--vp-c-text-1) !important;
  border: 1px solid var(--vp-c-divider);
}

.hh-btn-ghost:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1) !important;
}

.hh-legacy {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--vp-c-text-3);
  text-decoration: none;
  padding: 6px 4px;
}

.hh-legacy:hover {
  color: var(--vp-c-text-1);
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* Destaque da logo oficial (PNG transparente sobre a superfície do card) */
.hh-crest-col {
  display: flex;
  justify-content: center;
}

.hh-crest-card {
  width: 100%;
  max-width: 340px;
  border-radius: 16px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  overflow: hidden;
  box-shadow: 0 20px 44px -28px rgba(15, 26, 20, 0.22);
}

.dark .hh-crest-card {
  box-shadow: 0 24px 48px -28px rgba(0, 0, 0, 0.7);
}

.hh-crest-frame {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px;
  background: var(--vp-c-bg);
  border-bottom: 1px solid var(--vp-c-divider);
}

.hh-logo {
  width: 100%;
  max-width: 248px;
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: contain;
  display: block;
  border: none !important;
  padding: 0 !important;
  background: transparent !important;
  border-radius: 0 !important;
}

.hh-ledger {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: var(--vp-c-bg-soft);
}

.hh-ledger-item {
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: 2px;
  padding: 14px 8px;
  text-align: center;
}

.hh-ledger-item + .hh-ledger-item {
  border-left: 1px solid var(--vp-c-divider);
}

.hh-ledger-item dt {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.hh-ledger-item dd {
  margin: 0;
  font-family: var(--vp-font-family-mono);
  font-size: 18px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

@media (max-width: 900px) {
  .hh-section {
    padding: 36px 24px 36px;
  }

  .hh-inner {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .hh-crest-col {
    order: -1;
    justify-content: flex-start;
  }

  .hh-crest-card {
    max-width: 100%;
    display: grid;
    grid-template-columns: 148px 1fr;
    align-items: stretch;
  }

  .hh-crest-frame {
    padding: 16px;
    border-bottom: none;
    border-right: 1px solid var(--vp-c-divider);
  }

  .hh-logo {
    max-width: 116px;
  }

  .hh-ledger {
    grid-template-columns: repeat(3, 1fr);
    align-content: center;
  }
}

@media (max-width: 540px) {
  .hh-section {
    padding: 28px 20px 32px;
  }

  .hh-title {
    font-size: 32px;
  }

  .hh-tagline {
    font-size: 15.5px;
    max-width: 100%;
  }

  .hh-installer {
    max-width: 100%;
  }

  .hh-crest-card {
    grid-template-columns: 1fr;
    max-width: 100%;
  }

  .hh-crest-frame {
    border-right: none;
    border-bottom: 1px solid var(--vp-c-divider);
    padding: 20px;
  }

  .hh-logo {
    max-width: 180px;
  }
}
</style>
