<script setup lang="ts">
const config = useRuntimeConfig()
const { locale } = useI18n()

useHead(() => ({
  htmlAttrs: { lang: locale.value },
  link: [{ rel: 'icon', type: 'image/x-icon', href: `${config.app.baseURL}favicon.ico` }],
}))
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
