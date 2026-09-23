# Catálogo Priorizado de Deuda Técnica Heredada — SonarCloud

**Proyecto:** CISPER (`is1-2026-cisper`)  
**Fundamentación Técnica:** Clasificación efectuada bajo los indicadores de **SWEBOK v4.0 (§7, 2.3.1)**.

---

## Catálogo Priorizado de Hallazgos

| ID | Regla / Hallazgo SonarCloud | Dimensión SWEBOK v4.0 (§7, 2.3.1) | Severidad | Esfuerzo Estimado | Prioridad | Responsable Asignado |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **DT-01** | Peticiones HTTP en controlador RFID sin validación de esquema en la entrada (`payload` sin sanitizar). | **Código** | Alta | 2.0 h | **1 (Crítica)** | Luis Fabrizio Huacca |
| **DT-02** | Salto directo del Controlador a Persistencia en el módulo legacy sin pasar por Servicio/Dominio. | **Diseño** | Alta | 3.5 h | **2 (Alta)** | Dharien Anthony Llanos |
| **DT-03** | Ausencia de Mocks para la base de datos en las pruebas unitarias del Servicio RFID. | **Prueba** | Media | 2.0 h | **3 (Alta)** | Eddy Jeanpierre Mamani |
| **DT-04** | Uso de variables globales no consolidadas para la configuración del Lector RFID. | **Código** | Media | 1.0 h | **4 (Media)** | Axel Wilber Pari |