<script setup lang="ts">
const { locale, setLocale } = useI18n()
const colorMode = useColorMode()

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

const toggleLocale = async () => {
  await setLocale(locale.value === 'en' ? 'pt' : 'en')
}
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#main-content"
      class="sr-only z-50 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
    >
      Skip to content
    </a>

    <header class="border-b border-line">
      <div class="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-5">
        <NuxtLink to="/" class="font-display text-xl tracking-tight">
          {{ $t('site.name') }}
        </NuxtLink>

        <div class="flex items-center gap-2 text-sm">
          <button
            type="button"
            class="rounded-full border border-line px-4 py-2 font-mono text-xs tracking-widest uppercase transition-colors hover:border-accent-strong hover:text-accent-strong"
            @click="toggleTheme"
          >
            {{ colorMode.value === 'dark' ? 'Light' : 'Dark' }}
          </button>
          <button
            type="button"
            class="rounded-full border border-line px-4 py-2 font-mono text-xs tracking-widest uppercase transition-colors hover:border-accent-strong hover:text-accent-strong"
            @click="toggleLocale"
          >
            {{ locale === 'en' ? 'PT' : 'EN' }}
          </button>
        </div>
      </div>
    </header>

    <main id="main-content" class="flex-1">
      <slot />
    </main>

    <footer class="border-t border-line">
      <div
        class="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between"
      >
        <p>{{ $t('site.name') }} · {{ $t('site.role') }}</p>
        <p class="font-mono text-xs tracking-widest uppercase">Nuxt 4.7 · Tailwind 4 · Reka UI</p>
      </div>
    </footer>
  </div>
</template>
