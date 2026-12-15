# ComidaYa · Reto 5 «Legado y comunicación» · Plan de trabajo del grupo

> Grupo de 4 · trabajo 100 % asíncrono (sin reuniones) · del lunes 14 al viernes 18 de diciembre de 2026. Este README es para el equipo, **no es la entrega**: la entrega se arma con `node unir.mjs` a partir de `secciones/`.
>
> Las rutas como `src/...` o `docs/...` se refieren al proyecto **comidaya** del curso (este repo no incluye su código).

## 1. Qué hay que entregar

**Un solo archivo Markdown** (`entrega-grupo-N.md`) con la estructura de `docs/entrega/plantilla-entrega.md` (no cambiar números ni títulos). Diagramas en **Mermaid** dentro del archivo. No se programa: se lee el código, se ejecuta, se reproducen incidentes y se documenta. En este repo cada sección es un archivo aparte dentro de `secciones/` y el script `unir.mjs` los junta.

| Sección | Peso | Qué pide el reto 5 |
|---|---|---|
| 0. Portada | — | Integrantes, rol y **quién escribió qué** |
| 1. Diagnóstico | **30 %** | Problemas de la zona, cada uno con `archivo:línea`, principio, mecanismo, cómo se comprobó e impacto |
| 2. Incidentes → causas | 10 % | INC-02, INC-07, INC-15, INC-20, INC-27 (+ cómo se reproduce cada uno) |
| 3. Propuesta | **30 %** | 3.1 Capa anticorrupción para el POS · 3.2 Plan Strangler · 3.3 Catálogo de eventos (≥ 5, separar síncrono/asíncrono) · 3.4 Contratos con otros sistemas (API repartidores versionada + seguimiento en tiempo real) |
| 4. ADR | 10 % | ADR-001 Integración con el POS legado (ACL, sincronización, caché de carta) · ADR-002 Comunicación al confirmar un pedido (sync/async, garantías de entrega) |
| 5. C4 | 15 % | Contexto (POS, pasarela, mapas, push, app repartidores como externos) · Contenedores · Componentes: ACL del POS, bus/cola de eventos, publicadores/suscriptores, API versionada |
| 6. Riesgos | 5 % | Mínimo 3 |
| 7. Fuentes | — | Incluir para qué usamos IA y qué verificamos nosotros |

**Zona de código del reto:** `src/restaurantes/`, `src/carrito/`, `src/pedidos/`, `src/notificaciones/`, `src/repartidor/`, `src/reportes/`, `src/calificaciones/`, `public/app.js`, `simuladores/pos-legado.ts`.

**Material:** Sesión 7 (caracterización, ACL, Strangler Fig, feature toggles, monolito modular) y Sesión 8 (síncrono/asíncrono, eventos, versionado, contratos) en `arquitectura-software/sesion-07/docs` y `sesion-08/docs`. Ejemplo resuelto: `docs/entrega/ejemplo-entrega.md`.

---

## 2. Cómo trabajamos en este repo

```
secciones/
├── 00-portada.md                 P4
├── 01-diagnostico/
│   ├── 00-encabezado.md          (no tocar)
│   ├── filas-1-p1.md             P1 · D-01 … D-09
│   ├── filas-2-p2.md             P2 · D-10 … D-19
│   ├── filas-3-p3.md             P3 · D-20 … D-29
│   └── filas-4-p4.md             P4 · D-30 …
├── 02-incidentes.md              P4 (reproducción) y P1 (causas)
├── 03-propuesta/
│   ├── 31-acl-pos.md             P1
│   ├── 32-strangler.md           P1
│   ├── 33-eventos.md             P2
│   └── 34-contratos.md           P3
├── 04-adr/adr-001.md, adr-002.md P2 (P1 aporta contexto al 001)
├── 05-c4.md                      P3
├── 06-riesgos.md                 P4
└── 07-fuentes.md                 P4 (todos aportan)
unir.mjs                          junta todo en entrega-grupo-N.md
```

**Reglas**
- **Cada uno edita solo sus archivos.** Así Git nunca tiene conflictos.
- Se puede trabajar **desde la web de GitHub** (abrir el archivo → lápiz ✏️ → *Commit changes*) sin clonar nada. Para revisar el trabajo de otro: abrir el commit y dejar un comentario, o abrir un *issue* corto.
- Las notas para el equipo van en comentarios `<!-- ... -->`: GitHub no las muestra y el script las borra.
- Los diagramas Mermaid se ven dibujados en la vista previa de GitHub; para probarlos rápido, <https://mermaid.live>.
- Mensajes de commit cortos: `P1: diagnóstico POS`, `P3: C4 contenedores`.

**Armar la entrega** (Node 24, el mismo del proyecto):

```
node unir.mjs 3      # 3 = número de grupo → crea entrega-grupo-3.md
```

El script avisa qué líneas siguen pendientes (`[P1 · escribir aquí]`, filas vacías, marcas `[P1]`).

---

## 3. Reparto (por tema, para que cada uno investigue y proponga lo mismo que diagnosticó)

