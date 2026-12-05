<template>
  <div class="doc-playground">
    <div class="dp-tabs" role="tablist">
      <button
        class="dp-tab"
        :class="{ active: tab === 'generate' }"
        role="tab"
        :aria-selected="tab === 'generate'"
        @click="tab = 'generate'"
      >
        {{ props.generateTabLabel || props.generateLabel }}
      </button>
      <button
        class="dp-tab"
        :class="{ active: tab === 'validate' }"
        role="tab"
        :aria-selected="tab === 'validate'"
        @click="tab = 'validate'"
      >
        {{ props.validateTabLabel }}
      </button>
    </div>

    <div class="dp-panel">
      <div v-show="tab === 'generate'" class="dp-generate">
        <p v-if="props.generateDescription" class="dp-description">{{ props.generateDescription }}</p>

        <div class="dp-result-row">
          <output class="dp-result" aria-live="polite">{{ generated }}</output>
          <button
            class="dp-icon-button"
            type="button"
            :title="copied ? 'Copiado' : 'Copiar'"
            :aria-label="copied ? 'Copiado' : 'Copiar'"
            @click="handleCopy"
          >
            <svg v-if="!copied" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <svg v-else viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </button>
        </div>

        <p v-if="generateError" class="dp-message dp-error">{{ generateError }}</p>

        <div v-if="props.fields?.length" class="dp-fields">
          <p v-if="props.fieldsDescription" class="dp-fields-description">{{ props.fieldsDescription }}</p>
          <label v-for="field in props.fields" :key="field.key" class="dp-field">
            <span class="dp-field-label">
              {{ field.label }}
              <code v-if="field.code">{{ field.code }}</code>
            </span>
            <select
              v-if="field.type === 'select'"
              v-model="fieldValues[field.key]"
              class="dp-input"
              @change="handleGenerate"
            >
              <option v-for="option in field.options" :key="option.value" :value="option.value">
                {{ option.label }}
              </option>
            </select>
            <input
              v-else
              v-model="fieldValues[field.key]"
              :type="field.type ?? 'text'"
              class="dp-input"
              :placeholder="field.placeholder ?? 'Aleatório'"
              @change="handleGenerate"
            />
          </label>
        </div>

        <div v-if="props.secondaryOptionLabel || props.showMaskOption" class="dp-options">
          <div v-if="props.secondaryOptionLabel" class="dp-option">
            <button
              type="button"
              role="switch"
              class="dp-switch"
              :class="{ on: secondaryOption }"
              :aria-checked="secondaryOption"
              :aria-label="props.secondaryOptionLabel"
              @click="toggle(secondaryOption, (v) => (secondaryOption = v))"
            >
              <span class="dp-switch-thumb" />
            </button>
            <span class="dp-option-text" @click="toggle(secondaryOption, (v) => (secondaryOption = v))">
              <span class="dp-option-label">{{ props.secondaryOptionLabel }}</span>
              <span v-if="props.secondaryOptionDescription" class="dp-option-description">{{ props.secondaryOptionDescription }}</span>
            </span>
          </div>

          <div v-if="props.showMaskOption" class="dp-option">
            <button
              type="button"
              role="switch"
              class="dp-switch"
              :class="{ on: withMask }"
              :aria-checked="withMask"
              aria-label="Com máscara"
              @click="toggle(withMask, (v) => (withMask = v))"
            >
              <span class="dp-switch-thumb" />
            </button>
            <span class="dp-option-text" @click="toggle(withMask, (v) => (withMask = v))">
              <span class="dp-option-label">Com máscara</span>
              <span class="dp-option-description">Mostra o número formatado, com pontos e traços.</span>
            </span>
          </div>
        </div>

        <button class="dp-button" type="button" @click="handleGenerate">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
            <polyline points="21 3 21 9 15 9" />
          </svg>
          {{ props.generateLabel }}
        </button>

        <template v-if="generatedDetails.length">
          <span class="dp-details-title">{{ props.detailsTitle }} <code v-if="props.detailsCode">{{ props.detailsCode }}</code></span>
          <dl class="dp-details">
            <div v-for="item in generatedDetails" :key="item.label" class="dp-detail">
              <dt>{{ item.label }}</dt>
              <dd><code>{{ item.value }}</code></dd>
            </div>
          </dl>
        </template>
      </div>

      <div v-show="tab === 'validate'" class="dp-validate">
        <p v-if="props.validateDescription" class="dp-description">{{ props.validateDescription }}</p>
        <input
          v-model="inputValue"
          type="text"
          class="dp-input"
          :placeholder="props.placeholder"
        />
        <template v-if="inputValue">
          <p v-if="isValid" class="dp-message dp-success">{{ props.validLabel }}</p>
          <p v-else class="dp-message dp-error">{{ props.invalidLabel }}</p>
          <dl v-if="isValid && validatedDetails.length" class="dp-details">
            <div v-for="item in validatedDetails" :key="item.label" class="dp-detail">
              <dt>{{ item.label }}</dt>
              <dd><code>{{ item.value }}</code></dd>
            </div>
          </dl>
        </template>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, reactive } from 'vue'

