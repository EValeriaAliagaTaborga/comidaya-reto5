// Une los archivos de secciones/ en un solo Markdown: entrega-grupo-N.md
// Uso: node unir.mjs            (o: node unir.mjs 3   para el grupo 3)
//
// - Recorre secciones/ en orden alfabético (carpetas incluidas).
// - Quita los comentarios <!-- ... --> y los bloques "> 🤝 Acuerdos" (notas para el equipo).
// - Los archivos que empiezan con "filas-" se pegan sin línea en blanco,
//   para que sigan siendo parte de la tabla anterior.
// - Avisa si quedan textos pendientes como [P1 · escribir aquí] o marcas [P1].

import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const grupo = process.argv[2] ?? 'N';
const raiz = join(import.meta.dirname, 'secciones');
const salida = join(import.meta.dirname, `entrega-grupo-${grupo}.md`);

function archivos(dir) {
  return readdirSync(dir)
    .sort()
    .flatMap((nombre) => {
      const ruta = join(dir, nombre);
      if (statSync(ruta).isDirectory()) return archivos(ruta);
      return nombre.endsWith('.md') ? [ruta] : [];
    });
}

let doc = '';
for (const ruta of archivos(raiz)) {
  const texto = readFileSync(ruta, 'utf8')
    .replace(/\r\n/g, '\n')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^> 🤝[^\n]*(\n>[^\n]*)*/gm, '') // bloques de acuerdos del equipo
    .trim();
  if (!texto) continue;
  const esFila = basename(ruta).startsWith('filas-');
  doc += doc === '' ? texto : (esFila ? '\n' : '\n\n') + texto;
}
doc = doc.replace(/\n{3,}/g, '\n\n') + '\n';
if (grupo !== 'N') doc = doc.replace('| Grupo | N |', `| Grupo | ${grupo} |`);

writeFileSync(salida, doc);
console.log(`Listo: ${salida}`);

const pendientes = doc.split('\n').map((l, i) => [i + 1, l]).filter(([, l]) => /\[P\d|escribir aquí|\[Título|\[Uso de IA|\| \| \|/.test(l));
if (pendientes.length) {
  console.log(`\nOjo: quedan ${pendientes.length} líneas pendientes o vacías:`);
  for (const [n, l] of pendientes.slice(0, 40)) console.log(`  línea ${n}: ${l.slice(0, 90)}`);
}