| Persona | Rol de la plantilla | Tema | Diagnóstico (filas) | Escribe | Revisa a |
|---|---|---|---|---|---|
| **P1** | Analista (consolida 1 y 2) | POS legado | D-01 … D-09 | 3.1 ACL, 3.2 Strangler, borrador ADR-001, INC-02/15 en sección 2 | P2 |
| **P2** | Arquitecto/a (dueño de la sección 4) | Comunicación al confirmar pedido | D-10 … D-19 | 3.3 Catálogo de eventos, ADR-002, versión final de ADR-001 y 002, INC-07 | P3 |
| **P3** | Documentador/a (dueño de la sección 5) | Contratos y consumidores externos | D-20 … D-29 | 3.4 Contratos, C4 (5.1, 5.2, 5.3) en Mermaid, INC-20/27 | P4 |
| **P4** | Abogado/a del diablo + integrador/a | Verificación y riesgos | D-30 … (lo que encuentre al reproducir) | Sección 6, 7, portada, columna "Cómo se reproduce" de la sección 2, ensamblado final y control de calidad | P1 |

- Los rangos de ID evitan choques; P4 renumera D-01…D-nn al final.
- Todos aportan al diagnóstico porque vale 30 %. P4 verifica que **cada fila tenga evidencia real** (un problema inventado resta).

---

## 4. Calendario: lunes 14 a viernes 18 de diciembre (≈ 5–6 h por persona en toda la semana)

Pensado para hacerlo **en la noche, después del trabajo**, en bloques de 1 a 1,5 h. Nadie espera a nadie: cada día cada uno avanza lo suyo y deja comentarios.

| Día | Tiempo c/u | P1 · POS | P2 · Comunicación | P3 · Contratos | P4 · Verificación e integración |
|---|---|---|---|---|---|
| **Lun 14** | 30 min | Leer este plan + ficha del reto 5 + mirar `ejemplo-entrega.md` | igual | igual | Confirmar que los 4 tienen acceso de escritura al repo; instalar y levantar ComidaYa |
| **Mar 15** | 1,5 h | Filas D-01… a partir de las pistas §5 (leer el código y confirmar línea) | Filas D-10… | Filas D-20… | Reproducir INC-02, 07, 15, 20, 27 con los simuladores; anotar pasos y resultados en `02-incidentes.md` |
| **Mié 16** | 1,5 h | 3.1 ACL + 3.2 Strangler | 3.3 Catálogo de eventos | 3.4 Contratos + C4 nivel 1 y 2 | Revisar (comentarios en los commits) las filas de P1–P3: ¿la línea existe?, ¿es de nuestra zona? Empezar sección 6 |
| **Jue 17** | 1,5 h | Resolver comentarios + sección 2 (unir con lo que reprodujo P4) + contexto del ADR-001 | ADR-001 y ADR-002 | C4 nivel 3 (componentes) y tablas de elementos | Sección 6 (≥ 3 riesgos) y 7; leer 3.1–3.4 buscando huecos y contradicciones |
| **Vie 18** | 30–45 min | Leer el documento completo y dar "OK" antes de las 20:00 | igual | igual | Renumerar D-xx, quitar marcas `[P1]`…, correr `node unir.mjs N`, pasar el checklist §7 y **entregar** el `.md` |

**Un solo punto de control:** el miércoles en la noche todo el diagnóstico debe estar en el repo, porque de él dependen la propuesta, los ADR y el C4. Si alguien no llega, P4 lo avisa en el grupo y se sigue con lo que hay.

**Atajos para gastar menos tiempo**
- Las pistas del §5 ya traen archivo y línea: el trabajo del martes es **confirmarlas y redactarlas**, no buscar desde cero. Si encuentran algo más, mejor.
- Solo P4 necesita levantar el sistema. P1–P3 pueden diagnosticar leyendo el código ("Cómo lo comprobaron: lectura de código") y citar las reproducciones de P4.
- Copiar el formato del `ejemplo-entrega.md` (mismo nivel de detalle, mismas tablas) en vez de inventar estructura.
- La IA está permitida: úsenla para borradores (por ejemplo, el Mermaid del C4 o la redacción de un ADR) y **verifiquen** el resultado; anotarlo en la sección 7.
- Nada de pulir el formato hasta el viernes: eso lo hace P4 al ensamblar.

---

## 5. Pistas para arrancar (verifíquenlas: son puntos de partida, no filas terminadas)

