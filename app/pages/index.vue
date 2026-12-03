<template>
  <section class="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
    <p class="font-mono text-xs tracking-[0.2em] text-accent-strong uppercase">
      {{ $t('home.eyebrow') }}
    </p>

    <h1 class="mt-6 max-w-3xl font-display text-5xl leading-[0.95] tracking-tight sm:text-7xl">
      {{ $t('home.title') }}
    </h1>

    <p class="mt-8 max-w-xl text-lg leading-relaxed text-muted">
      {{ $t('home.description') }}
    </p>

    <div class="mt-10 flex flex-wrap gap-3">
      <UiAppButton
        as="a"
        href="https://github.com/williammeier"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
      </UiAppButton>
      <UiAppButton as="a" variant="secondary" href="mailto:william.meier@outlook.com">
        Email
      </UiAppButton>
    </div>

    <div class="mt-20 grid gap-4 border-t border-line pt-10 sm:grid-cols-3">
      <div class="rounded-card border border-line bg-surface p-5">
        <p class="font-mono text-[10px] tracking-widest text-muted uppercase">Framework</p>
        <p class="mt-2 text-lg font-semibold">Nuxt 4.7</p>
      </div>
      <div class="rounded-card border border-line bg-surface p-5">
        <p class="font-mono text-[10px] tracking-widest text-muted uppercase">Styling</p>
        <p class="mt-2 text-lg font-semibold">Tailwind CSS 4</p>
      </div>
      <div class="rounded-card border border-line bg-surface p-5">
        <p class="font-mono text-[10px] tracking-widest text-muted uppercase">Primitives</p>
        <p class="mt-2 text-lg font-semibold">Reka UI</p>
      </div>
    </div>
  </section>
</template>
