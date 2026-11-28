<template>
  <div class="hc-wrap">
    <CodeWindow :code="code" title="exemplo.ts — 3 modos de uso" />
  </div>
</template>

<script lang="ts" setup>
import CodeWindow from './CodeWindow.vue'

defineProps<{
  code: string
}>()
</script>

<style scoped>
.hc-wrap {
  width: 100%;
}
</style>
