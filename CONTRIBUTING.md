# CONTRIBUTING.md
# Guía de contribución - Proyecto CISPER

## 1. Objetivo

Esta guía establece las políticas y procedimientos que deben seguir los integrantes del proyecto CISPER para realizar cambios en el repositorio de manera ordenada, mantener un historial trazable y evitar la integración de modificaciones sin revisión.

## 2. Política de ramas

La rama principal del proyecto será `main`. Todo cambio deberá desarrollarse en una rama independiente.

### Convención de nombres

Se utilizarán los siguientes prefijos:

| Prefijo | Uso |
|---|---|
| `feat/` | Nuevas funcionalidades |
| `fix/` | Corrección de errores |
| `docs/` | Documentación |
| `refactor/` | Mejoras internas del código |
| `chore/` | Mantenimiento del proyecto |

Ejemplos:
- `feat/validacion-rfid`
- `fix/validacion-epc`
- `docs/guia-contribucion`
- `refactor/servicio-rfid`

### Reglas

- Cada integrante trabajará en una rama independiente.
- La duración máxima propuesta para una rama será de 5 días calendario, considerando la disponibilidad académica del equipo.
- Se permitirá un máximo de 4 ramas de trabajo abiertas simultáneamente.
- Si una tarea supera el tiempo establecido, deberá dividirse en cambios más pequeños o actualizarse en el tablero.
- Ningún integrante podrá realizar cambios directamente en `main`.
- Los cambios deberán integrarse mediante Pull Request.

**Fuente:** Forsgren, Humble y Kim (2018), capítulo 4, sobre desarrollo basado en tronco. El umbral de 5 días y el máximo de 4 ramas son acuerdos propuestos por el equipo, no requisitos fijos del curso.

**Verificación:** el responsable de integración comprobará los nombres, la antigüedad y la cantidad de ramas en GitHub.

## 3. Política de commits

Los mensajes de commit deberán describir claramente el cambio realizado.

### Formato

`tipo: descripcion breve`

### Tipos permitidos

| Tipo | Descripción |
|---|---|
| `feat` | Nueva funcionalidad |
| `fix` | Corrección de errores |
| `docs` | Cambios en documentación |
| `refactor` | Reorganización del código |
| `test` | Pruebas |
| `chore` | Mantenimiento |

### Reglas

- El mensaje deberá estar escrito en español.
- La primera línea tendrá un máximo de 50 caracteres.
- Se utilizará un verbo en modo imperativo.
- El mensaje deberá describir un cambio concreto.
- Cuando corresponda, deberá relacionarse con un elemento del tablero.
- No se aceptarán mensajes genéricos como `cambios`, `avance` o `actualizacion`.

### Ejemplos

- `feat: valida payload RFID`
- `fix: corrige lectura EPC`
- `docs: actualiza guia de instalacion`
- `refactor: separa servicio RFID`

**Fuente:** Chacon y Straub (2014), *Pro Git*, página 131. La relación con el tablero es un acuerdo del equipo.

**Verificación:** el revisor del Pull Request comprobará los mensajes en el historial de commits.

## 4. Política de etiquetas

Las etiquetas permitirán identificar versiones y puntos importantes del desarrollo del proyecto.

### Formato

`vMAJOR.MINOR.PATCH-sprintN`

Ejemplo para el cierre del Sprint 2:

`v0.2.0-sprint2`

### Reglas

- Las etiquetas de cierre deberán ser anotadas.
- Cada etiqueta incluirá un mensaje que describa la versión y sus principales cambios.
- La etiqueta deberá apuntar al commit integrado en `main`.
- La etiqueta deberá publicarse en el repositorio remoto.
- No se considerará válido un tag que exista únicamente de forma local.

**Fuente:** Chacon y Straub (2014), *Pro Git*, páginas 56 y 58.

**Verificación:** el responsable de integración comprobará la etiqueta y sus notas en la sección Tags de GitHub.

## 5. Política de dependencias

Toda dependencia nueva deberá justificarse antes de incorporarse al proyecto.

La propuesta deberá realizarse mediante un Pull Request y responder obligatoriamente estas tres preguntas:

1. ¿Qué problema concreto resuelve y por qué las herramientas existentes no son suficientes?
2. ¿Es compatible con la arquitectura, tecnología y licencia del proyecto?
3. ¿Tiene mantenimiento adecuado y una versión identificable?

### Reglas

- Las dependencias deberán registrarse en el archivo de gestión correspondiente.
- Se deberá indicar la versión utilizada.
- No se incorporarán dependencias sin justificación.
- La propuesta deberá ser revisada y aprobada por otro integrante.
- Si no se justifica su incorporación, la dependencia no será integrada.

**Fuente:** regla del curso, con apoyo en SWEBOK Guide v4.0, área de conocimiento 4, sección 2.4.

**Verificación:** el revisor del Pull Request comprobará la justificación, compatibilidad y versión de la dependencia.

## 6. Proceso de contribución

Todo integrante deberá seguir el siguiente procedimiento para incorporar cambios al proyecto:

1. Actualizar su referencia de la rama `main`.
2. Crear una rama de trabajo.
3. Realizar los cambios correspondientes.
4. Registrar commits que cumplan la política establecida.
5. Publicar la rama en GitHub.
6. Crear un Pull Request hacia `main`.
7. Solicitar la revisión de otro integrante.
8. Ejecutar y registrar un control manual de comportamiento.
9. Corregir las observaciones realizadas por el revisor.
10. Integrar el cambio después de obtener la aprobación correspondiente.

