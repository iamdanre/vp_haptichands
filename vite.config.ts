import { defineConfig } from "vite-plus";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  plugins: [vue(), tailwindcss()],
  build: {
    target: "esnext",
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        passes: 2,
      },
      format: {
        comments: false,
      },
    },
    cssMinify: true,
    outDir: "dist",
    assetsInlineLimit: 0,
  },
  fmt: {},
  lint: { options: { typeAware: true, typeCheck: true } },
});
