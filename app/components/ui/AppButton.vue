<script setup lang="ts">
import { Primitive } from 'reka-ui'

withDefaults(
  defineProps<{
    as?: string
    variant?: 'primary' | 'secondary'
  }>(),
  {
    as: 'button',
    variant: 'primary',
  },
)
</script>

<template>
  <Primitive
    :as="as"
    :class="[
      'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors',
      variant === 'primary'
        ? 'bg-ink text-paper hover:bg-ink/85'
        : 'border border-line bg-transparent text-ink hover:border-accent-strong hover:text-accent-strong',
    ]"
  >
    <slot />
  </Primitive>
</template>
