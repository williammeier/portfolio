<script setup lang="ts">
import { portfolio, type Locale } from '~/data/portfolio'

const { locale } = useI18n()
const copy = computed(() => portfolio[locale.value as Locale] ?? portfolio.en)
</script>

<template>
  <footer class="relative z-10 border-t border-line">
    <div class="shell flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
      <p class="meta-label">{{ copy.footer.rights }}</p>

      <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
        <a href="#top" class="meta-label inline-flex py-2 transition-colors hover:text-ice">
          {{ copy.footer.backToTop }} <span aria-hidden="true">↑</span>
        </a>
        <p class="meta-label text-mist/80">{{ copy.footer.builtWith }}</p>
      </div>
    </div>
  </footer>
</template>
