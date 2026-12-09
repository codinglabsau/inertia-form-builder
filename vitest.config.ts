import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'url'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/__tests__/*.spec.ts'],
    typecheck: {
      enabled: true,
      checker: 'vue-tsc',
      tsconfig: './tsconfig.vitest.json',
      include: ['src/**/__tests__/*.test-d.ts'],
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
