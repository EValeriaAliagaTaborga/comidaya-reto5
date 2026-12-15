# ComidaYa · Reto 5 «Legado y comunicación» · Plan de trabajo del grupo

> Grupo de 4 · trabajo 100 % asíncrono, sin reuniones · **entrega: viernes 18 de diciembre de 2026**.
> Este README es para el equipo, **no es la entrega**. La entrega se arma con `node unir.mjs` a partir de la carpeta `secciones/`.
> Las rutas como `src/...` o `docs/...` se refieren al proyecto **comidaya** del curso (este repo no incluye su código).

## ▶ Empieza aquí

**Cada persona escribe secciones completas del documento.** Cada sección es un archivo, y cada archivo tiene un solo dueño. Nadie toca el archivo de otro.

| Persona | Rol (lo pide la plantilla) | Escribe | Peso en la nota | Necesita de otro |
|---|---|---|---|---|
| **A** | Analista | [`01-diagnostico.md`](secciones/01-diagnostico.md) | 30 % | Nada |
| **B** | Arquitecto/a | [`03-propuesta.md`](secciones/03-propuesta.md) y [`04-adr.md`](secciones/04-adr.md) | 40 % | Nada obligatorio. Le sirve leer el diagnóstico de A |
| **C** | Documentador/a | [`05-c4.md`](secciones/05-c4.md) y [`00-portada.md`](secciones/00-portada.md) | 15 % | Solo al final: ajustar nombres del C4 a lo que escribió B |
| **D** | Abogado/a del diablo | [`02-incidentes.md`](secciones/02-incidentes.md), [`06-riesgos.md`](secciones/06-riesgos.md), [`07-fuentes.md`](secciones/07-fuentes.md) y armar la entrega | 15 % | Una columna de la sección 2 usa los IDs del diagnóstico de A |

Decidan en el grupo quién es A, B, C y D. **B tiene la parte más pesada (40 %)**: conviene que sea quien tenga más tiempo esta semana.

```mermaid
flowchart LR
  A(["A · Analista"]):::persona --> S1["1. Diagnóstico"]:::seccion
  B(["B · Arquitecto/a"]):::persona --> S3["3. Propuesta"]:::seccion
  B --> S4["4. ADR"]:::seccion
  C(["C · Documentador/a"]):::persona --> S5["5. Diagrama C4"]:::seccion
  C --> S0["0. Portada"]:::seccion
  D(["D · Abogado/a del diablo"]):::persona --> S2["2. Incidentes → causas"]:::seccion
  D --> S6["6. Riesgos"]:::seccion
  D --> S7["7. Fuentes"]:::seccion

  S1 -. "IDs D-xx" .-> S2
  S3 -. "nombres de componentes" .-> S5
  S3 -. "se lee para los riesgos" .-> S6

  S0 & S1 & S2 & S3 & S4 & S5 & S6 & S7 --> U["D une todo con<br/>node unir.mjs"]:::final --> E(["Entrega · viernes 18"]):::final

  classDef persona fill:#eeedfe,stroke:#534ab7,color:#26215c
  classDef seccion fill:#e6f1fb,stroke:#185fa5,color:#042c53
  classDef final fill:#185fa5,stroke:#042c53,color:#ffffff
```

Las flechas sólidas dicen quién escribe qué. Las punteadas son las únicas tres cosas que una sección toma de otra (ver §3).

### Cómo editar tu archivo (desde el navegador, sin instalar nada)

1. Haz clic en tu archivo (en la tabla de arriba).
2. Haz clic en el lápiz ✏️ (arriba a la derecha).
3. Reemplaza los textos entre corchetes, por ejemplo `[escribir aquí]`, y llena las celdas vacías de las tablas (entre los `|`). Puedes agregar o borrar filas.
4. Lo que está entre `<!--` y `-->` son instrucciones para ti: déjalas, no salen en la entrega.
5. Botón verde **Commit changes** → escribe algo como `A: diagnóstico POS` → **Commit changes**. Listo.

Para ver cómo queda, usa la pestaña **Preview** mientras editas.

---

## 1. Qué pide el curso y qué decidimos nosotros

- 📌 **Requisito**: lo pide el material del curso. No se negocia.
- 💡 **Decisión del grupo**: es nuestra forma de organizarnos. Se puede cambiar si el grupo lo decide.

