import { defineConfig, presetWind3 } from 'unocss'

export default defineConfig({
  presets: [presetWind3()],
  theme: {
    colors: {
      brand: {
        DEFAULT: '#00a8cc',
        dark: '#007791',
      },
      accent: {
        DEFAULT: '#ffb700',
        dark: '#cc9200',
      },
    },
    fontFamily: {
      sans: '"Source Sans Pro", system-ui, sans-serif',
    },
  },
})
