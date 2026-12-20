import { defineConfig } from 'vite';

/**
 * Prevent Vite from bundling duplicate copies of Three's ../libs/draco/* files
 * into dist/assets/draco_* (1.31 MB raw wasted), because every DRACOLoader call
 * explicitly serves /draco/* from public/draco/ via setDecoderPath('/draco/').
 */
function deduplicateThreeDracoPlugin() {
  return {
    name: 'deduplicate-three-draco',
    enforce: 'pre',
    transform(code, id) {
      const norm = id.replace(/\\/g, '/');
      if (!norm.endsWith('/three/examples/jsm/loaders/DRACOLoader.js')) return null;
      const rewritten = code
        .replace(
          /new URL\(\s*['"]\.\.\/libs\/draco\/draco_decoder\.wasm['"]\s*,\s*import\.meta\.url\s*\)\.toString\(\)/g,
          "'/draco/draco_decoder.wasm'"
        )
        .replace(
          /new URL\(\s*['"]\.\.\/libs\/draco\/draco_wasm_wrapper\.js['"]\s*,\s*import\.meta\.url\s*\)\.toString\(\)/g,
          "'/draco/draco_wasm_wrapper.js'"
        )
        .replace(
          /new URL\(\s*['"]\.\.\/libs\/draco\/draco_decoder\.js['"]\s*,\s*import\.meta\.url\s*\)\.toString\(\)/g,
          "'/draco/draco_decoder.js'"
        )
        .replace(
          /new URL\(\s*['"]\.\.\/libs\/draco\/gltf\/draco_wasm_wrapper\.js['"]\s*,\s*import\.meta\.url\s*\)\.toString\(\)/g,
          "'/draco/draco_wasm_wrapper.js'"
        )
        .replace(
          /new URL\(\s*['"]\.\.\/libs\/draco\/gltf\/draco_decoder\.wasm['"]\s*,\s*import\.meta\.url\s*\)\.toString\(\)/g,
          "'/draco/draco_decoder.wasm'"
        );
      return { code: rewritten, map: null };
    }
  };
}

export default defineConfig({
  plugins: [deduplicateThreeDracoPlugin()],
  build: {
    target: 'es2020',
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    cssCodeSplit: true,
    chunkSizeWarningLimit: 1200,
    modulePreload: {
      resolveDependencies(filename, deps) {
        // Keep the initial index.html pre-launch shell ultra-thin (< 30 kB br):
        // never emit eager <link rel="modulepreload"> tags for deferred 3D simulation chunks.
        return deps.filter(
          (dep) =>
            !dep.includes('three-') &&
            !dep.includes('core-') &&
            !dep.includes('fidelity-') &&
            !dep.includes('engine-') &&
            !dep.includes('postprocessing-') &&
            !dep.includes('main-')
        );
      }
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, '/');
          if (norm.includes('vite/preload-helper')) return 'boot-profiler';
          if (
            norm.includes('/node_modules/three/examples/jsm/postprocessing/') ||
            norm.includes('/node_modules/three/examples/jsm/shaders/')
          ) {
            return 'postprocessing';
          }
          if (norm.includes('/node_modules/three/')) return 'three';
          if (norm.includes('/src/systems/deviceProfiler.js')) return 'boot-profiler';
          if (norm.includes('/src/engine/')) return 'engine';
          if (norm.includes('/src/data/fidelity/')) return 'fidelity-data';
          if (norm.includes('/src/graphics/textFit.js')) return 'text-utils';
          if (norm.includes('/src/graphics/fidelity/')) return 'fidelity-graphics';
          if (norm.includes('/src/world/fidelity/pov-')) return 'fidelity-world-pov';
          if (norm.includes('/src/world/fidelity/')) return 'fidelity-world';
          if (norm.includes('/src/world/mallArchitecture.js')) return 'core-arch';
          if (norm.includes('/src/graphics/proceduralTextures.js')) return 'core-tex';
          if (
            norm.includes('/src/data/') ||
            norm.includes('/src/graphics/') ||
            norm.includes('/src/systems/') ||
            norm.includes('/src/world/')
          ) {
            return 'core-world';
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
