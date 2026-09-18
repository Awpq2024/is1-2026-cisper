# Definition of Ready (DoR) — CISPER

## 1. Propósito

La Definición de Preparado establece las condiciones que debe cumplir un elemento de trabajo antes de pasar a estado **Listo** y comenzar su desarrollo.

El DoR es una decisión del equipo CISPER y no corresponde a un compromiso definido por la Guía de Scrum.

## 2. Condiciones de entrada

Un elemento puede pasar a **Listo** únicamente cuando cumple todas las siguientes condiciones:

- [ ] Tiene un título claro que identifica la funcionalidad, corrección o tarea.
- [ ] Incluye una descripción suficiente para que otro integrante entienda qué debe realizarse.
- [ ] Incluye al menos un criterio de aceptación verificable.
- [ ] Identifica el componente, endpoint o parte del sistema afectada.
- [ ] Tiene un responsable asignado antes de comenzar el desarrollo.
- [ ] Sus dependencias están identificadas.
- [ ] Si existe deuda de especificación, el Issue declara obligatoriamente:
  - [ ] Qué información falta.
  - [ ] A quién debe consultarse.
  - [ ] Qué supuesto temporal utilizará el equipo mientras obtiene respuesta.
- [ ] El elemento está registrado en GitHub Projects y ha pasado a estado **Listo** antes de comenzar su implementación.

## 3. Regla de deuda de especificación

**Ningún elemento entra al Sprint si su deuda de especificación no declara destinatario y supuesto temporal.**

## 4. Elemento detenido por el DoR

### Elemento

**Definir e implementar la validación definitiva del payload de `POST /api/v1/lecturas`.**

### Deuda existente

Aún está pendiente definir si para registrar una lectura RFID debe ser obligatorio solamente el `epc` o también los campos:

- `lectorId`
- `fechaHora`
- `ubicacion`
- `rssi`

### Destinatario

Docente responsable del proyecto / responsable de requisitos.

### Estado en la puerta DoR

**DETENIDO / NO LISTO**

Para que el elemento pueda pasar a **Listo**, el Issue debe declarar además el supuesto temporal que utilizará el equipo mientras la decisión definitiva siga pendiente.

## 5. Plantilla mínima de Issue

```markdown
# Descripción
¿Qué se debe implementar o corregir?

# Criterios de aceptación
- [ ] Criterio 1
- [ ] Criterio 2

# Componente afectado
Endpoint / módulo / componente:

# Responsable
Integrante asignado:

# Dependencias
- Ninguna / indicar cuáles

# Deuda de especificación
¿Existe deuda?: Sí / No

Si existe:
- Qué falta:
- Destinatario:
- Supuesto temporal:

# Evidencia esperada
Prueba / PR / archivo / salida de ejecución:
```
