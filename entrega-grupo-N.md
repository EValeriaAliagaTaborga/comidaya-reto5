<!--
INSTRUCCIONES PARA EL EQUIPO: lo que está entre estos símbolos no se ve en GitHub, pero hay que borrarlo antes de entregar (ver checklist del README).
Para agregar filas a una tabla, escríbelas debajo de la última fila de TU tabla.
Cada sección tiene UN dueño. Edita solo tus secciones y no borres las líneas --- ni las líneas en blanco entre secciones.
Dueño de la portada: quien coordina el grupo. Se completa cuando se defina quién es A, B, C y D.
-->
# Proyecto final · ComidaYa · Reto 5: «Los restaurantes con POS y la app de repartidores»

---

## 0. Portada

| Campo | Valor |
|---|---|
| Grupo | N |
| Reto | 5 · «Los restaurantes con POS y la app de repartidores» · Legado y comunicación (S7–S8) |
| Fecha de entrega | 2026-12-18 |

**Integrantes y autoría.** Quién escribió cada sección (puede ser más de una persona por sección).

| Integrante | Rol en el grupo | Secciones que escribió |
|---|---|---|
| [nombre de B] | Arquitecto/a (decisiones, sección 4) | 3, 4 y sus fuentes en la 7 |
| [nombre de A] | Analista (diagnóstico, secciones 1 y 2) | 1 y sus fuentes en la 7 |
| [nombre de C] | Documentador/a (C4, sección 5) | 5 y sus fuentes en la 7 |
| [nombre de D] | Abogado/a del diablo (riesgos, sección 6) | 2, 6 y sus fuentes en la 7 |

---

## 1. Diagnóstico

<!-- Dueño: A (Analista) · rama a-diagnostico -->

Los problemas de arquitectura que encontramos **en la zona del reto 5** (`src/restaurantes/`, `src/carrito/`, `src/pedidos/`, `src/notificaciones/`, `src/repartidor/`, `src/reportes/`, `src/calificaciones/`, `public/app.js` y `simuladores/pos-legado.ts`). Uno por fila.

<!--
Pistas en el README, §5.
Una fila por problema, en una sola línea. Agrega o borra filas según lo que encuentres.
Formato: | D-01 | INC-02 o — | `src/archivo.ts:10-20` | principio | qué pasa y por qué | cómo lo comprobaste | impacto |
Un problema inventado o sin evidencia RESTA puntos.
-->

| ID | Incidente | Evidencia | Principio / patrón / atributo | Qué pasa y por qué | Cómo lo comprobaron | Impacto |
|---|---|---|---|---|---|---|
| D-01 | | | | | | |
| D-02 | | | | | | |
| D-03 | | | | | | |
| D-04 | | | | | | |
| D-05 | | | | | | |
| D-06 | | | | | | |
| D-07 | | | | | | |
| D-08 | | | | | | |
| D-09 | | | | | | |
| D-10 | | | | | | |

---

## 2. Relación incidentes → causas

<!-- Dueño: D (Abogado/a del diablo) · rama d-incidentes-riesgos -->

<!--
"Cómo se reproduce": se puede llenar desde el principio (pasos exactos con curl, Postman o cambios en los simuladores).
"Lo explica": los IDs D-xx de la sección 1. Si A todavía no terminó, usa lo que haya y completa después.
Si un incidente no se logra explicar: "no explicado" y qué intentaron.
-->

| Incidente | Lo explica | Cómo se reproduce (pasos o petición) |
|---|---|---|
| INC-02 | | |
| INC-07 | | |
| INC-15 | | |
| INC-20 | | |
| INC-27 | | |

---

## 3. Propuesta

<!-- Dueño: B (Arquitecto/a) · rama b-propuesta-adr. Los títulos 3.1 a 3.4 son los que pide la ficha del reto: no cambiarlos. -->

La propuesta de arquitectura para resolver lo que diagnosticamos.

### 3.1 Capa anticorrupción para el POS

<!-- Qué traduce (códigos, nombres, precios, disponibilidad, comandas), dónde vive, qué modelo expone hacia ComidaYa y qué hace cuando el POS está lento o caído. -->

[escribir aquí]

### 3.2 Plan Strangler

<!-- Fases para retirar el acceso directo al POS desde los tres lugares que lo usan, con tests de caracterización antes de cambiar y feature toggles para volver atrás. -->

| Fase | Qué se cambia | Tests de caracterización | Feature toggle / cómo se vuelve atrás |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |

### 3.3 Catálogo de eventos

<!-- Al menos 5 eventos del ciclo de vida del pedido: nombre, quién lo publica, quién lo escucha, qué datos lleva y qué pasa si un consumidor falla. Separar lo que es comando o consulta síncrona de lo que es evento asíncrono. -->

| Evento | Quién lo publica | Quién lo escucha | Qué datos lleva | Qué pasa si un consumidor falla |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

**Síncrono o asíncrono al confirmar un pedido**

| Paso | Tipo (comando / consulta síncrona / evento asíncrono) | Por qué |
|---|---|---|
| | | |

### 3.4 Contratos con otros sistemas

<!-- La API para la app de repartidores (versión, qué datos expone y cuáles no, cómo se evoluciona sin romper) y cómo se resuelve el seguimiento del pedido en tiempo real (polling, SSE, WebSocket, push…) con su justificación. -->

**API para la app de repartidores**

[escribir aquí]

**Seguimiento del pedido en tiempo real**

[escribir aquí]

---

## 4. Decisiones (ADR)

<!-- Dueño: B (Arquitecto/a) · rama b-propuesta-adr. Registran las decisiones que B ya tomó en la sección 3. -->

### ADR-001 · [Título en forma de decisión sobre la integración con el POS legado: ACL, sincronización y caché de la carta]

