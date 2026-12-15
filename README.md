# ComidaYa · Reto 5 «Legado y comunicación» · Plan de trabajo del grupo

> Grupo de 4 · trabajo 100 % asíncrono (sin reuniones) · del lunes 14 al viernes 18 de diciembre de 2026. Este README es para el equipo, **no es la entrega**: la entrega se arma con `node unir.mjs` a partir de `secciones/`.
>
> Las rutas como `src/...` o `docs/...` se refieren al proyecto **comidaya** del curso (este repo no incluye su código).

## Qué pide el curso y qué proponemos nosotros

Este README mezcla dos cosas, y conviene distinguirlas:

- 📌 **Requisito**: lo pide el material del curso. No se negocia.
- 💡 **Propuesta del grupo**: es una forma de organizarnos que sugerimos para cumplir los requisitos con poco tiempo. Se puede cambiar si el grupo lo decide.

Las rutas de la columna «Fuente» son del proyecto **comidaya** del curso.

| Qué | Tipo | Fuente y por qué |
|---|---|---|
| Entregar **un solo archivo Markdown** con la estructura de la plantilla, sin cambiar números ni títulos de las secciones | 📌 Requisito | `docs/retos/README.md` (regla 2) y `docs/entrega/plantilla-entrega.md:3-4`. El documento se corrige comparándolo sección por sección con la solución del docente |
| Diagramas en **Mermaid** dentro del archivo | 📌 Requisito | `docs/entrega/plantilla-entrega.md:5` |
| Las subsecciones 3.1 a 3.4, los ADR-001 y ADR-002 y lo que debe tener el C4 | 📌 Requisito | `docs/retos/reto-5-legado-comunicacion.md:23-37` |
| Los incidentes que hay que explicar: INC-02, 07, 15, 20 y 27 | 📌 Requisito | `docs/retos/reto-5-legado-comunicacion.md:11` |
| **Los 4 roles**: Analista (secciones 1 y 2), Arquitecto/a (sección 4), Documentador/a (sección 5) y Abogado/a del diablo (sección 6) | 📌 Requisito | Vienen en la portada de la plantilla (`docs/entrega/plantilla-entrega.md:23-26`), cada uno con las secciones que le tocan |
| Indicar **quién escribió cada sección** (puede ser más de una persona por sección) | 📌 Requisito | `docs/entrega/plantilla-entrega.md:19`. Esto permite que alguien escriba fuera de su rol |
| Cada problema con `archivo:línea`; un problema inventado o sin evidencia **resta** | 📌 Requisito | `docs/retos/README.md` (reglas 4 y 6) y `docs/entrega/plantilla-entrega.md:34,45` |
| Solo cuentan los problemas de **nuestra zona** (reto 5) | 📌 Requisito | `docs/retos/README.md` (regla 3) |
| Decir en la sección 7 **para qué** usamos IA | 📌 Requisito | `docs/retos/README.md` (regla 6) |
| Los nombres **P1, P2, P3, P4** | 💡 Propuesta | Son etiquetas provisionales. El grupo decide quién es quién y pone los nombres reales en la portada |
| Repartir la **sección 3 (Propuesta)** por tema: POS, comunicación, contratos | 💡 Propuesta | La plantilla no le asigna la sección 3 a ningún rol, y vale 30 %. Ver §3 |
| Que **los 4 diagnostiquen** (no solo el Analista) | 💡 Propuesta | El diagnóstico vale 30 % y se mide por cobertura: cuántos problemas de la zona encontramos. Ver §3 |
| Que P4 **verifique** las filas de los demás | 💡 Propuesta | Es el trabajo natural del Abogado/a del diablo, y protege la nota de «precisión». Ver §3 |
| Un archivo por sección y el script `unir.mjs` | 💡 Propuesta | Para que 4 personas editen en Git a la vez sin conflictos. El resultado sigue siendo el único archivo Markdown que se exige. Ver §2 |
| Calendario de lunes a viernes, en la noche | 💡 Propuesta | Tenemos una semana y todos trabajamos de lunes a viernes. Ver §4 |
| Las pistas de la §5 | 💡 Propuesta | Puntos de partida que salen de leer el código. Hay que confirmar cada uno, porque un problema que no existe resta |

## ▶ Empieza aquí: qué llena cada persona

Cada sección del documento final es un archivo dentro de la carpeta `secciones/`. **Tú solo abres y llenas los archivos de tu fila**; no toques los de los demás. Al final todo se une en el único documento Markdown que pide el curso. El porqué de este reparto está en la §3.

### Cómo editar un archivo (desde el navegador, sin instalar nada)

