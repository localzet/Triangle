import { createResolver } from '@nuxt/kit'

const { resolve } = createResolver(import.meta.url)

export default defineNuxtConfig({
  srcDir: '.',
  $meta: {
    name: '@localzet/triangle-layer',
  },
  css: [resolve('./assets/css/main.css')],
  modules: ['@shuriken-ui/nuxt', '@cssninja/nuxt-toaster'],
})
