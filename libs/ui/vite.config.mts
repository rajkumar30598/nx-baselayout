/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import * as path from 'path';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/libs/ui',
  plugins: [
    react(),
    dts({
      entryRoot: 'src',
      tsconfigPath: path.join(import.meta.dirname, 'tsconfig.lib.json'),
    }),
  ],
  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [],
  // },
  // Configuration for building your library.
  // See: https://vite.dev/guide/build.html#library-mode
  build: {
    outDir: './dist',
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true,
    },
    lib: {
      // Multiple entry points, each a separate chunk: the component barrel, the
      // icons facade (`@org/ui/icons`, a thin re-export of Lucide), and the theme
      // runtime (`@org/ui/theme` — semantic tokens, theme registry, CSS generator).
      entry: {
        index: 'src/index.ts',
        icons: 'src/icons/index.ts',
        theme: 'src/theme/index.ts',
        'design-tokens': 'src/design-tokens/index.ts',
      },
      name: '@org/ui',
      // Change this to the formats you want to support.
      // Don't forget to update your package.json as well.
      formats: ['es' as const],
    },
    rolldownOptions: {
      // Keep runtime deps external so the lib stays lean and resolves them
      // from the consumer (avoids duplicate React / bundling icon sets).
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        '@radix-ui/react-slot',
        'class-variance-authority',
        'clsx',
        'tailwind-merge',
        'lucide-react',
        'tslib',
        '@org/utils',
        '@org/types/constants',
      ],
      output: {
        // The component entries are interactive; mark them a client boundary so
        // Next.js Server Components can import them directly. The `theme` and
        // `design-tokens` entries are exempt: they're server-safe (theme registry,
        // no-flash script, CSS generator, raw token values) and are called during
        // server prerender — stamping "use client" on them, or on a chunk they
        // import, would make them unusable on the server.
        banner: (chunk) =>
          chunk.name === 'theme' || chunk.name === 'design-tokens'
            ? ''
            : '"use client";',
      },
    },
  },
  test: {
    name: '@org/ui',
    watch: false,
    globals: true,
    environment: 'jsdom',
    include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory: './test-output/vitest/coverage',
      provider: 'v8' as const,
    },
  },
}));
