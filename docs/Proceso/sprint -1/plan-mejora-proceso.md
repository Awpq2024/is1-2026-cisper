# Plan de Mejora de Proceso — Cierre Sprint 1 (Semana 7)

**Proyecto:** CISPER (`is1-2026-cisper`)  
**Curso:** Ingeniería de Software I (IS1-2026)

## 1. Evidencias que originan las mejoras

### E-01 — Espera en revisión de Pull Request
El PR #2 permaneció aproximadamente **26 horas (1.08 días)** antes de recibir su primer comentario de revisión, superando el acuerdo del equipo de realizar la primera revisión dentro de 24 horas.

**Clasificación:** transferencia entre personas.

### E-02 — Fricción de herramientas
Durante la Semana 6 se registraron problemas para ejecutar pruebas/análisis por falta de una configuración local uniforme de variables de entorno, incluyendo `SONAR_TOKEN`.

**Clasificación:** fricción de herramientas.

### E-03 — Ambigüedad en la preparación del trabajo
El Issue #12 presentó una duda sobre los atributos del payload RFID, especialmente `rssi` y `ubicacion`, lo que mostró la necesidad de registrar mejor las decisiones y supuestos antes de pasar un elemento a desarrollo.

**Clasificación:** proceso / Definition of Ready.

## 2. Acciones de mejora

| Acción | Cuello de botella / fricción y evidencia | Responsable | Entrada | Indicador de verificación |
|---|---|---|---|---|
| **AM-01: alerta temprana para PR sin revisión** | PR #2 esperó 26 h para su primera revisión. | Axel Wilber Pari Quispe | Sprint 2 | Al menos 90 % de los PR reciben primer comentario en menos de 24 h. |
| **AM-02: estandarizar configuración local** | Fallas de ejecución por variables de entorno no configuradas de forma uniforme. | Eddy Jeanpierre Mamani Gonzales | Semana 8 | Todos los integrantes pueden ejecutar pruebas y análisis siguiendo `.env.example` y la guía del repositorio sin configuración adicional no documentada. |
| **AM-03: reforzar la puerta DoR para historias RFID** | Ambigüedad del Issue #12 sobre campos del payload. | Dharien Anthony Llanos Quispe | Sprint 2 | 100 % de los elementos que pasan a `Listo` tienen criterios verificables y, si existe deuda de especificación, registran qué falta, destinatario y supuesto temporal. |

## 3. Seguimiento

Las acciones deberán registrarse también como elementos visibles en GitHub Projects, con responsable asignado. Su cumplimiento se revisará con los indicadores definidos arriba.

Si el tablero no conserva historial suficiente para calcular días de espera por columna, esa ausencia deberá registrarse como fricción de herramienta y como evidencia a corregir para el siguiente sprint.
