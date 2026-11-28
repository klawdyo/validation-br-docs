<template>
  <section class="hs-section">
    <div class="hs-inner">
      <div v-if="title || $slots.description" class="hs-header">
        <h2 v-if="title" class="hs-title">{{ title }}</h2>
        <p v-if="$slots.description" class="hs-desc"><slot name="description" /></p>
      </div>
      <div class="hs-content">
        <slot />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
defineProps<{
  eyebrow?: string
  title?: string
}>()
</script>

<style scoped>
.hs-section {
  padding: 40px 24px 36px;
}

.hs-inner {
  max-width: 1152px;
  margin: 0 auto;
}

.hs-header {
  margin-bottom: 24px;
}

.hs-title {
  font-size: clamp(22px, 2.6vw, 28px);
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.025em;
  margin: 0;
  color: var(--vp-c-text-1);
  text-wrap: balance;
}

.hs-desc {
  font-size: 15.5px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
  margin: 10px 0 0;
  max-width: 68ch;
}
</style>
