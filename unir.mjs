// Une los archivos de secciones/ en un solo Markdown: entrega-grupo-N.md
// Uso: node unir.mjs 3      (3 = número de grupo)
//
// - Lee secciones/*.md en orden (00-portada, 01-diagnostico, …, 07-fuentes).
// - Quita los comentarios <!-- ... --> (las instrucciones para el equipo).
// - Avisa si quedan textos pendientes, como [escribir aquí] o filas vacías.

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const grupo = process.argv[2] ?? 'N';
const carpeta = join(import.meta.dirname, 'secciones');
const salida = join(import.meta.dirname, `entrega-grupo-${grupo}.md`);

const partes = readdirSync(carpeta)
  .filter((nombre) => nombre.endsWith('.md'))
  .sort()
  .map((nombre) =>
    readFileSync(join(carpeta, nombre), 'utf8')
      .replace(/\r\n/g, '\n')
      .replace(/<!--[\s\S]*?-->/g, '')
      .trim(),
  );

let doc = partes.join('\n\n').replace(/\n{3,}/g, '\n\n') + '\n';
if (grupo !== 'N') doc = doc.replace('| Grupo | N |', `| Grupo | ${grupo} |`);
writeFileSync(salida, doc);
console.log(`Listo: ${salida}`);

const pendientes = doc
  .split('\n')
  .map((linea, i) => [i + 1, linea])
  .filter(([, linea]) => /escribir aquí|\[nombre de|\[Título|\[Uso de IA|\| \| \||\| N \|/.test(linea));
if (pendientes.length) {
  console.log(`\nOjo: quedan ${pendientes.length} líneas pendientes o vacías:`);
  for (const [n, linea] of pendientes.slice(0, 40)) console.log(`  línea ${n}: ${linea.slice(0, 90)}`);
}
