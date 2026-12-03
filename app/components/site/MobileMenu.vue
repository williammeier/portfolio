<script setup lang="ts">
import { portfolio, type Locale } from '~/data/portfolio'

const { locale, locales, setLocale } = useI18n()
const copy = computed(() => portfolio[locale.value as Locale] ?? portfolio.en)
const activeSection = useActiveSection(['profile', 'experience', 'work', 'stack', 'contact'])
const dialog = ref<HTMLDialogElement | null>(null)
const open = ref(false)

const show = () => {
  dialog.value?.showModal()
  open.value = true
}

const close = () => {
  dialog.value?.close()
  open.value = false
}

const switchLocale = async (code: string) => {
  await setLocale(code as Locale)
  close()
}

const onDialogClick = (event: MouseEvent) => {
  if (event.target === dialog.value) close()
}
</script>

<template>
  <button
    type="button"
    class="group -mr-2 flex items-center gap-2 rounded-full px-3 py-2 font-mono text-[11px] tracking-[0.2em] text-mist uppercase transition-colors hover:bg-ice/5 hover:text-ice lg:hidden"
    aria-haspopup="dialog"
    aria-controls="mobile-menu"
    :aria-expanded="open"
    @click="show"
  >
    {{ copy.labels.menu }}
    <span class="flex flex-col gap-1" aria-hidden="true">
      <span class="h-px w-4 bg-current transition-transform group-hover:translate-x-0.5" />
      <span class="h-px w-4 bg-current transition-transform group-hover:-translate-x-0.5" />
    </span>
  </button>

  <dialog
    id="mobile-menu"
    ref="dialog"
    class="mobile-menu"
    aria-labelledby="mobile-menu-title"
    aria-describedby="mobile-menu-description"
    @click="onDialogClick"
    @close="open = false"
  >
    <div class="flex min-h-dvh flex-col p-6 sm:p-10">
      <div class="flex items-center justify-between">
        <p id="mobile-menu-title" class="meta-label text-[11px]">{{ copy.labels.menu }}</p>
        <button
          type="button"
          class="rounded-full px-3 py-2 font-mono text-[11px] tracking-[0.2em] text-mist uppercase transition-colors hover:text-ice"
          @click="close"
        >
          {{ copy.labels.close }}
        </button>
      </div>

      <p id="mobile-menu-description" class="sr-only">{{ copy.hero.statement }}</p>

      <nav class="mt-16 flex flex-col gap-2 sm:mt-24">
        <a
          v-for="(item, index) in copy.nav"
          :key="item.href"
          :href="item.href"
          class="group flex items-baseline gap-4 border-b border-line py-4"
          :aria-current="activeSection === item.href ? 'location' : undefined"
          @click="close"
        >
          <span class="font-mono text-[11px] tracking-[0.2em] text-mist/80">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <span
            class="font-display text-5xl leading-none tracking-[-0.03em] transition-colors sm:text-6xl"
            :class="
              activeSection === item.href ? 'text-signal' : 'text-ice group-hover:text-signal'
            "
          >
            {{ item.label }}
          </span>
        </a>
      </nav>

      <div class="mt-auto flex flex-col gap-6 pt-12">
        <div class="flex items-center gap-3" role="group" :aria-label="copy.labels.language">
          <span class="meta-label text-[11px]">{{ copy.labels.language }}</span>
          <button
            v-for="item in locales"
            :key="item.code"
            type="button"
            class="rounded-full px-3 py-2 font-mono text-[11px] tracking-[0.2em] uppercase transition-colors"
            :class="locale === item.code ? 'text-signal' : 'text-mist hover:text-ice'"
            :aria-pressed="locale === item.code"
            @click="switchLocale(item.code)"
          >
            {{ item.code.toUpperCase() }}
          </button>
        </div>
        <a
          :href="`mailto:${copy.contact.email}`"
          class="meta-label py-2 text-[11px] transition-colors hover:text-signal"
        >
          {{ copy.contact.email }}
        </a>
      </div>
    </div>
  </dialog>
</template>
