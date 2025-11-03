<template>
  <UApp>
    <UContainer>
      <UHeader>
        <template #title>{{ title }}</template>
        <template #right>
          <UColorModeSwitch />
        </template>
      </UHeader>
      <UMain>
        <NuxtLayout>
          <NuxtPage />
        </NuxtLayout>
      </UMain>
    </UContainer>
  </UApp>
</template>
<script
  lang="ts"
  setup
>
const title = 'Todo List';
const description = 'A minimal todo list application';

useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' },
  ],
  htmlAttrs: {
    lang: 'en',
  },
});

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
});
</script>
