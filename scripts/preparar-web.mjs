// Pone el número de versión en index.html y version.json antes de publicar la web,
// para que el navegador y la app no usen archivos viejos de la memoria caché.
import { readFileSync, writeFileSync } from 'node:fs';

const raiz = new URL('../web/', import.meta.url);
const version = String(process.env.VERSION_APP || Date.now());
const indice = new URL('index.html', raiz);
writeFileSync(indice, readFileSync(indice, 'utf8').replaceAll('__VERSION__', version));
writeFileSync(new URL('version.json', raiz), JSON.stringify({ version }) + '\n');
console.log('Versión de la interfaz: ' + version);
