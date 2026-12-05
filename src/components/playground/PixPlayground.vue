<template>
  <div class="pix-playground">
    <div class="pp-tabs" role="tablist">
      <button class="pp-tab" :class="{ active: tab === 'generate' }" role="tab" type="button" :aria-selected="tab === 'generate'" @click="tab = 'generate'">
        Gerador de Pix
      </button>
      <button class="pp-tab" :class="{ active: tab === 'validate' }" role="tab" type="button" :aria-selected="tab === 'validate'" @click="tab = 'validate'">
        Validador de Pix
      </button>
    </div>

    <!-- Geração -->
    <div v-show="tab === 'generate'" class="pp-panel">
      <form class="pp-form" @submit.prevent="handleGenerate">
        <fieldset class="pp-fieldset">
          <legend class="pp-label">Tipo da chave</legend>
          <div class="pp-types">
            <label v-for="option in KEY_TYPES" :key="option.value" class="pp-type" :class="{ active: keyType === option.value }">
              <input v-model="keyType" type="radio" name="pix-key-type" :value="option.value" />
              {{ option.label }}
            </label>
          </div>
        </fieldset>

        <label class="pp-field">
          <span class="pp-label">Chave Pix <code>key</code></span>
          <input v-model="form.key" class="pp-input" type="text" :placeholder="currentType.placeholder" autocomplete="off" />
          <small class="pp-hint">{{ currentType.hint }}</small>
        </label>

        <div class="pp-row">
          <label class="pp-field">
            <span class="pp-label">Nome de quem recebe <code>name</code></span>
            <input v-model="form.name" class="pp-input" type="text" placeholder="Fulano de Tal" maxlength="60" />
            <small class="pp-hint">Até 25 caracteres. Acentos são removidos.</small>
          </label>
          <label class="pp-field">
            <span class="pp-label">Cidade <code>city</code></span>
            <input v-model="form.city" class="pp-input" type="text" placeholder="Brasília" maxlength="40" />
            <small class="pp-hint">Até 15 caracteres.</small>
          </label>
        </div>

        <div class="pp-row">
          <label class="pp-field">
            <span class="pp-label">Valor <code>amount</code> <em>(opcional)</em></span>
            <input :value="form.amount" class="pp-input" type="text" inputmode="numeric" placeholder="R$ 0,00" @input="onAmountInput" />
            <small class="pp-hint">Em branco, quem paga digita o valor.</small>
          </label>
          <label class="pp-field">
            <span class="pp-label">Identificador <code>txId</code> <em>(opcional)</em></span>
            <input v-model="form.txId" class="pp-input" type="text" placeholder="PEDIDO123" maxlength="25" />
            <small class="pp-hint">Até 25 letras e números. Sem ele, usa <code>***</code>.</small>
          </label>
        </div>

        <div class="pp-row">
          <label class="pp-field">
            <span class="pp-label">Descrição <code>description</code> <em>(opcional)</em></span>
            <input v-model="form.description" class="pp-input" type="text" placeholder="Pedido 123" maxlength="40" />
          </label>
          <label class="pp-field">
            <span class="pp-label">CEP <code>zipcode</code> <em>(opcional)</em></span>
            <input :value="form.zipcode" class="pp-input" type="text" inputmode="numeric" placeholder="70000-000" maxlength="9" @input="onZipcodeInput" />
          </label>
        </div>

        <div class="pp-code-preview">
          <span class="pp-code-title">O que a página executa</span>
          <pre class="pp-pre"><code>{{ generateSnippet }}</code></pre>
        </div>

        <div>
          <button class="pp-button" type="submit">Gerar Pix</button>
          <p v-if="error" class="pp-message pp-error" role="alert">{{ error }}</p>
        </div>
      </form>
    </div>

    <!-- Validação -->
    <div v-show="tab === 'validate'" class="pp-panel">
      <label class="pp-field">
        <span class="pp-label">Pix copia e cola</span>
        <textarea v-model="pasted" class="pp-textarea" rows="4" placeholder="Cole aqui um código Pix copia e cola (000201...)" />
      </label>

      <template v-if="validation">
        <template v-if="validation.ok">
          <p class="pp-message pp-success">Código válido</p>
          <dl class="pp-summary">
            <dt>Tipo</dt><dd>{{ validation.parsed.account.url ? 'Dinâmico (URL)' : 'Estático (chave)' }}</dd>
            <template v-if="validation.parsed.account.key"><dt>Chave</dt><dd>{{ validation.parsed.account.key }}</dd></template>
            <template v-if="validation.parsed.account.url"><dt>URL</dt><dd>{{ validation.parsed.account.url }}</dd></template>
            <dt>Recebedor</dt><dd>{{ validation.parsed.name }} — {{ validation.parsed.city }}</dd>
            <dt>Valor</dt><dd>{{ validation.parsed.amount ? `R$ ${validation.parsed.amount}` : 'Quem paga informa' }}</dd>
            <template v-if="validation.parsed.account.description"><dt>Descrição</dt><dd>{{ validation.parsed.account.description }}</dd></template>
            <template v-if="validation.parsed.additional?.txId"><dt>Identificador</dt><dd>{{ validation.parsed.additional.txId }}</dd></template>
            <template v-if="validation.parsed.zipcode"><dt>CEP</dt><dd>{{ validation.parsed.zipcode }}</dd></template>
          </dl>
        </template>
        <template v-else>
          <p class="pp-message pp-error">Código inválido</p>
          <p class="pp-hint">{{ validation.message }}</p>
        </template>
      </template>

      <div class="pp-code-preview">
        <span class="pp-code-title">O que a página executa</span>
        <pre class="pp-pre"><code>{{ validateSnippet }}</code></pre>
      </div>
    </div>

    <!-- Resultado da geração, sobre o formulário -->
    <Teleport to="body">
      <div v-if="code" class="pp-overlay" @click.self="closeResult">
        <div class="pp-dialog" role="dialog" aria-modal="true" aria-labelledby="pp-dialog-title">
          <div class="pp-dialog-head">
            <h3 id="pp-dialog-title" class="pp-dialog-title">Pix gerado</h3>
            <button ref="closeButton" class="pp-close" type="button" aria-label="Fechar" @click="closeResult">×</button>
          </div>

          <img class="pp-qrcode" :src="qrcode" alt="QR code do Pix gerado" width="240" height="240" />
          <a class="pp-link" :href="qrcode" download="pix-qrcode.png">Baixar QR code</a>

          <span class="pp-label">Pix copia e cola <code>pix.value</code></span>
          <textarea class="pp-textarea pp-result-code" :value="code" readonly rows="4" @focus="($event.target as HTMLTextAreaElement).select()" />
          <button class="pp-button" type="button" @click="copy">{{ copied ? 'Copiado!' : 'Copiar código' }}</button>

          <dl class="pp-summary">
            <dt>Recebedor</dt><dd>{{ summary.name }} — {{ summary.city }}</dd>
            <dt>Chave</dt><dd>{{ summary.key }}</dd>
            <dt>Valor</dt><dd>{{ summary.amount }}</dd>
          </dl>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script lang="ts" setup>
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import QRCode from 'qrcode'
import { Pix } from 'validation-br-v2/pix'
import { CPF } from 'validation-br-v2/cpf'
import { CNPJ } from 'validation-br-v2/cnpj'
import { Email } from 'validation-br-v2/email'
import { Phone } from 'validation-br-v2/phone'
import { UUID } from 'validation-br-v2/uuid'