interface PlaygroundField {
  key: string
  label: string
  /** Nome da opção na lib, mostrado ao lado do rótulo (ex.: tipoLivro) */
  code?: string
  type?: 'select' | 'text' | 'number' | 'date'
  options?: { value: string; label: string }[]
  placeholder?: string
  default?: string
}

interface PlaygroundDetail {
  label: string
  value: string
}

const props = withDefaults(
  defineProps<{
    placeholder?: string
    validLabel?: string
    invalidLabel?: string
    /** Texto do botão que gera um novo valor */
    generateLabel?: string
    /** Texto da aba do gerador (ex.: "Gerador de CPF"). Sem ele, usa o generateLabel */
    generateTabLabel?: string
    /** Texto da aba do validador (ex.: "Validador de CPF") */
    validateTabLabel?: string
    /** Frase curta acima do resultado gerado */
    generateDescription?: string
    /** Frase curta acima do campo de validação */
    validateDescription?: string
    showMaskOption?: boolean
    secondaryOptionLabel?: string
    secondaryOptionDescription?: string
    /** Estado inicial do switch da opção secundária */
    secondaryOptionDefault?: boolean
    /** Campos que o usuário pode preencher para gerar. Vazio = aleatório */
    fields?: PlaygroundField[]
    /** Frase curta acima dos campos */
    fieldsDescription?: string
    /** Partes do valor (o resultado do parse()), mostradas abaixo do valor gerado ou validado */
    details?: (value: string) => PlaygroundDetail[]
    /** Título da lista de partes e o método da lib que a produz (ex.: parse()) */
    detailsTitle?: string
    detailsCode?: string
    validate: (value: string) => boolean
    generate: (withMask: boolean, secondaryOption: boolean, fields: Record<string, string>) => string
  }>(),
  {
    placeholder: 'Digite um valor para validar',
    validLabel: 'Válido',
    invalidLabel: 'Inválido',
    generateLabel: 'Gerar exemplo',
    validateTabLabel: 'Validar',
    showMaskOption: true,
    detailsTitle: 'Partes do valor gerado',
    detailsCode: 'parse()',
  }
)

const tab = ref<'validate' | 'generate'>('generate')
const inputValue = ref('')
const withMask = ref(true)
const secondaryOption = ref(props.secondaryOptionDefault ?? false)
const fieldValues = reactive<Record<string, string>>(
  Object.fromEntries((props.fields ?? []).map((field) => [field.key, field.default ?? '']))
)
const generated = ref('')
const generateError = ref('')
const copied = ref(false)

const isValid = computed(() => {
  try {
    return props.validate(inputValue.value)
  } catch {
    return false
  }
})

function getDetails(value: string): PlaygroundDetail[] {
  if (!props.details || !value) return []
  try {
    return props.details(value)
  } catch {
    return []
  }
}

const generatedDetails = computed(() => getDetails(generated.value))
const validatedDetails = computed(() => (isValid.value ? getDetails(inputValue.value) : []))