1. Haz clic en el archivo de tu lista (abajo).
2. Haz clic en el lápiz ✏️ (arriba a la derecha).
3. Reemplaza los textos entre corchetes, por ejemplo `[P1 · escribir aquí]`, y llena las celdas vacías de las tablas (entre los `|`).
4. Lo que está entre `<!--` y `-->` son instrucciones para ti: déjalas, no salen en la entrega.
5. Botón verde **Commit changes** → escribe algo como `P1: diagnóstico POS` → **Commit changes**. Listo, ya está guardado.

Para ver cómo queda, usa la pestaña **Preview** mientras editas.

### P1 · Analista · tema: POS legado

| Archivo | Qué escribes | Para cuándo |
|---|---|---|
| [`secciones/01-diagnostico/filas-1-p1.md`](secciones/01-diagnostico/filas-1-p1.md) | Tus filas del diagnóstico (D-01 a D-09), una por problema del POS. Pistas en la §5 de este README | Mar 15 |
| [`secciones/03-propuesta/31-acl-pos.md`](secciones/03-propuesta/31-acl-pos.md) | **Primero, los «Acuerdos» de arriba del archivo** (2–3 líneas: qué expone la ACL y cómo se envía la comanda). Después, 3.1 Capa anticorrupción para el POS | Mié 16 |
| [`secciones/03-propuesta/32-strangler.md`](secciones/03-propuesta/32-strangler.md) | 3.2 Plan Strangler (tabla de fases) | Mié 16 |
| [`secciones/02-incidentes.md`](secciones/02-incidentes.md) | Solo la columna **«Lo explica»**: qué filas D-xx explican cada incidente | Jue 17 |
| [`secciones/04-adr/adr-001.md`](secciones/04-adr/adr-001.md) | ADR-001 · integración con el POS legado. P2 lo revisa con un comentario | Jue 17 |

### P2 · Arquitecto/a · tema: comunicación al confirmar un pedido

| Archivo | Qué escribes | Para cuándo |
|---|---|---|
| [`secciones/01-diagnostico/filas-2-p2.md`](secciones/01-diagnostico/filas-2-p2.md) | Tus filas del diagnóstico (D-10 a D-19). Pistas en la §5 | Mar 15 |
| [`secciones/03-propuesta/33-eventos.md`](secciones/03-propuesta/33-eventos.md) | **Primero, los «Acuerdos» de arriba del archivo** (2–3 líneas: si hay cola o bus de eventos, cuál, y la lista de nombres de eventos). Después, 3.3 Catálogo de eventos (mínimo 5) y tabla síncrono/asíncrono | Mié 16 |
| [`secciones/04-adr/adr-002.md`](secciones/04-adr/adr-002.md) | ADR-002 · comunicación al confirmar un pedido | Jue 17 |
| [`secciones/04-adr/adr-001.md`](secciones/04-adr/adr-001.md) | No lo escribes: lo escribe P1. Tú lo revisas con un comentario en su commit, como dueño de la sección 4 | Jue 17 |

### P3 · Documentador/a · tema: contratos y app de repartidores

| Archivo | Qué escribes | Para cuándo |
|---|---|---|
| [`secciones/01-diagnostico/filas-3-p3.md`](secciones/01-diagnostico/filas-3-p3.md) | Tus filas del diagnóstico (D-20 a D-29). Pistas en la §5 | Mar 15 |
| [`secciones/03-propuesta/34-contratos.md`](secciones/03-propuesta/34-contratos.md) | 3.4 Contratos: API para repartidores y seguimiento en tiempo real. Si el seguimiento usa eventos, usa los nombres de los «Acuerdos» de P2 en la 3.3 | Mié 16 |
| [`secciones/05-c4.md`](secciones/05-c4.md) | Los 3 diagramas C4 (Mermaid) y sus tablas. Contexto y contenedores el miércoles, componentes el jueves. Dibuja la ACL y la cola o bus según los «Acuerdos» de la 3.1 y la 3.3, sin esperar a que esas secciones estén terminadas | Mié 16 – Jue 17 |

### P4 · Abogado/a del diablo e integrador/a · tema: verificación

| Archivo | Qué escribes | Para cuándo |
|---|---|---|
| [`secciones/02-incidentes.md`](secciones/02-incidentes.md) | Solo la columna **«Cómo se reproduce»** de cada incidente (pasos exactos) | Mar 15 |
| [`secciones/01-diagnostico/filas-4-p4.md`](secciones/01-diagnostico/filas-4-p4.md) | Filas extra (D-30…) si al reproducir encuentras algo más. Si no, borra la fila vacía | Mar 15 |
| [`secciones/06-riesgos.md`](secciones/06-riesgos.md) | Mínimo 3 riesgos | Jue 17 |
| [`secciones/07-fuentes.md`](secciones/07-fuentes.md) | Fuentes y uso de IA (pregunta a los demás qué usaron) | Jue 17 |
| [`secciones/00-portada.md`](secciones/00-portada.md) | Número de grupo y nombres reales | Vie 18 |