- **Estado:** Propuesta
- **Atributos de calidad afectados:** …

**Contexto.** Qué pasa en ComidaYa y por qué hay que decidir (hechos, con referencia a D-xx o INC-xx).

**Opciones consideradas.**
1. **Opción A.** …
2. **Opción B.** …
3. **Opción C.** …

**Decisión.** "Usamos…", "No usamos…".

**Consecuencias.**
- **Gana:** …
- **Paga:** … (siempre hay algo)
- **Riesgos:** … y cómo se detectarían.

### ADR-002 · [Título en forma de decisión sobre la comunicación entre módulos al confirmar un pedido: síncrona o asíncrona y garantías de entrega]

- **Estado:** Propuesta
- **Atributos de calidad afectados:** …

**Contexto.** Qué pasa en ComidaYa y por qué hay que decidir (hechos, con referencia a D-xx o INC-xx).

**Opciones consideradas.**
1. **Opción A.** …
2. **Opción B.** …
3. **Opción C.** …

**Decisión.** "Usamos…", "No usamos…".

**Consecuencias.**
- **Gana:** …
- **Paga:** … (siempre hay algo)
- **Riesgos:** … y cómo se detectarían.

---

## 5. Diagrama C4

<!-- Dueño: C (Documentador/a) · rama c-c4 -->

Los tres niveles, **con la arquitectura que proponemos** (no la v0).

<!--
Probar cada diagrama en https://mermaid.live (GitHub también los dibuja en la vista previa del archivo).
Los esqueletos de abajo son solo un punto de partida: cambien, agreguen y quiten lo que haga falta.
Los componentes del nivel 3 los fija la ficha del reto (ACL del POS, cola o bus de eventos, publicadores y suscriptores, API versionada). Se pueden dibujar desde el principio; al final, ajusta los nombres a lo que escribió B en la sección 3.
-->

### 5.1 Contexto (nivel 1)

Quién usa ComidaYa y con qué sistemas externos habla.

```mermaid
C4Context
  title ComidaYa · Contexto
  Person(cliente, "Cliente")
  System(comidaya, "ComidaYa")
  System_Ext(pos, "POS legado")
  System_Ext(pasarela, "Pasarela de pago QR")
  System_Ext(mapas, "Proveedor de mapas")
  System_Ext(push, "Servicio de notificaciones push")
  System_Ext(appRep, "App de repartidores")
  Rel(cliente, comidaya, "Pide comida")
```

| Elemento | Tipo (persona / sistema / sistema externo) | Relación principal |
|---|---|---|
| | | |

### 5.2 Contenedores (nivel 2)

Qué se ejecuta y dónde están los datos.

```mermaid
C4Container
  title ComidaYa · Contenedores
  Person(cliente, "Cliente")
  System_Boundary(comidaya, "ComidaYa") {
    Container(web, "Frontend web", "HTML + JavaScript")
    Container(api, "API", "NestJS 11")
  }
  Rel(cliente, web, "Usa")
  Rel(web, api, "HTTPS/JSON")
```

| Contenedor | Tecnología | Responsabilidad | Se comunica con (protocolo) |
|---|---|---|---|
| | | | |

### 5.3 Componentes (nivel 3) de la zona del reto

<!-- Incluir: la ACL del POS, el bus o cola de eventos, los publicadores y suscriptores, y la API versionada para repartidores. -->

```mermaid
C4Component
  title ComidaYa · Componentes
  Container_Boundary(api, "API") {
    Component(pedidos, "Pedidos", "NestJS")
  }
```

| Componente | Responsabilidad | Depende de |
|---|---|---|
| | | |

---

## 6. Riesgos y trade-offs

<!-- Dueño: D (Abogado/a del diablo) · rama d-incidentes-riesgos. Mínimo tres. Los problemas de otros retos que afecten la propuesta se mencionan aquí. -->

| Riesgo o trade-off | Probabilidad / impacto | Cómo se mitiga o cómo se detectaría |
|---|---|---|
| | | |
| | | |
| | | |

---

## 7. Fuentes

<!--
Dueño: cada uno, solo bajo el subtítulo de SUS secciones. Reemplaza las dos líneas de ejemplo.
Deja las líneas en blanco entre subtítulos: así Git une los cambios de todos sin conflictos.
-->

Las fuentes que usamos en cada sección. Cuando usamos IA, decimos para qué y qué verificamos nosotros.

<!-- A -->
**1. Diagnóstico**

- Fuentes: [guías de sesión, documentación, artículos… que usaste para esta sección]
- IA: [para qué la usaste y qué verificaste tú, o «no usamos IA»]

<!-- D -->
**2. Relación incidentes → causas**

- Fuentes: [guías de sesión, documentación, artículos… que usaste para esta sección]
- IA: [para qué la usaste y qué verificaste tú, o «no usamos IA»]

<!-- B -->
**3. Propuesta**

- Fuentes: [guías de sesión, documentación, artículos… que usaste para esta sección]
- IA: [para qué la usaste y qué verificaste tú, o «no usamos IA»]

<!-- B -->
**4. Decisiones (ADR)**

- Fuentes: [guías de sesión, documentación, artículos… que usaste para esta sección]
- IA: [para qué la usaste y qué verificaste tú, o «no usamos IA»]

<!-- C -->
**5. Diagrama C4**

- Fuentes: [guías de sesión, documentación, artículos… que usaste para esta sección]
- IA: [para qué la usaste y qué verificaste tú, o «no usamos IA»]

<!-- D -->
**6. Riesgos y trade-offs**

- Fuentes: [guías de sesión, documentación, artículos… que usaste para esta sección]
- IA: [para qué la usaste y qué verificaste tú, o «no usamos IA»]