## 7. Política de revisión e integración

La rama `main` deberá mantenerse funcional y protegida.

### Reglas

- No se permiten empujes directos a `main`.
- Todo cambio deberá ingresar mediante Pull Request.
- Cada Pull Request deberá contar con la aprobación de otro integrante.
- El autor no podrá aprobar su propio Pull Request.
- Antes de integrar, deberá ejecutarse y registrarse un control manual de comportamiento.
- Los cambios que presenten errores deberán corregirse antes de su integración.
- No se deberá reescribir el historial de commits que ya fueron publicados.

**Fuente:** regla del curso para la integración revisada y el control de comportamiento. La protección del historial se fundamenta en Chacon y Straub (2014), *Pro Git*, página 100.

**Verificación:** el responsable de integración comprobará las aprobaciones, el registro del control de comportamiento y el historial del Pull Request.

## 8. Responsabilidades

| Responsable | Responsabilidad |
|---|---|
| Autor del cambio | Crear la rama, realizar los commits y abrir el Pull Request |
| Revisor | Revisar el código, los commits y el control de comportamiento |
| Responsable de integración | Verificar las condiciones y realizar la integración |
| Equipo | Cumplir las políticas y mantener actualizado el tablero |

## 9. Aplicación de la guía

Estas políticas se aplicarán desde la integración de este documento al repositorio. Los cambios históricos anteriores no serán modificados ni se reescribirá el historial publicado.

Toda nueva contribución deberá cumplir las reglas establecidas en esta guía.


## Política de pruebas unitarias (Semana 12)

- Toda funcionalidad nueva o modificación de una regla del núcleo se desarrolla con Red-Green-Refactor: escribir la prueba, observar el fallo esperado, implementar lo mínimo y mejorar la estructura sin cambiar el resultado. Para código existente que se modifica, primero documentar pruebas de caracterización en verde.
- Las pruebas deben tener preparación, llamada y aserción, ser independientes, repetibles, sin acceso a la base real ni servicios externos. Utilizar dobles de prueba cuando corresponda.
- Cada integrante registra el caso, el elemento del tablero, el mensaje de fallo, la estrategia de verde (Fingirlo, Triangular o Implementación obvia), la refactorización y el commit; mínimo tres ciclos completos por integrante.
- La suite completa se ejecuta con una sola orden (`npm test`, si el manifiesto del repositorio la define así). Para este ejemplo: `npm test`; cobertura: `npm run coverage` con Node.js 22. En el proyecto real, conservar el marco existente (Jest si está configurado) y documentar sus órdenes verificadas.
- Cada módulo crítico tiene categoría de riesgo, criterio de cobertura y meta acordada. La meta del curso para Semana 17 es al menos 80 %. Registrar cobertura por módulo y separar código nuevo del anterior, según salida de la herramienta.
- Prohibido comentar, omitir o desactivar pruebas para integrar. No integrar defectos plantados; restaurar el código y ejecutar toda la suite.
- La integración exige PR, revisión de otro integrante y salida completa en verde anotada; no se configura CI en esta semana. El revisor comprueba casos, mensajes y aserciones; quien integra verifica la salida y el PR. La política entra por su propio PR.

Fuentes: Beck (2002), caps. 25–28 y 32; Martin (2008), pp. 132–133; Sommerville (2016), pp. 233–236; SWEBOK v4.0 (2024), KA 5, § 4; regla del curso IS1, Semana 12.
## Política de configuración y secretos (Semana 14)

- Los valores que varían entre despliegues se leen exclusivamente de variables de entorno; la aplicación valida los valores requeridos al iniciar y falla de forma explícita si faltan. No hay valores reales por defecto.
- `.env.example` se versiona con nombres, significado, clasificación y ejemplos inofensivos. `.env`, credenciales y archivos privados se excluyen de Git y del contexto de Docker. Los secretos no se pasan como argumentos de construcción ni se registran en eventos.
- Un secreto detectado en el historial se considera expuesto: el responsable lo revoca o rota en el servicio emisor, registra fecha y confirmación sin el valor y acuerda con el equipo cualquier saneamiento del historial.
- El revisor comprueba el diff, la plantilla, las exclusiones, la prueba de fuego del repositorio y la ejecución con dos entornos; quien integra verifica que la suite está en verde y anota su salida en el PR.
- Fuente: Wiggins (2017), factor III; guía de laboratorio S14, Fase 1.

## Política de manejo de errores (Semana 14)

- Ningún bloque de captura queda vacío ni convierte un error de persistencia en éxito. Antes de corregir un defecto, se escribe una prueba que lo fuerza, se observa el rojo, se corrige y se refactoriza con la suite en verde.
- Se propaga el error con contexto seguro a la frontera que puede tratarlo. En HTTP, una entrada inválida recibe 400, una indisponibilidad del respaldo recibe 503 y una escritura confirmada recibe 201 (adaptar al contrato OpenAPI real). No se envía la traza interna al cliente.
- Cada evento se emite a stdout con momento, nivel, operación y resultado, sin datos personales, payloads completos, credenciales ni identificadores sensibles. La plataforma captura los eventos; la aplicación no escribe archivos de log.
- El revisor comprueba el rojo, verde, refactorización y suite completa; quien integra comprueba el resultado registrado, el tratamiento explícito y la salida estándar.
- Fuente: IEEE Computer Society (2024), SWEBOK KA 4, § 4.5; Martin (2008), cap. 7; Wiggins (2017), factor XI.
