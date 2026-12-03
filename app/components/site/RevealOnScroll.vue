<script setup lang="ts">
withDefaults(
  defineProps<{
    as?: string
    delay?: number
  }>(),
  {
    as: 'div',
    delay: 0,
  },
)

const root = ref<HTMLElement | null>(null)
const armed = ref(false)
const visible = ref(false)
let observer: IntersectionObserver | undefined

onMounted(() => {
  if (!root.value) return

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    visible.value = true
    return
  }

  if (root.value.getBoundingClientRect().top < window.innerHeight * 0.95) {
    visible.value = true
    return
  }

  armed.value = true
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        visible.value = true
        observer?.disconnect()
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
  )
  observer.observe(root.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <component
    :is="as"
    ref="root"
    :class="['reveal', { 'is-visible': visible || !armed }]"
    :style="{ transitionDelay: `${delay}ms` }"
  >
    <slot />
  </component>
</template>