type KeyType = 'cpf' | 'cnpj' | 'email' | 'phone' | 'evp'

/**
 * A pessoa escolhe o tipo da chave. Um texto de 11 dígitos pode ser ao mesmo tempo
 * um CPF e um celular sem +55; passando a instância do tipo certo, a chave nunca é confundida.
 */
const KEY_TYPES: { value: KeyType; label: string; cls: string; sub: string; placeholder: string; hint: string; create: (v: string) => unknown }[] = [
  { value: 'cpf', label: 'CPF', cls: 'CPF', sub: 'cpf', placeholder: '123.456.789-09', hint: 'Com ou sem pontuação.', create: (v) => new CPF(v) },
  { value: 'cnpj', label: 'CNPJ', cls: 'CNPJ', sub: 'cnpj', placeholder: '11.222.333/0001-81', hint: 'Com ou sem pontuação.', create: (v) => new CNPJ(v) },
  { value: 'email', label: 'E-mail', cls: 'Email', sub: 'email', placeholder: 'fulano@exemplo.com', hint: 'O e-mail cadastrado como chave no banco.', create: (v) => new Email(v) },
  { value: 'phone', label: 'Telefone', cls: 'Phone', sub: 'phone', placeholder: '(11) 98765-4321', hint: 'Celular com DDD. O +55 é opcional.', create: (v) => new Phone(v) },
  { value: 'evp', label: 'Chave aleatória', cls: 'UUID', sub: 'uuid', placeholder: '3066362f-020c-4b46-9c1b-4ee3cf8a1bcc', hint: 'A chave aleatória criada pelo banco.', create: (v) => new UUID(v) },
]