| Qué | Tipo | Fuente y por qué |
|---|---|---|
| Entregar **un solo archivo Markdown** con la estructura de la plantilla, sin cambiar números ni títulos de las secciones | 📌 | `docs/retos/README.md` (regla 2) y `docs/entrega/plantilla-entrega.md:3-4`. El documento se corrige comparándolo sección por sección con la solución del docente |
| Diagramas en **Mermaid** dentro del archivo | 📌 | `docs/entrega/plantilla-entrega.md:5` |
| Las subsecciones 3.1 a 3.4, los ADR-001 y ADR-002 y lo que debe tener el C4 | 📌 | `docs/retos/reto-5-legado-comunicacion.md:23-37` |
| Explicar los incidentes INC-02, 07, 15, 20 y 27 | 📌 | `docs/retos/reto-5-legado-comunicacion.md:11` |
| **Los 4 roles** y la sección que le toca a cada uno: Analista (1 y 2), Arquitecto/a (4), Documentador/a (5), Abogado/a del diablo (6) | 📌 | Portada de la plantilla, `docs/entrega/plantilla-entrega.md:21-26`. En la portada hay que poner quién tiene cada rol |
| Decir **quién escribió cada sección** | 📌 | `docs/entrega/plantilla-entrega.md:19`, que además permite «más de una persona por sección» |
| Cada problema con `archivo:línea`; un problema inventado o sin evidencia **resta** | 📌 | `docs/retos/README.md` (reglas 4 y 6) y `docs/entrega/plantilla-entrega.md:34,45` |
| Solo cuentan los problemas de **nuestra zona** (reto 5) | 📌 | `docs/retos/README.md` (regla 3) |
| Decir en la sección 7 **para qué** usamos IA | 📌 | `docs/retos/README.md` (regla 6) |
| Una persona por sección completa | 💡 | Para que nadie dependa de que otro termine una parte de «su» sección. Ver §3 |
| Quién escribe las secciones que la plantilla no asigna (0, 3 y 7), y el cambio de dueño de la sección 2 | 💡 | Ver §3 |
| Un archivo por sección y el script `unir.mjs` | 💡 | Para editar en Git sin conflictos. El resultado sigue siendo el único Markdown que se exige. Ver §4 |

---

## 2. Qué hay que entregar

Pesos de `docs/retos/README.md` («Cómo se califica»); contenido de la ficha `docs/retos/reto-5-legado-comunicacion.md`.

| Sección | Peso | Qué pide el reto 5 | Quién |
|---|---|---|---|
| 0. Portada | — | Integrantes, rol y **quién escribió qué** | C |
| 1. Diagnóstico | **30 %** | Problemas de la zona, cada uno con `archivo:línea`, principio, mecanismo, cómo se comprobó e impacto | A |
| 2. Incidentes → causas | 10 % | INC-02, INC-07, INC-15, INC-20, INC-27: qué fila del diagnóstico los explica y cómo se reproducen | D |
| 3. Propuesta | **30 %** | 3.1 Capa anticorrupción para el POS · 3.2 Plan Strangler · 3.3 Catálogo de eventos (≥ 5, separar síncrono/asíncrono) · 3.4 Contratos con otros sistemas (API para repartidores versionada + seguimiento en tiempo real) | B |
| 4. ADR | 10 % | ADR-001 Integración con el POS legado (ACL, sincronización, caché de carta) · ADR-002 Comunicación al confirmar un pedido (síncrona/asíncrona, garantías de entrega) | B |
| 5. C4 | 15 % | Contexto (POS, pasarela, mapas, push, app de repartidores como externos) · Contenedores · Componentes: ACL del POS, bus o cola de eventos, publicadores y suscriptores, API versionada | C |
| 6. Riesgos | 5 % | Mínimo 3 | D |
| 7. Fuentes | — | Para qué usamos IA y qué verificamos | D |

**Cómo se califica** (`docs/retos/README.md`, línea 35): el diagnóstico por **cobertura** (cuántos problemas de la zona encontramos) y **precisión** (cuántas filas son reales y tienen evidencia). La propuesta, los ADR, el C4 y los riesgos se comparan por **ideas clave**: la idea tiene que estar y estar justificada, no importan las palabras.

**Zona de código del reto:** `src/restaurantes/`, `src/carrito/`, `src/pedidos/`, `src/notificaciones/`, `src/repartidor/`, `src/reportes/`, `src/calificaciones/`, `public/app.js`, `simuladores/pos-legado.ts`.

**Material:** Sesión 7 (caracterización, ACL, Strangler Fig, feature toggles) y Sesión 8 (síncrono/asíncrono, eventos, versionado, contratos). Ejemplo resuelto: `docs/entrega/ejemplo-entrega.md`.

---

## 3. Por qué este reparto

**Los roles los pide la plantilla (📌), y les asigna secciones.** Respetamos esa asignación: el Analista escribe el diagnóstico, el Arquitecto los ADR, el Documentador el C4 y el Abogado del diablo los riesgos.