### P1 · POS legado (INC-02, INC-15, y relacionado INC-24)
- **Tres lugares conocen el formato del POS:** `src/restaurantes/restaurantes.controller.ts:50-59`, `src/carrito/carrito.controller.ts:56-66` y `src/pedidos/pedidos.service.ts:145-156`. Si el POS cambia una columna, se rompen tres sitios.
- `parseFloat('35,50')` devuelve 35 → INC-02 (`restaurantes.controller.ts:57`, `carrito.controller.ts:64`).
- Conceptos del POS llegan a la pantalla: `categoria: 'POS'`, nombres en MAYÚSCULAS, códigos `PLT001` como id (`restaurantes.controller.ts:57`).
- El CSV se parsea distinto en cada lugar (`disp === 'S'` vs `disp.trim() === 'S'`).
- La carta se pide al POS en **cada** consulta, sin caché ni timeout ni manejo de error.
- La comanda se manda **síncrona** dentro de la confirmación (`pedidos.service.ts:148-156`) → INC-15 (probar con `POS_LATENCIA_MS=8000` o `curl -X POST localhost:4101/_config -d '{"latenciaMs":8000}'`).
- Los platos del POS se saltan la validación de disponibilidad (`pedidos.service.ts:74`).
- No hay tests de caracterización del POS (útil para 3.2).

### P2 · Comunicación al confirmar (INC-07, INC-15)
- Orden de `crear()` en `src/pedidos/pedidos.service.ts`: cobro (121) → stock (124-131) → repartidor OCUPADO (141-142) → comanda POS (148-156) → push (159-165) → **recién guarda el pedido** (189-191). Si el push falla, el cliente ya pagó y el pedido no se guarda; el repartidor queda ocupado → INC-07 (reproducir con `PUSH_FALLA=true`).
- `src/notificaciones/notificador.ts:16-18` lanza error y nadie reintenta; los avisos son `await` dentro de la transacción principal.
- Pasos esenciales vs avisos: clasificar cada paso de `crear()` en comando síncrono / evento asíncrono.
- `cambiarEstado` y `cancelar` (`pedidos.service.ts:231-266`) no avisan a nadie: no hay eventos de cambio de estado.

### P3 · Contratos (INC-20, INC-27)
- Seguimiento por **polling cada 3 s** a `GET /api/pedidos/{id}` (`public/app.js:148-153`) → INC-20.
- `src/repartidor/repartidor.controller.ts:18-22` devuelve el pedido **completo** de `pedidos.json` (teléfono, pagoId, cupón, montos) → INC-27. Ruta sin versión (`/api/repartidor`, línea 16).
- `repartidor.controller.ts:35` pone el estado `EN_RUTA`, pero `ESTADOS` en `pedidos.service.ts:16` define `EN_CAMINO`: el contrato de estados no es uno solo.
- `reportes.controller.ts:19` y `calificaciones.controller.ts:25` leen `pedidos.json` directamente (base de datos compartida como integración) → si alguien renombra un campo, se rompen liquidación y calificaciones (segunda parte de INC-27).

### P4 · Verificación
- Reproducir los 5 incidentes con los simuladores y anotar los pasos exactos (curl/Postman) para la columna "Cómo se reproduce".
- Correr `pnpm test:contrato` y anotar qué comportamientos debe respetar la propuesta.
- Ojo con la **regla 3**: problemas de otros retos (comisión 18 %, IDOR, contraseñas en claro, envío Bs 8 en `app.js:2`…) **no suman**; solo mencionarlos en Riesgos si afectan la propuesta.

---

## 6. Convenciones

- Evidencia siempre como `src/archivo.ts:inicio-fin`.
- Cada fila de diagnóstico lleva la marca [P1]…[P4] hasta el viernes (sirve para la portada); P4 la borra al renumerar.
- Avisos por el grupo de WhatsApp/Telegram: solo "terminé X", "te dejé comentario", bloqueos.
- Si usan IA, anotarlo en `07-fuentes.md`: para qué y qué verificaron.

---

## 7. Checklist antes de entregar (P4)

- [ ] Títulos y números de sección idénticos a la plantilla; subsecciones 3.1–3.4 con los títulos de la ficha.
- [ ] Toda fila D-xx tiene `archivo:línea` que existe y dice lo que afirmamos.
- [ ] Ninguna fila es de otro reto (o está justificada como riesgo).
- [ ] Los 5 incidentes (02, 07, 15, 20, 27) explicados en sección 2 con pasos para reproducir.
- [ ] 3.3 tiene ≥ 5 eventos con: nombre, publicador, suscriptores, datos, qué pasa si falla un consumidor; y separa comandos/consultas síncronas de eventos.
- [ ] 3.4 define versión de la API, qué expone y qué no, cómo evoluciona, y mecanismo de seguimiento justificado.
- [ ] 3.2 incluye tests de caracterización y feature toggles para volver atrás, en fases, para los tres puntos que usan el POS.
- [ ] ADR-001 y ADR-002 con contexto (refs a D-xx/INC-xx), ≥ 2-3 opciones, decisión, gana/paga/riesgos.
- [ ] C4 de la arquitectura **propuesta**, los tres niveles se dibujan bien en GitHub / mermaid.live, cada uno con su tabla de elementos; componentes incluyen ACL, bus/cola, publicadores/suscriptores y API versionada.
- [ ] ≥ 3 riesgos con probabilidad/impacto y mitigación.
- [ ] Portada con autoría por sección y nombres reales; `node unir.mjs` no avisa líneas pendientes.
- [ ] La propuesta no rompe `pnpm test:contrato` (o se explica por qué cambia un comportamiento).
