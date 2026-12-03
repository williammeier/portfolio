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
      'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.98]',
      variant === 'primary'
        ? 'bg-ice text-void hover:bg-signal'
        : 'border border-line bg-transparent text-ice hover:border-signal hover:text-signal',
    ]"
  >
    <slot />
  </Primitive>
</template>