Además, el miércoles P4 **revisa las filas del diagnóstico de los demás** (¿la línea existe?, ¿es de nuestro reto?) y deja comentarios; el viernes arma la entrega con `node unir.mjs` (ver §2).

### Archivos que nadie edita

`00-encabezado.md` y `zz-cierre.md` (dentro de las carpetas) son solo títulos y separadores. `unir.mjs` es el script que junta todo.

---

## 1. Qué hay que entregar

**Un solo archivo Markdown** (`entrega-grupo-N.md`) con la estructura de `docs/entrega/plantilla-entrega.md` (no cambiar números ni títulos). Diagramas en **Mermaid** dentro del archivo. No se programa: se lee el código, se ejecuta, se reproducen incidentes y se documenta. En este repo cada sección es un archivo aparte dentro de `secciones/` y el script `unir.mjs` los junta.

Los pesos salen de `docs/retos/README.md` («Cómo se califica») y el contenido de cada sección, de la ficha `docs/retos/reto-5-legado-comunicacion.md`.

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

**Cómo se califica** (`docs/retos/README.md`, línea 35): el diagnóstico por **cobertura** (cuántos problemas de la zona encontramos) y **precisión** (cuántas filas son reales y tienen evidencia). La propuesta, los ADR, el C4 y los riesgos se comparan por **ideas clave**: la idea tiene que estar y estar justificada, no importan las palabras.

**Zona de código del reto:** `src/restaurantes/`, `src/carrito/`, `src/pedidos/`, `src/notificaciones/`, `src/repartidor/`, `src/reportes/`, `src/calificaciones/`, `public/app.js`, `simuladores/pos-legado.ts`.

**Material:** Sesión 7 (caracterización, ACL, Strangler Fig, feature toggles, monolito modular) y Sesión 8 (síncrono/asíncrono, eventos, versionado, contratos) en `arquitectura-software/sesion-07/docs` y `sesion-08/docs`. Ejemplo resuelto: `docs/entrega/ejemplo-entrega.md`.

---

## 2. Reglas del repo y cómo se arma la entrega

💡 **Por qué un archivo por sección.** El curso exige un solo archivo Markdown. Si los 4 editamos ese mismo archivo en Git, los cambios en líneas cercanas (por ejemplo, filas de la misma tabla) chocan y alguien tiene que resolver conflictos a mano. Separando cada sección, y el diagnóstico en un archivo de filas por persona, nadie pisa a nadie. El script `unir.mjs` vuelve a juntar todo en el orden y con los títulos de la plantilla, así que la entrega cumple el requisito.

**Reglas**
- **Cada uno edita solo sus archivos.** Así Git nunca tiene conflictos.
- Para revisar el trabajo de otro: abrir su commit y dejar un comentario, o abrir un *issue* corto.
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
| **P1** | Analista (consolida 1 y 2) | POS legado | D-01 … D-09 | 3.1 ACL, 3.2 Strangler, ADR-001, INC-02/15 en sección 2 | P2 |
| **P2** | Arquitecto/a (dueño de la sección 4) | Comunicación al confirmar pedido | D-10 … D-19 | 3.3 Catálogo de eventos, ADR-002, revisión del ADR-001, INC-07 | P3 |
| **P3** | Documentador/a (dueño de la sección 5) | Contratos y consumidores externos | D-20 … D-29 | 3.4 Contratos, C4 (5.1, 5.2, 5.3) en Mermaid, INC-20/27 | P4 |
| **P4** | Abogado/a del diablo + integrador/a | Verificación y riesgos | D-30 … (lo que encuentre al reproducir) | Sección 6, 7, portada, columna "Cómo se reproduce" de la sección 2, ensamblado final y control de calidad | P1 |

### Por qué este reparto

**1. Los roles vienen de la plantilla (📌).** La portada de la plantilla pide cuatro roles y dice qué sección le toca a cada uno. Por eso P1 es el Analista y escribe las secciones 1 y 2, P2 es el Arquitecto y escribe la sección 4, P3 es el Documentador y escribe la sección 5, y P4 es el Abogado del diablo y escribe la sección 6.

