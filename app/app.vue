<script setup lang="ts">
const { app } = useRuntimeConfig()
const { locale } = useI18n()

useHead(() => ({
  htmlAttrs: { lang: locale.value },
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: `${app.baseURL}favicon.svg` },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${app.baseURL}favicon-32x32.png` },
    { rel: 'icon', type: 'image/png', sizes: '16x16', href: `${app.baseURL}favicon-16x16.png` },
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
      href: `${app.baseURL}apple-touch-icon.png`,
    },
  ],
}))
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
