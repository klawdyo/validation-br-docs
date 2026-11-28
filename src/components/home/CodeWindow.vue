<template>
  <div class="cw-window">
    <div class="cw-titlebar">
      <span class="cw-title">{{ title || 'TypeScript' }}</span>
      <button
        type="button"
        class="cw-copy"
        :aria-label="copied ? 'Código copiado' : 'Copiar código'"
        @click="copyCode"
      >
        {{ copied ? 'Copiado' : 'Copiar' }}
      </button>
    </div>
    <pre class="cw-pre"><code class="cw-code" v-html="highlighted" /></pre>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'

const props = defineProps<{
  code: string
  title?: string
}>()

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    copied.value = false
  }
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function highlightLine(rawLine: string) {
  const line = escapeHtml(rawLine)

  const commentMatch = line.match(/^(\s*)(\/\/.*)$/)
  if (commentMatch) {
    return `${commentMatch[1]}<span class="tok-comment">${commentMatch[2]}</span>`
  }

  const trailingCommentMatch = line.match(/^(.*?)(\/\/.*)$/)
  const codePart = trailingCommentMatch ? trailingCommentMatch[1] : line
  const commentPart = trailingCommentMatch ? trailingCommentMatch[2] : ''

  let out = codePart
    .replace(/(&#39;|'|")([^'"]*?)\1/g, (_m, q, inner) => `<span class="tok-string">${q}${inner}${q}</span>`)
    .replace(/\b(import|from|const|new|return|function|export)\b/g, '<span class="tok-keyword">$1</span>')
    .replace(/\b(true|false|null|undefined)\b/g, '<span class="tok-boolean">$1</span>')
    .replace(/\b([A-Z][a-zA-Z0-9]*)\b(?=\()/g, '<span class="tok-class">$1</span>')
    .replace(/\.([a-zA-Z_][a-zA-Z0-9_]*)\b(?=\s*[;.(]|$)/g, '.<span class="tok-prop">$1</span>')

  if (commentPart) {
    out += `<span class="tok-comment">${commentPart}</span>`
  }

  return out
}

const highlighted = computed(() =>
  props.code
    .split('\n')
    .map(highlightLine)
    .join('\n')
)
</script>

<style scoped>
.cw-window {
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}

.cw-titlebar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
}

.cw-title {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
}

.cw-copy {
  padding: 2px 9px;
  border-radius: 5px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-base);
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.cw-copy:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cw-pre {
  margin: 0;
  padding: 18px 20px;
  overflow-x: auto;
}

.cw-code {
  font-family: var(--vp-font-family-mono);
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--vp-c-text-1);
  white-space: pre;
}

.cw-code :deep(.tok-comment) { color: var(--vp-c-text-3); font-style: italic; }
.cw-code :deep(.tok-keyword) { color: #0f6b4a; font-weight: 600; }
.cw-code :deep(.tok-string) { color: #9a6700; }
.cw-code :deep(.tok-boolean) { color: #b45309; font-weight: 600; }
.cw-code :deep(.tok-class) { color: #1d4ed8; font-weight: 600; }
.cw-code :deep(.tok-prop) { color: #0369a1; }

.dark .cw-code :deep(.tok-keyword) { color: #34d399; }
.dark .cw-code :deep(.tok-string) { color: #e0b354; }
.dark .cw-code :deep(.tok-boolean) { color: #fbbf24; }
.dark .cw-code :deep(.tok-class) { color: #7dd3fc; }
.dark .cw-code :deep(.tok-prop) { color: #a7f3d0; }
</style>
