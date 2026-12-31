import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';import {viteSingleFile} from 'vite-plugin-singlefile';
export default defineConfig({build:{assetsInlineLimit:1e8},plugins:[react(),viteSingleFile()]});
