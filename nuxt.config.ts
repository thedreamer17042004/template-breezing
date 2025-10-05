// https://nuxt.com/docs/api/configuration/nuxt-config

import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  alias: { '#widgets': join(__dirname, 'widgets') },
  extends: [
    ".extend/breezing-public-v2",
  ], 
  runtimeConfig: {
    siteConfigPath: join(__dirname, 'config/site-config.yml'),
    siteDataPath: join(__dirname, 'config/site-data.yml'),
  },
  components: false,
})