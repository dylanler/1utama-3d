import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: 'es2020',
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    cssCodeSplit: true,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, '/');
          if (norm.includes('/node_modules/three/examples/jsm/') && (norm.includes('SMAA') || norm.includes('ShaderPass'))) {
            return 'postprocessing-smaa';
          }
          if (
            norm.includes('/node_modules/three/examples/jsm/postprocessing/') ||
            norm.includes('/node_modules/three/examples/jsm/shaders/')
          ) {
            return 'postprocessing';
          }
          if (norm.includes('/node_modules/three/')) return 'three';
          if (norm.includes('/src/data/fidelity/')) return 'fidelity-data';
          if (norm.includes('/src/graphics/fidelity/')) return 'fidelity-graphics';
          if (norm.includes('/src/world/fidelity/')) return 'fidelity-world';
          if (
            norm.includes('/src/data/') ||
            norm.includes('/src/graphics/') ||
            norm.includes('/src/systems/') ||
            norm.includes('/src/world/')
          ) {
            return 'core';
          }
          return undefined;
        }
      }
    }
  },
  server: {
    port: 5173,
    strictPort: false
  }
});
