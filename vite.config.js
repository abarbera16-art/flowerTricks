import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = fileURLToPath(new URL('.', import.meta.url));

function copyRelativeSrcAssetsPlugin() {
  return {
    name: 'copy-relative-src-assets',
    closeBundle() {
      const srcMedia = resolve(rootDir, 'src/media');
      const distMedia = resolve(rootDir, 'dist/src/media');
      if (existsSync(srcMedia)) {
        cpSync(srcMedia, distMedia, { recursive: true });
      }

      const srcMediaJs = resolve(rootDir, 'src/js/media.js');
      const distMediaJsDir = resolve(rootDir, 'dist/src/js');
      if (existsSync(srcMediaJs)) {
        mkdirSync(distMediaJsDir, { recursive: true });
        cpSync(srcMediaJs, resolve(distMediaJsDir, 'media.js'));
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), copyRelativeSrcAssetsPlugin()],
  build: {
    emptyOutDir: true,
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        quietDeps: true,
        silenceDeprecations: [
          'import',
          'global-builtin',
          'color-functions',
          'if-function',
        ],
      },
    },
  },
});
