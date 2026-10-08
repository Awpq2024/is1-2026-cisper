# Sprint Retrospective - Sprint 1 (Semana 7)

**Proyecto:** CISPER (`is1-2026-cisper`)  
**Equipo:** Dharien Llanos, Luis Huacca, Eddy Mamani, Axel Pari  

## 1. Observaciones con evidencia por integrante

| Integrante | Elemento inspeccionado | Observacion con evidencia |
|---|---|---|
| Dharien Anthony Llanos Quispe | Procesos | El Issue #12 mantuvo ambiguedad sobre `rssi` y `ubicacion`, mostrando que la preparacion debe cerrarse antes de pasar a `Listo`. |
| Luis Fabrizio Huacca Huarzaya | Definicion de Terminado | Solo #10 y #11 sumaron puntos al cierre porque cumplian el DoD; #12 y #13 quedaron fuera de la velocidad. |
| Eddy Jeanpierre Mamani Gonzales | Herramientas | La configuracion de variables de entorno para Jest/SonarCloud no estaba estandarizada y la accion de `.env.example` no quedo verificada como implementada. |
| Axel Wilber Pari Quispe | Interacciones | El PR #2 tardo aproximadamente 26 horas en recibir su primer comentario, superando el acuerdo de 24 horas. |

## 2. Inspeccion de los cinco elementos

- **Personas:** hubo distribucion de responsabilidades, pero se requiere reforzar la capacidad de respuesta para evitar que una revision dependa demasiado tiempo de una sola persona.
- **Interacciones:** la principal friccion observable fue la demora de 26 h en la primera revision del PR #2.
- **Procesos:** el flujo Backlog -> En preparacion -> Listo -> En desarrollo -> En revision -> En pruebas -> Terminado resulto util, pero el Issue #12 evidencio que la puerta DoR debe aplicarse con mayor disciplina.
- **Herramientas:** GitHub Projects permite visualizar estados, pero el historial disponible no permite reconstruir todos los tiempos de espera por columna; esta ausencia se registra como friccion de herramienta.
- **Definicion de Terminado:** funciono como regla de cierre: solo #10 y #11 fueron contabilizados en la velocidad final.

## 3. Cuellos de botella y fricciones

### CB-01 Revision de PR
- Espera: **26 h (1.08 dias)**.
- Tipo: **Transferencia entre personas**.
- Evidencia: primer comentario del PR #2 despues del limite acordado de 24 h.

### FR-02 Historial de tiempos insuficiente
- Dias de espera: **no calculables de forma auditable con la evidencia disponible**.
- Tipo: **Friccion de herramientas**.
- Decision: no inventar valores; registrar la falta de historial como problema a corregir.

### FR-03 Requisitos incompletos
- Evidencia: dudas del Issue #12 sobre `rssi` y `ubicacion`.
- Tipo: **Proceso / DoR**.

## 4. Resultado de la retrospectiva

El equipo acuerda llevar al plan de mejora tres acciones: reducir el tiempo de primera revision de PR, estandarizar la configuracion local de pruebas/analisis y reforzar la puerta DoR. Cada accion queda asociada a un responsable, momento de entrada e indicador verificable.
