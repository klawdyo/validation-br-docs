<template>
  <div class="ah-band">
    <div class="ah-text">
      <div class="ah-badge">Receita Federal · 2026</div>
      <h2 class="ah-title">{{ title }}</h2>
      <p class="ah-desc"><slot /></p>
      <a v-if="linkHref" :href="linkHref" class="ah-link">
        {{ linkText }} <span aria-hidden="true">→</span>
      </a>
    </div>
    <div class="ah-code">
      <CodeWindow :code="code" title="validation-br/cnpj" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import CodeWindow from './CodeWindow.vue'

defineProps<{
  eyebrow?: string
  title: string
  code: string
  linkText?: string
  linkHref?: string
}>()
</script>

<style scoped>
.ah-band {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  padding: 44px;
  border-radius: 14px;
  color: #e2e8f0;
  background: var(--vbr-ink-band, #0d1b38);
  border: 1px solid var(--vbr-ink-band-border, rgba(96, 165, 250, 0.28));
}

.ah-text,
.ah-code {
  min-width: 0;
}

.ah-badge {
  display: inline-block;
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 600;
  color: #e0b354;
  background: rgba(224, 179, 84, 0.12);
  border: 1px solid rgba(224, 179, 84, 0.3);
  padding: 3px 10px;
  border-radius: 6px;
  margin-bottom: 16px;
}

.ah-title {
  font-size: clamp(22px, 2.5vw, 28px);
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.025em;
  margin: 0 0 14px;
  color: #ffffff;
  text-wrap: balance;
}

.ah-desc {
  font-size: 15px;
  line-height: 1.7;
  color: #cbd5e1;
  margin: 0 0 22px;
}

.ah-desc :deep(a) {
  color: #e0b354;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.ah-desc :deep(code) {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  padding: 2px 6px;
}

.ah-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
  color: #091711 !important;
  text-decoration: none !important;
  padding: 10px 18px;
  border-radius: 8px;
  background: #34d399;
  transition: background 0.15s ease;
}

.ah-link:hover {
  background: #6ee7b7;
  color: #091711 !important;
}

.ah-code :deep(.cw-window) {
  border-color: rgba(148, 163, 184, 0.2);
  background: rgba(7, 13, 28, 0.72);
}

.ah-code :deep(.cw-titlebar) {
  background: rgba(7, 13, 28, 0.9);
  border-color: rgba(148, 163, 184, 0.16);
}

.ah-code :deep(.cw-title) {
  color: #94a3b8;
}

.ah-code :deep(.cw-copy) {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.16);
  color: #d6e4dc;
}

.ah-code :deep(.cw-copy:hover) {
  border-color: #34d399;
  color: #34d399;
}

.ah-code :deep(.cw-code) {
  color: #e6f0ea;
}

.ah-code :deep(.tok-comment) { color: #7f9a8c; }
.ah-code :deep(.tok-keyword) { color: #34d399; }
.ah-code :deep(.tok-string) { color: #e0b354; }
.ah-code :deep(.tok-boolean) { color: #fbbf24; }
.ah-code :deep(.tok-class) { color: #7dd3fc; }
.ah-code :deep(.tok-prop) { color: #a7f3d0; }

@media (max-width: 860px) {
  .ah-band {
    grid-template-columns: 1fr;
    padding: 32px 24px;
  }
}

@media (max-width: 640px) {
  .ah-band {
    margin-inline: -24px;
    border-radius: 0;
    border-inline: none;
    padding: 28px 20px;
  }

  .ah-link {
    display: flex;
    width: fit-content;
  }
}
</style>
