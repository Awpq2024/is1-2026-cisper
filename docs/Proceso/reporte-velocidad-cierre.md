# Reporte de velocidad de cierre y burndown final - Sprint 1

**Proyecto:** CISPER  
**Curso:** Ingeniería de Software I (IS1-2026)  
**Sprint:** Sprint 1  
**Duración:** 2 semanas  
**Inicio:** 15/09/2026  
**Puntos comprometidos:** 21 pts  
**Puntos cerrados con Definición de Terminado (DoD):** 8 pts  
**Velocidad de cierre:** **8 pts**  
**Puntos pendientes al cierre:** 13 pts  

## 1. Criterio de cálculo

La velocidad de cierre considera únicamente los puntos de los elementos que cumplen completamente la Definición de Terminado (DoD). Los elementos en desarrollo o preparación no aportan puntos a la velocidad.

## 2. Estado de los elementos del Sprint 1

| Issue | Elemento | Puntos | Estado al cierre | Cumple DoD | Puntos que aportan |
|---|---|---:|---|---|---:|
| #10 | Configurar contrato OpenAPI y rutas de /api/v1/lecturas | 5 | Terminado | Sí | 5 |
| #11 | Implementar prueba de integración inicial con Jest | 3 | Terminado | Sí | 3 |
| #12 | Validación de payload RFID (EPC, lectorId, RSSI) | 5 | En desarrollo | No | 0 |
| #13 | Integración de Servicio RFID con capa de Persistencia | 8 | En preparación | No | 0 |

## 3. Velocidad final

**Velocidad de cierre = 5 pts (#10) + 3 pts (#11) = 8 pts**

Quedaron pendientes **13 pts**, correspondientes a #12 (5 pts) y #13 (8 pts).

## 4. Burndown final

El burndown se consolidó a partir de los hitos de cierre documentados del Sprint y del estado final de los elementos. Cuando no existe un nuevo elemento que cumpla DoD, el valor de puntos pendientes se mantiene.

| Día | Puntos ideales | Puntos reales pendientes | Observación |
|---:|---:|---:|---|
| 1 | 21.0 | 21.0 | Inicio del Sprint 1 |
| 2 | 18.9 | 21.0 | Trabajo inicial; sin elementos con DoD |
| 3 | 16.8 | 16.0 | Issue #10 terminado (+5 pts) |
| 4 | 14.7 | 13.0 | Issue #11 terminado (+3 pts) |
| 5 | 12.6 | 13.0 | Corte de seguimiento: 8 pts completados |
| 6 | 10.5 | 13.0 | #12 continúa en desarrollo; #13 en preparación |
| 7 | 8.4 | 13.0 | Sin nuevos elementos que cumplan DoD |
| 8 | 6.3 | 13.0 | Se mantienen 13 pts pendientes |
| 9 | 4.2 | 13.0 | Sin nuevos cierres con DoD |
| 10 | 0.0 | 13.0 | Cierre del Sprint 1: 8/21 pts |

## 5. Lectura del cierre

La línea real finaliza por encima de la línea ideal. El equipo completa 8 de 21 puntos (38.1 %) y mantiene 13 puntos pendientes. El principal aprendizaje es que el trabajo avanzado no se contabiliza hasta cumplir completamente el DoD.

![Burndown final](./burndown-final-sprint1.png)