**Una persona por sección completa (💡).** Si una sección la escriben varios, nadie puede darla por terminada hasta que llegue el último. Con un dueño por sección, si alguien se atrasa solo se atrasa su parte, y los demás pueden terminar la suya.

**Las secciones que la plantilla no asigna:**
- **Sección 3 (Propuesta) → B, el Arquitecto.** Los ADR de la sección 4 registran las decisiones de la propuesta: si los escribe la misma persona, no hay que esperar a nadie ni ponerse de acuerdo. Es la carga más grande (40 % de la nota), por eso conviene dársela a quien tenga más tiempo.
- **Sección 0 (Portada) → C, el Documentador.** Es corta y C tiene menos carga que A y B.
- **Sección 7 (Fuentes) → D.** Se escribe al final, preguntando a los demás qué usaron, y D es quien arma la entrega.

**La sección 2 pasa del Analista a D.** La plantilla se la asigna al Analista, pero permite varios autores por sección siempre que la portada diga quién escribió qué. La movemos porque:
- A se concentra en el diagnóstico, que vale 30 %.
- La sección 2 pide **reproducir los incidentes**, que es trabajo de verificación, propio del Abogado del diablo.
- Equilibra la carga: sin ella, D quedaría solo con riesgos y fuentes.

En la portada, A figura como Analista con la sección 1, y D con las secciones 2, 6 y 7.

### Las únicas tres dependencias

| Quién | Qué toma de otro | Si el otro se atrasa |
|---|---|---|
| D · sección 2 | Los IDs D-xx del diagnóstico de A, para la columna «Lo explica» | D llena primero «Cómo se reproduce», que no depende de nadie, y completa «Lo explica» con lo que haya |
| C · sección 5 | Los nombres que use B para la ACL, la cola o bus y la API | No bloquea: la ficha ya dice qué componentes van. C dibuja desde el principio y al final ajusta los nombres |
| D · sección 6 | La propuesta de B, para buscar riesgos | D empieza con riesgos que ya se conocen (por ejemplo, problemas de otros retos que afectan la propuesta) y completa al leer la sección 3 |

Nadie más depende de nadie. A y B pueden empezar ya.

**Una sola regla de coordinación:** cuando termines tu sección, avisa en el grupo («✅ sección 1 lista»). D arma la entrega el viernes con lo que haya.

---

## 4. Reglas del repo y cómo se arma la entrega

💡 **Por qué un archivo por sección.** El curso exige un solo archivo Markdown, pero si cuatro personas editan el mismo archivo en Git, los cambios chocan. Con un archivo por dueño nadie pisa a nadie, y `unir.mjs` junta todo en el orden y con los títulos de la plantilla.

- **Cada uno edita solo sus archivos.**
- Para comentar el trabajo de otro: un comentario en su commit o un *issue* corto. No edites su archivo.
- Las instrucciones para el equipo van en comentarios `<!-- ... -->`: GitHub no las muestra y el script las borra.
- Los diagramas Mermaid se ven dibujados en la vista previa de GitHub; para probarlos rápido, <https://mermaid.live>.

**Armar la entrega (D)**, con Node 24, el mismo del proyecto:

```
node unir.mjs 3      # 3 = número de grupo → crea entrega-grupo-3.md
```

El script avisa qué líneas siguen pendientes (`[escribir aquí]`, filas vacías, nombres sin completar).

**Atajos para gastar menos tiempo**
- Las pistas de la §5 ya traen archivo y línea: el trabajo es **confirmarlas y redactarlas**, no buscar desde cero.
- Solo D necesita levantar el sistema (para reproducir incidentes). Los demás pueden trabajar leyendo el código.
- Copien el nivel de detalle del `ejemplo-entrega.md` del curso.
- La IA está permitida para borradores (por ejemplo, el Mermaid del C4 o la redacción de un ADR). Verifiquen el resultado y avísenle a D para la sección 7.

---

## 5. Pistas para arrancar

Son puntos de partida que salen de leer el código: **confírmenlos antes de usarlos**, porque un problema que no existe resta.

### Para A (diagnóstico) y B (propuesta)

**POS legado: lo resuelven la 3.1, la 3.2 y el ADR-001** (INC-02, INC-15)
- **Tres lugares conocen el formato del POS:** `src/restaurantes/restaurantes.controller.ts:50-59`, `src/carrito/carrito.controller.ts:56-66` y `src/pedidos/pedidos.service.ts:145-156`. Si el POS cambia una columna, se rompen tres sitios.
- `parseFloat('35,50')` devuelve 35 → INC-02 (`restaurantes.controller.ts:57`, `carrito.controller.ts:64`).
- Conceptos del POS llegan a la pantalla: `categoria: 'POS'`, nombres en MAYÚSCULAS, códigos `PLT001` como id (`restaurantes.controller.ts:57`).
- El CSV se lee distinto en cada lugar (`disp === 'S'` frente a `disp.trim() === 'S'`).
- La carta se pide al POS en **cada** consulta, sin caché, sin timeout y sin manejo de error.
- La comanda se manda **síncrona** dentro de la confirmación (`pedidos.service.ts:148-156`) → INC-15.
- Los platos del POS se saltan la validación de disponibilidad (`pedidos.service.ts:74`).
- No hay tests de caracterización del POS (útil para la 3.2).

