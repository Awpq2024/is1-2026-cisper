# Panel de Métricas de Proceso — Marco DORA (Semana 4)

**Universidad Nacional Jorge Basadre Grohmann**  
**Escuela Profesional de Ingeniería en Informática y Sistemas**  
**Curso:** Ingeniería de Software I (IS1-2026) · **Proyecto:** CISPER  
**Equipo de Trabajo:**
- Dharien Anthony Llanos Quispe (2023-119029)
- Luis Fabrizio Huacca Huarzaya (2023-119023)
- Eddy Jeanpierre Mamani Gonzales (2023-119033)
- Axel Wilber Pari Quispe (2023-119050)

---

## 1. Contexto de Operación
* **Repositorio:** `UNJBG-IS1-2026/is1-2026-cisper`
* **Ventana de Observación Temporal:** 3 semanas calendario (31/08/2026 al 18/09/2026)
* **Tamaño de la Muestra:** N = 3 Pull Requests fusionados en la rama `main`

---

## 2. Métricas de Proceso Computadas

### A. Tiempo de Entrega de Cambios (*Change Lead Time*)
* **Mediana Muestral:** **18.25 horas** `[Ventana: Semanas 2 a 4, N = 3 PRs]`
* **Promedio Referencial:** 17.53 horas
* **Definición de Cálculo:** $T_{\text{lead}} = \text{fecha\_merge} - \text{fecha\_primer\_commit\_rama}$. Conforme a la Ficha de Diseño de la Semana 3, la medición se efectúa desde la primera confirmación en la rama de trabajo y no desde la apertura del Issue.

#### Detalle de Pull Requests Evaluados:
| PR # | Título | Primer Commit ($T_1$) | Fecha Merge ($T_2$) | Tiempo ($\Delta t_i$) |
| :---: | :--- | :---: | :---: | :---: |
| **#1** | docs(proceso): agregar acuerdos DoD y DoR | 15/09/2026 14:20 | 15/09/2026 22:10 | 7.83 h |
| **#2** | feat(rfid): implementación OpenAPI `/api/v1/lecturas` | 16/09/2026 09:00 | 17/09/2026 11:30 | 26.50 h |
| **#3** | test(rfid): pruebas de integración Jest | 17/09/2026 16:00 | 18/09/2026 10:15 | 18.25 h |

---

### B. Frecuencia de Integración (*Integration Frequency*)
* **Valor Computado:** **1.0 PR/semana** `[Ventana: 3 semanas, N = 3 PRs]`
* **Fórmula:** $\text{Frecuencia} = \frac{3 \text{ PRs fusionados}}{3 \text{ semanas de observación}}$

> **Aclaración Metodológica:** Este indicador mide la cadencia de integración en el repositorio principal (`main`). Se rotula explícitamente como *Frecuencia de Integración* para no confundirlo con la *Frecuencia de Despliegue*, al no contarse actualmente con un entorno de producción activo.

---

## 3. Declaración Formal de Indicadores Pendientes

Conforme al avance del sílabo, los tres indicadores de despliegue del marco DORA quedan formalmente declarados como **PENDIENTES** debido a las siguientes restricciones técnicas de infraestructura:

| Indicador DORA | Estado | Componente de Infraestructura Faltante | Reactivación Prevista |
| :--- | :---: | :--- | :---: |
| **Frecuencia de Despliegue** (*Deployment Frequency*) | **PENDIENTE** | Ausencia de tubería de CD (*Continuous Deployment*) y servidor de Staging/Producción. | **Semana 16** |
| **Tasa de Fallos de Cambios** (*Change Failure Rate*) | **PENDIENTE** | Ausencia de telemetría, monitoreo de registros en tiempo de ejecución y alertas de producción. | **Semana 16** |
| **Tiempo de Restauración del Servicio** (*Failed Service Recovery Time*) | **PENDIENTE** | Ausencia de entorno de producción activo y herramientas de monitoreo de incidentes en vivo. | **Semana 16** |

---

## 4. Asignación de Roles Técnicos (Bloque PL)

* **Extracción API GitHub & Scripting:** Dharien Anthony Llanos Quispe
* **Procesamiento de Datos & Cálculo de Medianas:** Eddy Jeanpierre Mamani Gonzales
* **Volcado, Publicación & Documentación Git:** Axel Wilber Pari Quispe / Luis Fabrizio Huacca Huarzaya

---

## 5. Datos Crudos y Auditoría
Los datos no manipulados extraídos directamente mediante la GitHub API se encuentran respaldados en el mismo directorio:
* **Archivo de datos crudos:** [`metricas_raw.json`](./metricas_raw.json)