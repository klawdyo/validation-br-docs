<template>
  <div class="bl-list" :class="{ 'bl-home': compact }">
    <article v-for="post in visiblePosts" :key="post.url" class="bl-card">
      <a v-if="post.cover" :href="post.url" class="bl-cover-link">
        <img
          :src="post.cover"
          :alt="post.title"
          class="bl-cover"
          loading="lazy"
          decoding="async"
        />
      </a>
      <div class="bl-body">
        <div class="bl-meta">
          <time class="bl-date">{{ post.date.string }}</time>
          <div v-if="post.tags.length" class="bl-tags">
            <span v-for="tag in post.tags" :key="tag" class="bl-tag">#{{ tag }}</span>
          </div>
        </div>
        <h3 class="bl-title">
          <a :href="post.url">{{ post.title }}</a>
        </h3>
        <p v-if="post.description" class="bl-desc">{{ post.description }}</p>
        <a :href="post.url" class="bl-read">
          Ler artigo <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>

    <div v-if="compact" class="bl-footer">
      <a href="/blog/" class="bl-all">
        Ver todas as postagens no blog <span aria-hidden="true">→</span>
      </a>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { data as posts } from '../../blog/posts.data'

const props = defineProps<{
  limit?: number
  compact?: boolean
}>()

const visiblePosts = computed(() =>
  props.limit ? posts.slice(0, props.limit) : posts
)
</script>

<style scoped>
.bl-list {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.bl-card {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 22px;
  border-radius: 14px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.bl-home .bl-card {
  display: grid;
  grid-template-columns: minmax(280px, 440px) 1fr;
  gap: 28px;
  align-items: center;
}

.bl-card:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 10px 20px -14px rgba(29, 78, 216, 0.3);
}

.bl-cover-link {
  display: block;
  border-radius: 10px;
  overflow: hidden;
  background: #071318;
  border: 1px solid var(--vp-c-divider);
}

.bl-cover {
  width: 100%;
  height: auto;
  object-fit: contain;
  display: block;
  border: none !important;
  padding: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
}

.bl-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.bl-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.bl-date {
  font-weight: 600;
}

.bl-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.bl-tag {
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}

.bl-title {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.3;
}

.bl-title a {
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.bl-title a:hover {
  color: var(--vp-c-brand-1);
}

.bl-desc {
  margin: 0;
  font-size: 15px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.bl-read {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  font-size: 14px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  width: fit-content;
}

.bl-read:hover {
  text-decoration: underline;
}

.bl-footer {
  display: flex;
  justify-content: flex-start;
}

.bl-all {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.bl-all:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .bl-home .bl-card {
    display: flex;
    flex-direction: column;
    gap: 18px;
    padding: 16px;
  }

  .bl-card {
    gap: 16px;
    padding: 16px;
  }

  .bl-title {
    font-size: 19px;
  }
}
</style>
