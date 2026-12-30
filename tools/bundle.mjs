// One file for a script tag: dist/lunetta.js exposes window.Lunetta and registers <lunetta-frame>.
import { build } from 'esbuild';
const { name: packageName, version: packageVersion } = JSON.parse((await import('node:fs')).readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const banner = { js: `/*! ${packageName} v${packageVersion} | MIT License | https://akshittiwari.cv */` };

await build({ banner, legalComments: 'none',
  stdin: { contents: "export * from './src/index.js'; export * from './src/behaviors.js'; export * from './src/element.js';", resolveDir: '.' },
  bundle: true, minify: true, format: 'iife', globalName: 'Lunetta', target: 'es2019', outfile: 'dist/lunetta.js',
});
await build({ banner, legalComments: 'none', entryPoints: ['src/element.js'], bundle: true, minify: true, format: 'esm', target: 'es2019', outfile: 'dist/element.js' });
console.log('bundled');
