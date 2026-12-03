<script setup lang="ts">
import { portfolio, type Locale } from '~/data/portfolio'

const { locale, locales, setLocale } = useI18n()
const localePath = useLocalePath()
const copy = computed(() => portfolio[locale.value as Locale] ?? portfolio.en)
const activeSection = useActiveSection(['profile', 'experience', 'work', 'stack', 'contact'])

const switchLocale = async (code: string) => {
  await setLocale(code as Locale)
}
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-40 border-b border-line/50 bg-void/60 backdrop-blur-xl">
    <div class="shell flex h-[72px] items-center justify-between gap-6">
      <NuxtLink
        :to="localePath('/')"
        class="group flex items-center gap-3"
        aria-label="WM — William Meier"
      >
        <span
          class="grid size-8 place-items-center border border-line/80 font-mono text-[10px] tracking-[0.18em] text-ice transition-colors group-hover:border-signal group-hover:text-signal"
        >
          WM
        </span>
        <span
          class="hidden font-mono text-[10px] tracking-[0.28em] text-mist uppercase transition-colors group-hover:text-ice sm:block"
        >
          William Meier
        </span>
      </NuxtLink>

      <nav class="hidden items-center gap-7 lg:flex">
        <a
          v-for="(item, index) in copy.nav"
          :key="item.href"
          :href="item.href"
          class="group flex items-center gap-2 py-2 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors"
          :class="activeSection === item.href ? 'text-ice' : 'text-mist hover:text-ice'"
          :aria-current="activeSection === item.href ? 'location' : undefined"
        >
          <span
            class="transition-colors"
            :class="
              activeSection === item.href ? 'text-signal' : 'text-mist/80 group-hover:text-signal'
            "
          >
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          {{ item.label }}
        </a>
      </nav>

      <div class="flex items-center gap-4">
        <div
          class="flex items-center gap-1 font-mono text-[10px] tracking-[0.2em] uppercase"
          :aria-label="copy.labels.language"
        >
          <template v-for="(item, index) in locales" :key="item.code">
            <span v-if="index > 0" class="text-mist/30" aria-hidden="true">/</span>
            <button
              type="button"
              class="px-2 py-2 transition-colors"
              :class="locale === item.code ? 'text-ice' : 'text-mist hover:text-ice'"
              :aria-pressed="locale === item.code"
              @click="switchLocale(item.code)"
            >
              {{ item.code.toUpperCase() }}
            </button>
          </template>
        </div>

        <SiteMobileMenu />
      </div>
    </div>
  </header>
</template>
