// One file for a script tag: dist/lunetta.js exposes window.Lunetta and registers <lunetta-frame>.
import { build } from 'esbuild';
const banner = { js: '/*! lunetta | MIT License | Akshit Tiwari (https://akshittiwari.cv) */' };

await build({ banner,
  stdin: { contents: "export * from './src/index.js'; export * from './src/behaviors.js'; export * from './src/element.js';", resolveDir: '.' },
  bundle: true, minify: true, format: 'iife', globalName: 'Lunetta', target: 'es2019', outfile: 'dist/lunetta.js',
});
await build({ banner, entryPoints: ['src/element.js'], bundle: true, minify: true, format: 'esm', target: 'es2019', outfile: 'dist/element.js' });
console.log('bundled');
