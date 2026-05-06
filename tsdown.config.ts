import { defineConfig } from 'tsdown';

export default defineConfig({
    entry: ['src/index.ts', 'src/utils/index.ts'],
    format: ['esm', 'cjs'],
    css: {
        transformer: 'postcss',
        modules: {
            generateScopedName: 'rm-[hash:base64:8]',
        },
    },
});