function handleGenerate() {
  try {
    generated.value = props.generate(withMask.value, secondaryOption.value, { ...fieldValues })
    generateError.value = ''
  } catch (error) {
    // Dado preenchido inválido (ex.: banco com letras): mostra o motivo e mantém o último valor
    generateError.value = error instanceof Error ? error.message : String(error)
  }
  copied.value = false
}

function toggle(current: boolean, set: (value: boolean) => void) {
  set(!current)
  handleGenerate()
}

async function handleCopy() {
  try {
    await navigator.clipboard.writeText(generated.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {
    // Sem acesso à área de transferência: o valor continua visível para copiar à mão
  }
}

handleGenerate()
</script>

<style scoped>
.doc-playground {
  margin: 24px 0 32px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}

.dp-tabs {
  display: flex;
  border-bottom: 1px solid var(--vp-c-divider);
}

.dp-tab {
  flex: 1;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 600;
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--vp-c-text-2);
  transition: background 0.15s, color 0.15s;
}

.dp-tab:hover {
  background: var(--vp-c-bg-alt);
}

.dp-tab.active {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-bg);
  box-shadow: inset 0 -2px 0 var(--vp-c-brand-1);
}

.dp-panel {
  padding: 20px;
}

.dp-description {
  margin: 0 0 12px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

/* Gerador */

.dp-result-row {
  display: flex;
  align-items: stretch;
  gap: 8px;
}

.dp-result {
  flex: 1;
  min-width: 0;
  padding: 12px 16px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  font-family: var(--vp-font-family-mono);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.02em;
  overflow-wrap: anywhere;
}

.dp-icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  flex-shrink: 0;
  padding: 0;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}

.dp-icon-button:hover {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}

.dp-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}

.dp-option {
  display: flex;
  align-items: center;
  gap: 12px;
}

.dp-option-text {
  display: flex;
  flex-direction: column;
  cursor: pointer;
  user-select: none;
}

.dp-option-label {
  font-size: 15px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.dp-option-description {
  font-size: 13px;
  color: var(--vp-c-text-2);
}

/* Partes do valor (parse) */

.dp-details-title {
  display: block;
  margin-top: 20px;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.dp-details-title code {
  margin-left: 4px;
  font-size: 12px;
  font-weight: 400;
}

.dp-details {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 8px;
  margin: 12px 0 0;
}

.dp-detail {
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  min-width: 0;
}

.dp-detail dt {
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.dp-detail dd {
  margin: 2px 0 0;
  overflow-wrap: anywhere;
}

.dp-detail code {
  font-size: 13px;
}

/* Campos para gerar */

.dp-fields {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
  margin-top: 16px;
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
}

.dp-fields-description {
  grid-column: 1 / -1;
  margin: 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.dp-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.dp-field-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.dp-field-label code {
  margin-left: 4px;
  font-size: 12px;
  font-weight: 400;
}

.dp-field .dp-input {
  padding: 8px 10px;
  font-size: 14px;
}

/* Switch */

.dp-switch {
  position: relative;
  flex-shrink: 0;
  width: 44px;
  height: 24px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-default-soft);
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}

.dp-switch.on {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}

.dp-switch:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.dp-switch-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  transition: transform 0.2s;
}

.dp-switch.on .dp-switch-thumb {
  transform: translateX(20px);
}

.dp-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 16px;
  padding: 10px 20px;
  border-radius: 8px;
  border: none;
  background: var(--vp-c-brand-1);
  color: white;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s;
}

.dp-button:hover {
  background: var(--vp-c-brand-2);
}

/* Validador */

.dp-input {
  width: 100%;
  padding: 10px 14px;
  font-size: 15px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}

.dp-message {
  margin-top: 10px;
  font-weight: 600;
}

.dp-success {
  color: #16a34a;
}

.dp-error {
  color: #dc2626;
}

@media (prefers-reduced-motion: reduce) {
  .dp-switch,
  .dp-switch-thumb {
    transition: none;
  }
}
</style>
