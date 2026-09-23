# Acta de Retrospectiva de Medio Sprint — Sprint 1 (Semana 6)

**Fecha:** 21 de septiembre de 2026  
**Marco de Referencia:** Inspección de los 5 elementos del equipo conforme a la Guía de Scrum [Schwaber y Sutherland, 2020].

---

## 1. Registro de Fricciones con Evidencia Observable

| # | Fricción Reportada | Evidencia Observable (Evento y Fecha) | Elemento Inspeccionado [Schwaber & Sutherland, 2020] |
| :---: | :--- | :--- | :---: |
| **F-01** | Retraso en la primera revisión de Pull Requests sobre cambios del controlador RFID. | PR #2 abierto el 16/09 a las 09:00 h recibió su primer comentario el 17/09 a las 11:00 h (26 h transcurridas). | **Procesos** |
| **F-02** | Falta de claridad en la configuración local de variables de entorno para ejecutar pruebas Jest en SonarCloud. | El 18/09/2026 la ejecución del pipeline falló por falta de `SONAR_TOKEN` en el entorno local. | **Herramientas** |
| **F-03** | Ambigüedad en los atributos opcionales del payload RFID (`rssi` y `ubicacion`). | Discusión el 17/09 en el Issue #12 sin acordar el supuesto temporal exigido por el DoR. | **Definición de Preparado (DoR)** |

---

## 2. Acuerdos y Acciones de Mejora Concretas

| ID Acción | Acción de Mejora Acordada | Responsable | Ventana de Aplicación | Elemento Vinculado |
| :---: | :--- | :---: | :---: | :---: |
| **AM-01** | Configurar notificaciones de GitHub en Discord para alertar revisiones de PR pendientes al llegar a las 12 horas. | Axel Wilber Pari | **Sprint 1 — Segunda Mitad** | Herramientas / Procesos |
| **AM-02** | Incorporar un archivo `.env.example` estandarizado en la raíz del proyecto y documentar la ejecución de Jest. | Eddy Jeanpierre Mamani | **Sprint 1 — Segunda Mitad** | Herramientas |
| **AM-03** | Aplicar estrictamente la condición 7 del DoR: ningún Issue pasará a "En desarrollo" sin registrar su supuesto temporal. | Dharien Anthony Llanos | **Sprint 2** | Definición de Preparado (DoR) |

---

## 3. Modificación de Acuerdos de la Semana 3
* **Acuerdo Modificado:** Tiempo máximo de revisión de PRs (Ámbito: Revisión).
* **Versión Anterior:** *"Ningún Pull Request permanecerá más de 24 horas sin recibir un primer comentario de revisión"*.
* **Nueva Versión:** *"Ningún Pull Request permanecerá más de 12 horas hábiles sin un revisor asignado y notificación vía bot"*.
* **Causa / Evidencia:** Retraso detectado en el PR #2 (Fricción F-01) que demoró la integración de la rebanada vertical.