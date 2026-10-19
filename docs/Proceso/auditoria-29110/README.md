# Auditoría cruzada ISO/IEC 29110 — SIGIBE 

> 
## 1. Identificación
- Equipo auditor del ejercicio: CISPER.
- Equipo auditado del ejercicio: SIGIBE.
- Alcance: resultados PM.O1–PM.O7 y SI.O1–SI.O7.
- Base real: documento técnico posterior de SIGIBE.
- Base hipotética: reconstrucción Semanas 1–8 incluida en este paquete.


## 2. Cinco condiciones de entrada — ejercicio
| Condición | Estado | Razón |
|---|---|---|
| Agreement / acuerdo de trabajo | Evidenciado en parte | Se supone acta y alcance, pero no aceptación formal verificable de cliente. |
| Viabilidad del proyecto | Evidenciado en parte | La solución técnica posterior muestra viabilidad de diseño; falta registro temprano verificable. |
| Equipo y responsabilidades | Evidenciado en parte | Se supone acta de roles; debe verificarse en el repositorio real. |
| Ciclo de vida documentado | Evidenciado en parte |  contiene semanas, DoR/DoD, Sprint y auditoría. |
| Recursos e infraestructura | Evidenciado en parte | El documento posterior describe GitHub, OpenAPI, Node/TypeScript, PostgreSQL y herramientas de calidad; fechas reales deben verificarse. |

## 3. Registro simulado de los 14 resultados
| Resultado | Estado simulado | Evidencia hipotética / base | Qué faltaría verificar realmente |
|---|---|---|---|
| PM.O1 | Evidenciado en parte | S01 acta + S03 DoR/DoD + S06 Sprint | Agreement aprobado, fechas y aceptación de cliente. |
| PM.O2 | Evidenciado en parte | tablero, Sprint, burndown y acciones S06–S07 | Historial real del tablero, cambios y cierre fechado. |
| PM.O3 | Evidenciado en parte | deuda técnica + acciones + cambios de OpenAPI | Change Requests reales con impacto y aprobación. |
| PM.O4 | Evidenciado en parte | retrospectivas y revisiones internas | Revisión con cliente/stakeholder y acuerdos fechados. |
| PM.O5 | Evidenciado en parte | riesgo de información clínica + R03 posterior + STRIDE | Registro formal de riesgos de proyecto con dueño y tratamiento durante S1–S8. |
| PM.O6 | Evidenciado en parte | GitHub, ramas, PR, baseline hipotética | Política real de baseline/release y tags verificables. |
| PM.O7 | Evidenciado en parte | DoD, quality gates, pruebas y revisión | Registros completos de Verification/Validation con fecha. |
| SI.O1 | Evidenciado en parte | S02 vertical slice + S06 Sprint | Asignación/ejecución completa y trazable de todas las tareas. |
| SI.O2 | Evidenciado en parte | OpenAPI, RF/RNF y trazabilidad posterior | Aprobación formal y trazabilidad fechada desde requisito. |
| SI.O3 | Evidenciado en parte | C4 L1/L2/L3 y diseño posterior | Baseline de diseño correspondiente a S1–S8 y su aprobación. |
| SI.O4 | Evidenciado en parte | esqueleto TypeScript, componentes y pruebas planificadas | commits de construcción y pruebas unitarias ejecutadas. |
| SI.O5 | Evidenciado en parte | integración API/backend/persistencia en diseño + test inicial simulado | resultados reales de integración y reporte de pruebas. |
| SI.O6 | Evidenciado en parte | repositorio, OpenAPI, documentación y artefactos | ensamblado fechado y evidencia de entrega/aceptación. |
| SI.O7 | Evidenciado en parte | quality gates, Jest/CI hipotético y criterios | registros completos de verificación y validación. |

## 4. Tres hallazgos prioritarios del ejercicio
**SIM-H01 — Agreement/cliente.** Aunque la solución técnica posterior es sólida, la simulación no demuestra aceptación formal del cliente durante S1–S8.

**SIM-H02 — Evidencia temporal.** El documento posterior demuestra qué terminó existiendo, pero no cuándo apareció cada artefacto durante las ocho prácticas.

**SIM-H03 — Verification/Validation.** Se describen quality gates, pruebas y criterios, pero la auditoría de proceso requiere registros fechados y verificables de su ejecución.

## 5. Acciones simuladas
| Acción | Responsable hipotético | Momento | Indicador |
|---|---|---|---|
| SIG-A8-01 Formalizar Agreement y aceptación | Equipo SIGIBE | Sprint 2 | Agreement versionado y aprobado. |
| SIG-A8-02 Consolidar registro de riesgos | Equipo SIGIBE | Sprint 2 | 100% riesgos activos con dueño, tratamiento y estado. |
| SIG-A8-03 Matriz RF/RNF→diseño→componente→prueba | Equipo SIGIBE | Sprint 2 | 100% ítems prioritarios trazables. |
| SIG-A8-04 Consolidar V&V records | Equipo SIGIBE | Unidad 2 | Registro fechado por prueba/artefacto. |

## 6. Conclusión
sugiere que SIGIBE tendría una base técnica fuerte y una madurez parcial de proceso, pero la auditoría real dependería de abrir su repositorio, tablero, historial y documentos fechados. No se declara conformidad, nivel ni porcentaje.
