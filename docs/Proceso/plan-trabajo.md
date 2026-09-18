# Plan de Trabajo actualizado — CISPER

## 1. Objetivo de la Semana 3

Dejar operativos en el repositorio y en GitHub Projects los acuerdos de equipo, la Definición de Terminado (DoD), la Definición de Preparado (DoR) y el filtro de entrada del trabajo comprometido para la Semana 4.

## 2. Flujo de trabajo en GitHub Projects

Se utilizarán los siguientes estados:

`Backlog → En preparación → Listo → En desarrollo → En revisión → En pruebas → Terminado`

### Significado de los estados

- **Backlog:** trabajo identificado, todavía no evaluado con el DoR.
- **En preparación:** se está completando información, criterios o resolviendo deuda.
- **Listo:** cumple todas las condiciones del DoR.
- **En desarrollo:** el trabajo ya comenzó y existe una rama asociada.
- **En revisión:** existe un Pull Request abierto.
- **En pruebas:** la implementación está completa y se comprueban los criterios del DoD.
- **Terminado:** cumple todos los criterios del DoD.

## 3. Actividades

| Actividad | Responsable | Evidencia esperada | Estado |
|---|---|---|---|
| Publicar acuerdos de equipo en `/docs/proceso` | `<asignar>` | `acuerdos-equipo.md` en el repositorio | Pendiente |
| Publicar Definition of Done | `<asignar>` | `definition-of-done.md` en el repositorio | Pendiente |
| Publicar Definition of Ready | `<asignar>` | `definition-of-ready.md` en el repositorio | Pendiente |
| Actualizar el Plan de Trabajo | `<asignar>` | `plan-trabajo.md` en el repositorio | Pendiente |
| Configurar estados del GitHub Project | `<asignar>` | Tablero visible con el flujo acordado | Pendiente |
| Crear o actualizar plantilla de Issue con campos del DoR | `<asignar>` | Plantilla disponible al crear Issues | Pendiente |
| Registrar deuda del endpoint `POST /api/v1/lecturas` | `<asignar>` | Issue con etiqueta `deuda-especificacion` | Pendiente |
| Cargar trabajo comprometido para Semana 4 | Equipo | Elementos visibles en el tablero | Pendiente |
| Detener al menos un elemento que incumpla el DoR | Equipo | Elemento en `En preparación` o equivalente | Pendiente |
| Aplicar el DoD de forma retroactiva a la rebanada de Semana 2 | Equipo | Resultado documentado en `definition-of-done.md` | Pendiente |
| Crear Pull Request de publicación | `<asignar>` | PR con revisión de otro integrante | Pendiente |
| Integrar cambios a `main` | Equipo | PR fusionado e historial del repositorio | Pendiente |

## 4. Elemento real detenido por la puerta de entrada

**Elemento:** Definir e implementar la validación definitiva del payload de `POST /api/v1/lecturas`.

**Motivo:** Existe una deuda de especificación respecto a qué campos deben ser obligatorios.

**Condición para pasar a Listo:** El Issue debe declarar qué falta, destinatario y supuesto temporal.

## 5. Evidencias de entrega

Completar antes de entregar:

- **Enlace al GitHub Project:** `<URL>`
- **Enlace al commit de publicación:** `<URL>`
- **Enlace al elemento detenido por el DoR:** `<URL>`
- **Enlace al Pull Request:** `<URL>`

## 6. Estructura esperada del repositorio

```text
/docs
└── proceso
    ├── acuerdos-equipo.md
    ├── definition-of-done.md
    ├── definition-of-ready.md
    └── plan-trabajo.md
```

## 7. Convención sugerida para publicar

Ejemplo de rama:

```bash
git checkout -b feature/proceso-s03
```

Ejemplo de commit:

```bash
git add docs/proceso
git commit -m "docs(proceso): agregar acuerdos DoD y DoR #<issue>"
```

Publicación de la rama:

```bash
git push -u origin feature/proceso-s03
```

Después de publicar la rama se debe crear un Pull Request, solicitar revisión de otro integrante y, una vez aprobado, integrarlo a `main`.