**2. La sección 3 no tiene dueño en la plantilla, y vale 30 % (💡).** La repartimos por tema siguiendo el encargo del CTO en la ficha del reto (`reto-5-legado-comunicacion.md:3`), que plantea tres problemas:

| Problema del encargo | Lo que pide la ficha | Incidentes | Quién |
|---|---|---|---|
| «Integrarnos sin contagiarnos» del POS viejo | 3.1 ACL, 3.2 Strangler, ADR-001 | INC-02, INC-15 | P1 |
| «Cuando falla una notificación perdemos pedidos ya cobrados» | 3.3 Catálogo de eventos, ADR-002 | INC-07, INC-15 | P2 |
| «La app de repartidores nos pide un contrato» | 3.4 Contratos con otros sistemas, C4 | INC-20, INC-27 | P3 |

Cada uno **diagnostica y propone sobre el mismo tema**. Así quien escribe la propuesta conoce los problemas que resuelve y la puede justificar con ellos, que es lo que se califica («ideas clave… justificada»). Además, nadie depende de que otro termine para empezar su parte.

**3. Todos diagnostican (💡).** El diagnóstico vale 30 % y se mide por cobertura. Una sola persona difícilmente encuentra todos los problemas de nueve carpetas y archivos; repartido por tema, cada uno revisa a fondo su parte del código. P1 sigue siendo el Analista: es quien une las filas con los incidentes en la sección 2.

**4. P4 verifica y no tiene tema propio (💡).** Un problema inventado o sin evidencia resta, y la precisión es una de las dos cosas con las que se mide el diagnóstico. El rol de Abogado/a del diablo consiste justamente en buscar fallas en lo que proponen los demás. Por eso P4 reproduce los incidentes (la regla 1 dice que «se reproducen los incidentes»), revisa las filas de los demás y escribe los riesgos. También arma la entrega, porque es quien lee todo.

**5. Dos casos que cruzan roles.** El ADR-001 trata del POS, así que lo escribe P1, que es quien diagnosticó y propuso esa parte; P2 lo revisa como dueño de la sección 4 (Arquitecto/a). Si lo escribiera P2, tendría que esperar a que P1 le pase el contexto. La portada debe decir que el ADR-001 lo escribió P1. La sección 2 la comparten P4 (cómo se reproduce cada incidente) y P1 (qué filas lo explican), en días distintos para no chocar. La plantilla permite varias personas por sección siempre que la portada diga quién escribió qué.

### Qué depende de qué (y cómo lo evitamos sin reuniones)

Casi todo se puede hacer por separado: el diagnóstico, la reproducción de incidentes, la 3.1, la 3.2, la 3.3, los dos ADR y la 3.4 parten cada uno del trabajo de la misma persona. Estas son las dependencias que quedan:

| Quién necesita | Qué necesita | De quién | Cómo lo resolvemos |
|---|---|---|---|
| P3 · C4 | Saber qué expone la ACL del POS y si hay cola o bus de eventos, porque el nivel de componentes los dibuja | P1 y P2 | **Acuerdos del miércoles** (abajo). P3 dibuja con ellos sin esperar el texto completo; el jueves lee la 3.1 y la 3.3 antes de los componentes |
| P3 · 3.4 | Los nombres de los eventos, si el seguimiento en tiempo real se apoya en ellos | P2 | Los mismos acuerdos de la 3.3 |
| P1 y P2 | Decir lo mismo sobre la comanda al POS, que hoy es síncrona y causa INC-15 (es parte de la ACL y también de los eventos al confirmar) | Entre los dos | P1 lo fija en los acuerdos de la 3.1; P2 lo usa en la 3.3 y en el ADR-002 |
| P1 · sección 2 | Las filas de todos y las reproducciones de P4 | Todos | Calendario: todo eso queda listo el martes y P1 llena la sección 2 el jueves |
| P4 · revisión, riesgos y entrega | Diagnóstico y propuesta terminados | Todos | Calendario; si alguien se atrasa, P4 trabaja con lo que haya y avisa en el grupo |

**Acuerdos del miércoles.** Son 2 o 3 líneas que se escriben **antes** que el resto de la sección, en un bloque «Acuerdos» que ya está arriba de cada archivo:

- P1, en [`31-acl-pos.md`](secciones/03-propuesta/31-acl-pos.md): qué modelo expone la ACL hacia ComidaYa (por ejemplo, plato con id propio, nombre, precio decimal y disponible) y si la comanda al POS pasa a enviarse de forma asíncrona.
- P2, en [`33-eventos.md`](secciones/03-propuesta/33-eventos.md): si habrá cola o bus de eventos y cuál, y la lista de nombres de eventos.