**Comunicación al confirmar un pedido: lo resuelven la 3.3 y el ADR-002** (INC-07, INC-15)
- Orden de `crear()` en `src/pedidos/pedidos.service.ts`: cobro (121) → stock (124-131) → repartidor OCUPADO (141-142) → comanda POS (148-156) → push (159-165) → **recién guarda el pedido** (189-191). Si el push falla, el cliente ya pagó, el pedido no se guarda y el repartidor queda ocupado → INC-07.
- `src/notificaciones/notificador.ts:16-18` lanza error y nadie reintenta; los avisos son `await` dentro del flujo principal.
- `cambiarEstado` y `cancelar` (`pedidos.service.ts:231-266`) no avisan a nadie: no hay eventos de cambio de estado.

**Contratos y consumidores: lo resuelve la 3.4** (INC-20, INC-27)
- Seguimiento por **polling cada 3 s** a `GET /api/pedidos/{id}` (`public/app.js:148-153`) → INC-20.
- `src/repartidor/repartidor.controller.ts:18-22` devuelve el pedido **completo** de `pedidos.json` (teléfono, pagoId, cupón, montos) → INC-27. La ruta no tiene versión (`/api/repartidor`, línea 16).
- `repartidor.controller.ts:35` pone el estado `EN_RUTA`, pero `ESTADOS` en `pedidos.service.ts:16` define `EN_CAMINO`: no hay un solo contrato de estados.
- `reportes.controller.ts:19` y `calificaciones.controller.ts:25` leen `pedidos.json` directamente → si alguien renombra un campo, se rompen la liquidación y las calificaciones (segunda parte de INC-27).

### Para D (incidentes y riesgos)

- Reproducir los 5 incidentes con los simuladores y anotar los pasos exactos para «Cómo se reproduce». Por ejemplo: INC-15 con `POS_LATENCIA_MS=8000` o `curl -X POST localhost:4101/_config -d '{"latenciaMs":8000}'`; INC-07 con `PUSH_FALLA=true`.
- Correr `pnpm test:contrato` y anotar qué comportamientos debe respetar la propuesta.
- **Regla 3:** los problemas de otros retos (comisión del 18 %, ver pedidos ajenos, contraseñas en claro, envío fijo de Bs 8 en `app.js:2`…) **no suman** en el diagnóstico; se mencionan en Riesgos solo si afectan la propuesta.

---

## 6. Checklist antes de entregar (D)

Cada punto sale de un requisito 📌 (plantilla, reglas de los retos o ficha del reto 5).

- [ ] Títulos y números de sección idénticos a la plantilla; subsecciones 3.1 a 3.4 con los títulos de la ficha.
- [ ] Toda fila D-xx tiene un `archivo:línea` que existe y dice lo que afirmamos.
- [ ] Ninguna fila es de otro reto (o está justificada como riesgo).
- [ ] Los 5 incidentes (02, 07, 15, 20, 27) explicados en la sección 2, con pasos para reproducirlos.
- [ ] 3.2 tiene fases, tests de caracterización y feature toggles para volver atrás, para los tres lugares que usan el POS.
- [ ] 3.3 tiene al menos 5 eventos con nombre, publicador, suscriptores, datos y qué pasa si falla un consumidor, y separa comandos y consultas síncronas de eventos.
- [ ] 3.4 define la versión de la API, qué expone y qué no, cómo evoluciona, y el mecanismo de seguimiento justificado.
- [ ] ADR-001 y ADR-002 con contexto (referencias a D-xx o INC-xx), opciones, decisión, y qué se gana, qué se paga y qué riesgos hay.
- [ ] C4 de la arquitectura **propuesta**: los tres niveles se ven bien en GitHub o mermaid.live, cada uno con su tabla; los componentes incluyen ACL, cola o bus, publicadores y suscriptores, y API versionada, con los mismos nombres que la sección 3.
- [ ] Al menos 3 riesgos con probabilidad, impacto y mitigación.
- [ ] Portada con nombres reales, rol y secciones de cada uno.
- [ ] `node unir.mjs N` no avisa líneas pendientes.
- [ ] La propuesta no rompe `pnpm test:contrato` (o se explica por qué cambia un comportamiento).