const tab = ref<'generate' | 'validate'>('generate')
const keyType = ref<KeyType>('cpf')
const currentType = computed(() => KEY_TYPES.find((type) => type.value === keyType.value)!)

const form = reactive({
  key: '',
  name: '',
  city: '',
  zipcode: '',
  amount: '',
  txId: '',
  description: '',
})

const error = ref('')
const code = ref('')
const qrcode = ref('')
const copied = ref(false)
const closeButton = ref<HTMLButtonElement | null>(null)
const summary = reactive({ name: '', city: '', key: '', amount: '' })

/** Máscara de dinheiro: os dígitos digitados viram centavos (1, 12, 1,23, 12,34, 1.234,56) */
function onAmountInput(event: Event) {
  const input = event.target as HTMLInputElement
  // Até 12 dígitos: o valor no Pix tem no máximo 13 caracteres, contando o ponto
  const digits = input.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 12)
  if (!digits) {
    form.amount = ''
  } else {
    const cents = digits.padStart(3, '0')
    const reais = cents.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
    form.amount = `${reais},${cents.slice(-2)}`
  }
  input.value = form.amount
}

/** Máscara de CEP: 00000-000 */
function onZipcodeInput(event: Event) {
  const input = event.target as HTMLInputElement
  const digits = input.value.replace(/\D/g, '').slice(0, 8)
  form.zipcode = digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits
  input.value = form.zipcode
}

/** Aceita o valor no formato brasileiro (1.234,56) ou com ponto (1234.56) */
function toAmount(text: string): string {
  const value = text.trim().replace(/^R\$\s*/i, '')
  return value.includes(',') ? value.replace(/\./g, '').replace(',', '.') : value
}

/** Texto entre aspas simples, como no código JavaScript */
const quote = (value: string) => `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`

/** O código de Pix.generate() com o que está preenchido no formulário */
const generateSnippet = computed(() => {
  const type = currentType.value
  const lines = [
    `  key: new ${type.cls}(${quote(form.key.trim())}),`,
    `  name: ${quote(form.name)},`,
    `  city: ${quote(form.city)},`,
  ]
  const amount = toAmount(form.amount)
  if (amount) lines.push(`  amount: ${quote(amount)},`)
  if (form.txId.trim()) lines.push(`  txId: ${quote(form.txId.trim())},`)
  if (form.description) lines.push(`  description: ${quote(form.description)},`)
  if (form.zipcode.trim()) lines.push(`  zipcode: ${quote(form.zipcode.trim())},`)

  return [
    `import { Pix } from 'validation-br/pix';`,
    `import { ${type.cls} } from 'validation-br/${type.sub}';`,
    ``,
    `const pix = Pix.generate({`,
    ...lines,
    `});`,
    ``,
    `pix.value; // -> o Pix copia e cola, também usado no QR code`,
  ].join('\n')
})

/** O código de validação com o texto colado */
const validateSnippet = computed(() => {
  const value = pasted.value
  const shown = value.length > 40 ? `${value.slice(0, 20)}...${value.slice(-12)}` : value
  const isValid = value ? Pix.isValid(value) : false
  return [
    `import { Pix } from 'validation-br/pix';`,
    ``,
    `Pix.isValid(${quote(shown)}); // -> ${isValid}`,
    `Pix.parse(${quote(shown)});   // -> ${isValid ? 'os campos do código' : 'lança exceção dizendo qual campo falhou'}`,
  ].join('\n')
})

async function handleGenerate() {
  error.value = ''
  copied.value = false

  let key: unknown
  try {
    key = currentType.value.create(form.key.trim())
  } catch (e) {
    error.value = `${currentType.value.label} inválido: ${(e as Error).message}`
    return
  }

  try {
    const pix = Pix.generate({
      key: key as never,
      name: form.name,
      city: form.city,
      zipcode: form.zipcode.trim() || undefined,
      amount: toAmount(form.amount) || undefined,
      txId: form.txId.trim() || undefined,
      description: form.description,
    })
    const parsed = pix.parse()

    qrcode.value = await QRCode.toDataURL(pix.value, { errorCorrectionLevel: 'M', margin: 2, width: 480 })
    Object.assign(summary, {
      name: parsed.name,
      city: parsed.city,
      key: parsed.account.key,
      amount: parsed.amount ? `R$ ${parsed.amount}` : 'Quem paga informa',
    })
    code.value = pix.value
    await nextTick()
    closeButton.value?.focus()
  } catch (e) {
    error.value = (e as Error).message
  }
}

