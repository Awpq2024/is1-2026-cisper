# Expediente de auditoría ISO/IEC 29110 — Semana 8

**Proyecto:** CISPER  
**Equipo auditor:** CISPER  
**Equipo auditado previsto:** SIGIBE (confirmar la asignación indicada por el docente)  
**Estado:** expediente preparado; la auditoría cruzada queda pendiente de validación con evidencias.

## 1. Objetivo
Organizar la revisión de las condiciones de entrada, los resultados PM.O1–PM.O7 y SI.O1–SI.O7, los hallazgos, las acciones de mejora y la trazabilidad de la documentación del proyecto.

## 2. Criterios de registro
- Un resultado se marca como verificado solo después de abrir y revisar la evidencia.
- Las rutas candidatas deben contrastarse con el repositorio real.
- No se deben inventar enlaces, hashes de commits, firmas ni hallazgos atribuidos al equipo auditado.
- La preevaluación interna de CISPER no equivale a los resultados de una auditoría cruzada.
- Si no existe evidencia, registrar “No localizada” o “Pendiente”, según corresponda.

## 3. Condiciones de entrada — preevaluación interna

| ID | Condición | Estado preliminar | Observación |
|---|---|---|---|
| EC-01 | Acuerdo del proyecto documentado, aprobado y baselined antes del inicio | Parcial / verificar | Comprobar si existe acuerdo formal aprobado y baseline. |
| EC-02 | Estudio de factibilidad realizado antes del inicio | Pendiente de evidencia | Buscar el artefacto en el expediente del proyecto. |
| EC-03 | Equipo asignado y capacitado, incluido responsable de gestión | Parcial / verificar | Comprobar asignaciones y registros de capacitación. |
| EC-04 | Ciclo de desarrollo documentado | Evidencia por comprobar | Revisar el plan y el ciclo de vida registrado. |
| EC-05 | Recursos e infraestructura necesarios disponibles | Parcial / verificar | Comprobar herramientas, recursos e infraestructura prevista. |

## 4. Resultados del perfil básico — preevaluación CISPER

| ID | Área revisada | Estado preliminar | Evidencia que debe localizarse | Brecha por comprobar |
|---|---|---|---|---|
| PM.O1 | Planificación del proyecto | Parcial / verificar | Plan, tareas, recursos y criterios de aceptación | Aprobación formal del acuerdo y baseline. |
| PM.O2 | Seguimiento y control del proyecto | Parcial / verificar | Tablero, avances, métricas y registro de correcciones | Evidencia de seguimiento y aceptación. |
| PM.O3 | Gestión de cambios | Parcial / verificar | Solicitudes de cambio y evaluación de impacto | Registro formal de cambios y aprobaciones. |
| PM.O4 | Revisiones, acuerdos y seguimiento | Parcial / verificar | Actas, acuerdos y revisiones | Evidencia de revisión y seguimiento. |
| PM.O5 | Gestión de riesgos | Parcial / verificar | Registro de riesgos | Riesgos, responsables y tratamientos documentados. |
| PM.O6 | Gestión de versiones/configuración | Parcial / verificar | Repositorio, ramas, commits, PR y baselines | Estrategia de configuración/versionado documentada. |
| PM.O7 | Aseguramiento de calidad | Parcial / verificar | Revisiones, criterios de calidad y pruebas | Registros completos de verificación y validación. |
| SI.O1 | Implementación conforme al plan | Parcial / verificar | Plan, asignaciones, tareas y tablero | Trazabilidad tarea-ejecución-evidencia. |
| SI.O2 | Requisitos y trazabilidad | Parcial / verificar | Requisitos, contrato OpenAPI y criterios de aceptación | Matriz de trazabilidad y aprobación de requisitos. |
| SI.O3 | Arquitectura y diseño | Parcial / verificar | Diagramas, diseño e interfaces | Diseño aprobado y trazabilidad hacia requisitos. |
| SI.O4 | Construcción y pruebas unitarias | Parcial / verificar | Código fuente y pruebas unitarias | Resultados de pruebas trazables por componente. |
| SI.O5 | Integración y pruebas | Parcial / verificar | Pruebas de integración y registro de defectos | Informe de pruebas y defectos. |
| SI.O6 | Ensamblado del producto | Parcial / verificar | Versión del producto y documentación | Completar componentes/documentación pendientes. |
| SI.O7 | Verificación y validación | Parcial / verificar | Criterios, pruebas y revisiones | Registros de V&V para los productos de trabajo. |

## 5. Hallazgos internos propuestos para revisar

| ID | Observación por validar | Riesgo potencial | Acción propuesta |
|---|---|---|---|
| H-01 | El acuerdo, el cliente y los criterios de aceptación podrían no estar formalizados | Alcance y aceptación ambiguos | A8-01: revisar y formalizar el acuerdo y los criterios de aceptación. |
| H-02 | La trazabilidad entre requisitos, diseño, componentes y pruebas podría estar incompleta | Dificultad para demostrar cobertura | A8-03: elaborar o completar la matriz de trazabilidad. |
| H-03 | Los registros de riesgos y V&V podrían ser insuficientes | Riesgos y calidad sin seguimiento verificable | A8-02: documentar riesgos. A8-04: consolidar pruebas y registros V&V. |

Estos son puntos de revisión internos, no hallazgos confirmados de SIGIBE.

## 6. Plan de mejora propuesto

| ID | Acción | Responsable propuesto | Momento | Criterio de cierre |
|---|---|---|---|---|
| A8-01 | Formalizar acuerdo, alcance, entregables y criterios de aceptación | Dharien Anthony Llanos Quispe | Sprint 2 | Documento versionado y revisado por el equipo. |
| A8-02 | Crear registro de riesgos con probabilidad, impacto, responsable y tratamiento | Axel Wilber Pari Quispe | Sprint 2 | Riesgos activos con responsable y tratamiento. |
| A8-03 | Crear matriz requisito → diseño → componente → prueba | Luis Fabrizio Huacca Huarzaya | Sprint 2 | Requisitos del incremento enlazados a diseño, componente y prueba. |
| A8-04 | Consolidar registros de verificación/validación e informe de pruebas | Eddy Jeanpierre Mamani Gonzales | Unidad 2 | Cada prueba registra criterio, resultado y referencia. |
| A8-05 | Completar documentación y preparar aceptación cuando corresponda | Equipo CISPER | Unidad 2 | Versión documentada y aceptación registrada cuando proceda. |

Confirmar que los nombres y responsabilidades coincidan con la distribución real del equipo antes de publicar.

## 7. Estado de auditoría cruzada
- [ ] Confirmar equipo auditado y auditor asignado.
- [ ] Revisar las cinco condiciones de entrada.
- [ ] Revisar los catorce resultados PM/SI.
- [ ] Anotar la evidencia abierta y su ruta, URL o identificador.
- [ ] Registrar los hallazgos realmente recibidos.
- [ ] Acordar acciones, responsables y seguimiento.
- [ ] Completar el Anexo A según lo ocurrido en la sesión.
- [ ] Actualizar el índice de trazabilidad con referencias reales.

## 8. Conclusión
Este expediente organiza la documentación y las brechas que deben revisarse. No declara una auditoría final ni conformidad definitiva hasta que las evidencias hayan sido examinadas y se hayan registrado los resultados de la sesión.
