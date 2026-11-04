# Estándar de construcción del equipo CISPER — Semana 10

**Proyecto:** Plataforma web y API REST para gestión de inventario y lecturas masivas RAIN RFID  
**Lenguaje observado en el repositorio:** JavaScript / Node.js (CommonJS)  
**Módulo candidato:** servicio de lecturas RFID.

## 1. Propósito
Establecer reglas comunes para construir y revisar el módulo seleccionado, manteniendo su contrato y comportamiento observable durante la refactorización.

## 2. Reglas de construcción y verificación

| Regla | Fundamento / heurística | Verificación |
|---|---|---|
| Los nombres deben expresar intención. | Clean Code: nombres significativos. | Lectura del diff por otro integrante. |
| Cada función debe realizar una tarea coherente. | Clean Code: funciones pequeñas y enfocadas. | Revisar responsabilidades y complejidad. |
| Evitar parámetros innecesarios. | Clean Code: limitar argumentos. | Conteo de parámetros. |
| Evitar duplicar reglas de negocio. | Clean Code: evitar duplicación. | Inspección del módulo y revisión cruzada. |
| Evitar literales numéricos sin significado. | Clean Code: constantes con intención. | Inspección de constantes y literales. |
| No eliminar comentarios que expliquen decisiones no evidentes. | Clean Code: comentarios útiles. | Revisión del diff. |
| No ocultar errores ni silenciar advertencias sin justificación. | Mantenibilidad y trazabilidad. | Revisar salida de pruebas y diff. |
| Mantener el contrato público y el comportamiento observable. | Refactorización sin cambio funcional. | Comparar la misma prueba antes y después. |

## 3. Medidas que deben registrarse
La guía solicita cinco medidas comparables antes y después. Para este módulo se propone registrar, sobre las mismas funciones y con la misma herramienta:

1. Complejidad ciclomática.
2. Líneas de código ejecutables.
3. Profundidad máxima de anidamiento.
4. Número de parámetros.
5. Número de puntos de retorno.

El equipo debe fijar la herramienta, su versión y los umbrales antes de modificar el código. No se presentan valores calculados sin ejecutar el analizador.

## 4. Política de refactor
- Realizar cambios pequeños.
- Cada commit debe identificar la heurística aplicada.
- Ejecutar el mismo control de comportamiento tras cada cambio.
- Si cambia la salida observable, revertir ese cambio y registrarlo fuera del refactor.
- No añadir funcionalidades ni corregir defectos dentro del refactor.
- No cambiar la interfaz pública.
- Registrar por separado los hallazgos que queden fuera del alcance.

## 5. Ratificación
Este documento es una propuesta basada en la estructura observada del proyecto. El equipo debe revisarlo y ratificarlo antes de presentarlo como estándar acordado.
