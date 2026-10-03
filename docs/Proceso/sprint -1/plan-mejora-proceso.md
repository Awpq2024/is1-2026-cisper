# Plan de Mejora de Proceso - Semana 7

**Proyecto:** CISPER (`is1-2026-cisper`)  
**Entrada:** cierre de Sprint 1 y Sprint Retrospective  

## 1. Fricciones y cuellos de botella que originan el plan

### CB-01 - Demora en primera revision de Pull Request
- Evidencia: el PR #2 recibio su primer comentario aproximadamente 26 horas despues de su apertura.
- Espera observada: **26 h = 1.08 dias**.
- Acuerdo afectado: primera revision dentro de 24 horas.
- Clasificacion: **transferencia entre personas**.

### FR-02 - Falta de historial suficiente de tiempos por columna
- Evidencia: el material de Sprint 1 no conserva un historial completo para calcular de forma auditable el tiempo de permanencia de todos los elementos en cada columna.
- Tratamiento: no se inventan dias de espera. La ausencia de historial se registra como **friccion de herramienta**.

### FR-03 - Ambiguedad de requisitos antes de desarrollo
- Evidencia: el Issue #12 mantuvo dudas sobre los atributos `rssi` y `ubicacion` del payload RFID.
- Tratamiento: reforzar la puerta DoR para que una historia no pase a `Listo` mientras conserve deuda de especificacion sin supuesto temporal documentado.

## 2. Contraste de acciones de la Semana 6

| Accion Semana 6 | Estado al cierre | Evidencia / causa |
|---|---|---|
| Alertas de PR sin revision a las 12 h en Discord | No verificada como implementada | No se dispone de evidencia de automatizacion/configuracion en el material entregado; se mantiene como accion del Sprint 2. |
| Estandarizar `.env.example` para Jest/SonarCloud | No verificada como implementada | No se dispone de commit verificable en el material entregado; se programa para Semana 8. |

## 3. Acciones de mejora

| ID | Accion | Friccion / evidencia | Responsable | Entrada | Indicador de verificacion |
|---|---|---|---|---|---|
| AM-01 | Implementar alerta temprana y regla de revision de PR | PR #2 espero 26 h antes del primer comentario | Axel Wilber Pari Quispe | Sprint 2 | Al menos 90 % de PR reciben primer comentario en menos de 24 h. |
| AM-02 | Estandarizar `.env.example` y documentar ejecucion de Jest/SonarCloud | Configuracion local no uniforme y falta de evidencia verificable de la accion previa | Eddy Jeanpierre Mamani Gonzales | Semana 8 | Los 4 integrantes ejecutan pruebas y analisis siguiendo solo la documentacion del repositorio. |
| AM-03 | Reforzar la puerta DoR para historias RFID | Issue #12 presento dudas de `rssi` y `ubicacion` antes de completar preparacion | Dharien Anthony Llanos Quispe | Sprint 2 | 100 % de elementos que pasan a `Listo` tienen criterios verificables y, si existe deuda, registran que falta, destinatario y supuesto temporal. |

## 4. Seguimiento

Cada accion se registra como elemento visible en GitHub Projects con responsable individual. En la revision correspondiente se comparara el valor del indicador con la meta declarada. Una accion sin indicador no se considera mejora verificable.
