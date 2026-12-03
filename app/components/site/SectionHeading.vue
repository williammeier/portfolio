<script setup lang="ts">
defineProps<{
  index: string
  label: string
  title: string
  emphasis: string
  description?: string
}>()
</script>

<template>
  <div class="border-t border-line pt-5">
    <div class="meta-label flex items-center gap-3">
      <span class="text-signal">{{ index }}</span>
      <span class="h-px w-6 bg-line" aria-hidden="true" />
      <span>{{ label }}</span>
    </div>

    <h2 class="mt-8 max-w-5xl font-display text-section leading-[0.92] tracking-[-0.035em]">
      {{ title }} <em class="text-ice/75">{{ emphasis }}</em>
    </h2>

    <p v-if="description" class="mt-6 max-w-xl text-base leading-relaxed text-mist">
      {{ description }}
    </p>
  </div>
</template>
