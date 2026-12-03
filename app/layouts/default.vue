<script setup lang="ts">
import { portfolio, type Locale } from '~/data/portfolio'

const { locale } = useI18n()
const copy = computed(() => portfolio[locale.value as Locale] ?? portfolio.en)
</script>

<template>
  <div id="top" class="relative min-h-screen overflow-x-clip bg-void text-ice">
    <div class="atmosphere" aria-hidden="true" />

    <a href="#main-content" class="skip-link">{{ copy.labels.skip }}</a>

    <SiteHeader />

    <main id="main-content" class="relative z-10">
      <slot />
    </main>

    <SiteFooter />
  </div>
</template>
