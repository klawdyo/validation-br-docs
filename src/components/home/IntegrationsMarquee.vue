<template>
  <div class="im-wrap">
    <div class="im-viewport" aria-label="Bibliotecas de validação compatíveis">
      <div class="im-track">
        <a
          v-for="(lib, idx) in trackItems"
          :key="`${lib.slug}-${idx}`"
          :href="`/v2/integrations/${lib.slug}`"
          class="im-item"
          :title="`Ver integração com ${lib.name}`"
          :aria-hidden="idx >= libraries.length ? 'true' : undefined"
          :tabindex="idx >= libraries.length ? -1 : undefined"
        >
          <span class="im-thumb">
            <img
              :src="`/logos/${lib.slug}.png`"
              :alt="lib.name"
              class="im-logo"
              width="80"
              height="60"
              loading="lazy"
              decoding="async"
            />
          </span>
          <span class="im-name">{{ lib.name }}</span>
        </a>
      </div>
    </div>

    <div class="im-footer">
      <a href="/v2/integrations/" class="im-all">
        Ver todas as 16 integrações <span aria-hidden="true">→</span>
      </a>
      <a href="/v2/standard-schema/" class="im-secondary">
        Ou use via Standard Schema v1 <span aria-hidden="true">→</span>
      </a>
    </div>
  </div>
</template>

<script lang="ts" setup>
interface IntegrationLib {
  name: string
  slug: string
}

const libraries: IntegrationLib[] = [
  { name: 'Zod', slug: 'zod' },
  { name: 'Valibot', slug: 'valibot' },
  { name: 'ArkType', slug: 'arktype' },
  { name: 'TypeBox', slug: 'typebox' },
  { name: 'AJV', slug: 'ajv' },
  { name: 'Superstruct', slug: 'superstruct' },
  { name: 'Effect Schema', slug: 'effect-schema' },
  { name: 'VineJS', slug: 'vinejs' },
  { name: 'TanStack Form', slug: 'tanstack-form' },
  { name: 'Vest', slug: 'vest' },
  { name: 'VeeValidate', slug: 'vee-validate' },
  { name: 'Joi', slug: 'joi' },
  { name: 'Yup', slug: 'yup' },
  { name: 'Class-Validator', slug: 'class-validator' },
  { name: 'Indicative', slug: 'indicative' },
  { name: 'Vuelidate', slug: 'vuelidate' },
]

const trackItems = [...libraries, ...libraries]
</script>

<style scoped>
.im-wrap {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.im-viewport {
  position: relative;
  overflow: hidden;
  padding: 6px 0;
  mask-image: linear-gradient(to right, transparent, #000 7%, #000 93%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, #000 7%, #000 93%, transparent);
}

.im-track {
  display: flex;
  align-items: stretch;
  gap: 14px;
  width: max-content;
  animation: im-marquee 48s linear infinite;
}

.im-viewport:hover .im-track {
  animation-play-state: paused;
}

@keyframes im-marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

.im-item {
  display: flex;
  flex-direction: column;
  width: 132px;
  height: 132px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.im-item:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 8px 18px -12px rgba(29, 78, 216, 0.35);
}

.im-thumb {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 75%;
  background: #ffffff;
  overflow: hidden;
}

.im-logo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border: none !important;
  padding: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
}

.im-name {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 25%;
  padding: 0 8px;
  border-top: 1px solid var(--vp-c-divider);
  letter-spacing: -0.01em;
  text-align: center;
}

.im-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
}

.im-all {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.im-all:hover {
  text-decoration: underline;
}

.im-secondary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.im-secondary:hover {
  color: var(--vp-c-text-1);
  text-decoration: underline;
}

@media (prefers-reduced-motion: reduce) {
  .im-viewport {
    mask-image: none;
    -webkit-mask-image: none;
  }

  .im-track {
    animation: none;
    flex-wrap: wrap;
    width: auto;
  }

  .im-item[aria-hidden='true'] {
    display: none;
  }
}
</style>
