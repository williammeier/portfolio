<script setup lang="ts">
import type { Project } from '~/data/portfolio'

const props = defineProps<{
  project: Project
  reverse?: boolean
  liveLabel: string
  sourceLabel: string
}>()

const config = useRuntimeConfig()
const href = computed(() => props.project.liveUrl ?? props.project.codeUrl ?? '#')
const imageSrc = computed(() => {
  const base = config.app.baseURL || '/'
  return `${base}${props.project.image.replace(/^\//, '')}`
})
</script>

<template>
  <article
    class="group grid gap-8 border-t border-line py-12 lg:grid-cols-2 lg:items-center lg:gap-16"
  >
    <div class="order-2" :class="reverse ? 'lg:order-2' : 'lg:order-1'">
      <div class="meta-label flex items-center gap-3">
        <span class="text-signal">{{ project.index }}</span>
        <span class="h-px w-6 bg-line" aria-hidden="true" />
        <span>{{ project.kind }}</span>
      </div>

      <h3
        class="mt-6 font-display text-4xl leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
      >
        {{ project.title }}
      </h3>

      <p class="mt-5 max-w-lg text-base leading-relaxed text-mist">
        {{ project.description }}
      </p>

      <ul class="mt-6 flex flex-wrap gap-2">
        <li v-for="tech in project.stack" :key="tech" class="tag">{{ tech }}</li>
      </ul>

      <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          v-if="project.liveUrl"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="link-arrow"
        >
          {{ liveLabel }} <span aria-hidden="true">↗</span>
        </a>
        <a
          v-if="project.codeUrl"
          :href="project.codeUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="link-arrow"
        >
          {{ sourceLabel }} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>

    <a
      :href="href"
      target="_blank"
      rel="noopener noreferrer"
      class="order-1 block overflow-hidden rounded-card border border-line bg-deep"
      :class="reverse ? 'lg:order-1' : 'lg:order-2'"
    >
      <div class="flex items-center gap-1.5 border-b border-line px-4 py-3" aria-hidden="true">
        <span class="size-1.5 rounded-full bg-ice/20" />
        <span class="size-1.5 rounded-full bg-ice/20" />
        <span class="size-1.5 rounded-full bg-ice/20" />
      </div>
      <img
        :src="imageSrc"
        :alt="project.imageAlt"
        :width="project.imageWidth"
        :height="project.imageHeight"
        loading="lazy"
        decoding="async"
        class="block h-auto w-full transition-opacity duration-500 ease-out group-hover:opacity-90"
      />
    </a>
  </article>
</template>
