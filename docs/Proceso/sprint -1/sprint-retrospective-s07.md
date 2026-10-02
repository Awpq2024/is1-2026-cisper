# Sprint Retrospective — Sprint 1 (Semana 7)

**Proyecto:** CISPER (`is1-2026-cisper`)  
**Equipo:** Dharien Llanos, Luis Huacca, Eddy Mamani y Axel Pari.

> Este contenido sirve para construir el tablero en Miro y luego exportarlo para publicarlo en `/docs/proceso`.

## 1. Observaciones por integrante

| Integrante | Elemento inspeccionado | Observación con evidencia |
|---|---|---|
| Dharien Anthony Llanos Quispe | Procesos / Interacciones | El PR #2 tardó aproximadamente 26 horas en recibir su primer comentario, superando el acuerdo de revisión dentro de 24 horas. |
| Luis Fabrizio Huacca Huarzaya | Herramientas | La ejecución de pruebas/análisis se vio afectada por diferencias en la configuración local de variables de entorno, incluyendo `SONAR_TOKEN`. |
| Eddy Jeanpierre Mamani Gonzales | Procesos / DoR | El Issue #12 mantuvo una ambigüedad sobre los campos `rssi` y `ubicacion` del payload RFID, mostrando que la preparación del elemento debía quedar mejor documentada antes de desarrollo. |
| Axel Wilber Pari Quispe | Definition of Done | En el corte de medio sprint solo #10 y #11 se contabilizaron en la velocidad porque cumplían el DoD; #12 y #13 no sumaron puntos mientras seguían incompletos. |

## 2. Contraste de acciones de la Semana 6

### Acción previa 1
**Alertas de PR pendientes a las 12 horas en Discord.**  
Responsable: Axel Pari.  
Estado al cierre: **[VERIFICAR EN EL TABLERO: CUMPLIDA / NO CUMPLIDA]**.  
Evidencia: **[PEGAR ENLACE, CAPTURA O EVENTO]**.

### Acción previa 2
**Estandarizar `.env.example` y documentar la ejecución de Jest/SonarCloud.**  
Responsable: Eddy Mamani.  
Estado al cierre: **[VERIFICAR EN EL REPOSITORIO: CUMPLIDA / NO CUMPLIDA]**.  
Evidencia: **[PEGAR ARCHIVO/COMMIT]**.

## 3. Cuellos de botella

### CB-01 — Espera en revisión
**Dato:** 26 horas ≈ 1.08 días para el primer comentario del PR #2.  
**Clasificación:** transferencia entre personas.  
**Consecuencia:** retraso en el flujo hacia revisión e integración.

### CB-02 — Falta de historial suficiente por columna
Si GitHub Projects no permite reconstruir con evidencia los días de permanencia de cada elemento en cada columna, se registra esta carencia como una **fricción de herramienta**. No se inventan tiempos.

## 4. Resultado de la retrospectiva

El equipo acuerda:
1. Reducir el tiempo de primera revisión de Pull Requests.
2. Estandarizar la configuración necesaria para pruebas y análisis.
3. Evitar que historias con ambigüedades de especificación pasen a `Listo`.
4. Medir las acciones mediante indicadores verificables en el Sprint 2 o en la Semana 8.