Si al escribir el resto cambian de idea, actualizan el bloque y avisan en el grupo. El bloque se ve en GitHub (empieza con 🤝) pero el script lo quita: no sale en la entrega.

**Otros acuerdos**
- Los rangos de ID (D-01…, D-10…, D-20…, D-30…) evitan que dos personas usen el mismo número; P4 renumera D-01…D-nn al final.

---

## 4. Calendario: lunes 14 a viernes 18 de diciembre (≈ 5–6 h por persona en toda la semana)

💡 Pensado para hacerlo **en la noche, después del trabajo**, en bloques de 1 a 1,5 h, porque tenemos una semana y todos trabajamos de lunes a viernes. Nadie espera a nadie: cada día cada uno avanza lo suyo y deja comentarios.

**Por qué este orden:** el diagnóstico va primero porque la propuesta, los ADR y el C4 tienen que apoyarse en él (los ADR piden un contexto «con referencia a D-xx o INC-xx», según la plantilla). Los ADR van después de la propuesta porque registran decisiones que la propuesta ya tomó, y el C4 dibuja esa arquitectura propuesta, no la actual.

| Día | Tiempo c/u | P1 · POS | P2 · Comunicación | P3 · Contratos | P4 · Verificación e integración |
|---|---|---|---|---|---|
| **Lun 14** | 30 min | Leer este plan + ficha del reto 5 + mirar `ejemplo-entrega.md` | igual | igual | Confirmar que los 4 tienen acceso de escritura al repo; instalar y levantar ComidaYa |
| **Mar 15** | 1,5 h | Filas D-01… a partir de las pistas §5 (leer el código y confirmar línea) | Filas D-10… | Filas D-20… | Reproducir INC-02, 07, 15, 20, 27 con los simuladores; anotar pasos y resultados en `02-incidentes.md` |
| **Mié 16** | 1,5 h | **Acuerdos de la 3.1 (lo primero)** + 3.1 ACL + 3.2 Strangler | **Acuerdos de la 3.3 (lo primero)** + 3.3 Catálogo de eventos | 3.4 Contratos + C4 nivel 1 y 2 (con los acuerdos de P1 y P2) | Revisar (comentarios en los commits) las filas de P1–P3: ¿la línea existe?, ¿es de nuestra zona? Empezar sección 6 |
| **Jue 17** | 1,5 h | Resolver comentarios + sección 2 (unir con lo que reprodujo P4) + ADR-001 | ADR-002 + revisar el ADR-001 de P1 | Leer 3.1 y 3.3, luego C4 nivel 3 (componentes) y tablas de elementos | Sección 6 (≥ 3 riesgos) y 7; leer 3.1–3.4 buscando huecos y contradicciones |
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

Cada punto sale de un requisito 📌 (plantilla, reglas de los retos o ficha del reto 5), salvo los que usan nuestras herramientas.

- [ ] Títulos y números de sección idénticos a la plantilla; subsecciones 3.1–3.4 con los títulos de la ficha.
- [ ] Toda fila D-xx tiene `archivo:línea` que existe y dice lo que afirmamos.
- [ ] Ninguna fila es de otro reto (o está justificada como riesgo).
- [ ] Los 5 incidentes (02, 07, 15, 20, 27) explicados en sección 2 con pasos para reproducir.
- [ ] 3.3 tiene ≥ 5 eventos con: nombre, publicador, suscriptores, datos, qué pasa si falla un consumidor; y separa comandos/consultas síncronas de eventos.
- [ ] 3.4 define versión de la API, qué expone y qué no, cómo evoluciona, y mecanismo de seguimiento justificado.
- [ ] 3.2 incluye tests de caracterización y feature toggles para volver atrás, en fases, para los tres puntos que usan el POS.
- [ ] La 3.1, la 3.3, la 3.4, los ADR y el C4 usan los mismos nombres (ACL, cola o bus, eventos) y dicen lo mismo sobre la comanda al POS.
- [ ] ADR-001 y ADR-002 con contexto (refs a D-xx/INC-xx), ≥ 2-3 opciones, decisión, gana/paga/riesgos.
- [ ] C4 de la arquitectura **propuesta**, los tres niveles se dibujan bien en GitHub / mermaid.live, cada uno con su tabla de elementos; componentes incluyen ACL, bus/cola, publicadores/suscriptores y API versionada.
- [ ] ≥ 3 riesgos con probabilidad/impacto y mitigación.
- [ ] Portada con autoría por sección y nombres reales; `node unir.mjs` no avisa líneas pendientes.
- [ ] La propuesta no rompe `pnpm test:contrato` (o se explica por qué cambia un comportamiento).
