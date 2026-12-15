## 3. Propuesta

La propuesta de arquitectura para resolver lo que diagnosticamos.

<!-- Responsable: B (Arquitecto/a). Los títulos 3.1 a 3.4 son los que pide la ficha del reto: no cambiarlos. -->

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