function closeResult() {
  code.value = ''
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && code.value) closeResult()
}

watch(code, (value) => {
  if (typeof document === 'undefined') return
  if (value) document.addEventListener('keydown', onKeydown)
  else document.removeEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') document.removeEventListener('keydown', onKeydown)
})

async function copy() {
  try {
    await navigator.clipboard.writeText(code.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    error.value = 'Não foi possível copiar. Selecione o código e copie manualmente.'
  }
}

// Mudar o tipo da chave apaga o erro anterior
watch(keyType, () => {
  error.value = ''
})

const pasted = ref('')

const validation = computed(() => {
  const value = pasted.value
  if (!value) return null

  try {
    return { ok: true as const, parsed: Pix.parse(value) }
  } catch (e) {
    // A lib é estrita: avisa quando o problema é só espaço ou quebra de linha nas pontas
    const message = value !== value.trim() && Pix.isValid(value.trim())
      ? 'O código tem espaços ou quebras de linha nas pontas. Remova-os e tente de novo.'
      : (e as Error).message
    return { ok: false as const, message }
  }
})
</script>

<style scoped>
.pix-playground {
  margin: 24px 0 32px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}

.pp-tabs {
  display: flex;
  border-bottom: 1px solid var(--vp-c-divider);
}

.pp-tab {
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

.pp-tab:hover {
  background: var(--vp-c-bg-alt);
}

.pp-tab.active {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-bg);
  box-shadow: inset 0 -2px 0 var(--vp-c-brand-1);
}

.pp-panel {
  padding: 20px;
}

.pp-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.pp-fieldset {
  border: none;
  margin: 0;
  padding: 0;
}

.pp-types {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
}

.pp-type {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg);
  font-size: 14px;
  cursor: pointer;
}

.pp-type.active {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.pp-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 560px) {
  .pp-row {
    grid-template-columns: minmax(0, 1fr);
  }
}

.pp-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pp-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.pp-label em {
  font-weight: 400;
  font-style: normal;
}

/* Nome do campo no generate(), no estilo do `código` do markdown */
.pp-label code,
.pp-hint code {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--vp-c-default-soft);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
}

.pp-input,
.pp-textarea {
  width: 100%;
  padding: 9px 12px;
  font-size: 15px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}

.pp-input:focus,
.pp-textarea:focus {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: -1px;
}

.pp-textarea {
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  resize: vertical;
  word-break: break-all;
}

.pp-hint {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

/* Switch */

/* Código montado ao vivo */

.pp-code-preview {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 4px;
}

.pp-panel > .pp-code-preview {
  margin-top: 16px;
}

.pp-code-title {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--vp-c-text-3);
}

.pp-pre {
  margin: 0;
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--vp-code-block-bg);
  overflow-x: auto;
}

.pp-pre code {
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 1.6;
  color: var(--vp-code-block-color, var(--vp-c-text-1));
  white-space: pre;
}

.pp-button {
  padding: 10px 20px;
  border-radius: 8px;
  border: none;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.pp-button:hover {
  background: var(--vp-c-brand-2);
}

.pp-summary {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 4px 10px;
  margin: 8px 0 0;
  font-size: 13px;
}

.pp-summary dt {
  color: var(--vp-c-text-3);
}

.pp-summary dd {
  margin: 0;
  overflow-wrap: anywhere;
}

.pp-message {
  margin: 10px 0 0;
  font-weight: 600;
}

.pp-success {
  color: var(--vp-c-green-1, #16a34a);
}

.pp-error {
  color: var(--vp-c-red-1, #dc2626);
}

/* Janela do resultado */

.pp-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(0, 0, 0, 0.55);
}

.pp-dialog {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  max-width: 400px;
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
}

.pp-dialog-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.pp-dialog-title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
}

.pp-close {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
}

.pp-close:hover {
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-1);
}

.pp-qrcode {
  align-self: center;
  width: 220px;
  height: 220px;
  border-radius: 8px;
  background: #fff;
}

.pp-link {
  align-self: center;
  font-size: 13px;
}

</style>
