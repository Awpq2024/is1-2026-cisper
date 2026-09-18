# Definition of Done (DoD) — CISPER

## 1. Propósito

La Definición de Terminado establece las condiciones mínimas que debe cumplir un incremento del proyecto CISPER para considerarse terminado.

La primera rebanada vertical del proyecto corresponde al endpoint:

`POST /api/v1/lecturas`

con recorrido:

`Controlador → Servicio RFID → Dominio → Persistencia`

## 2. Criterios de terminado

| # | Criterio verificable | Evidencia que lo comprueba |
|---|---|---|
| 1 | La implementación respeta el contrato OpenAPI: ruta, verbo HTTP, parámetros y estructura JSON definidos para el endpoint correspondiente. | Archivo OpenAPI y diferencia mostrada en el Pull Request. |
| 2 | La petición recorre las capas definidas para CISPER: Controlador → Servicio RFID → Dominio → Persistencia, sin saltos directos entre capas. | Código fuente revisado en el Pull Request. |
| 3 | Todo elemento cerrado incorpora al menos una prueba automatizada relacionada con el comportamiento implementado y la ejecución finaliza correctamente. | Salida de Jest, Supertest, cURL automatizado o herramienta equivalente. |
| 4 | Ningún cambio se integra a `main` sin la aprobación de al menos un integrante distinto del autor. | Historial de aprobaciones del Pull Request. |
| 5 | Los mensajes de commit siguen la convención acordada y hacen referencia al número de Issue asociado. | Historial de commits del repositorio. |
| 6 | Toda ambigüedad o supuesto detectado durante el desarrollo queda registrado como deuda de especificación indicando qué falta, destinatario y supuesto temporal. | Issue etiquetado como `deuda-especificacion`. |
| 7 | El cambio se integra a `main` mediante Pull Request y, después de la integración, la aplicación y las pruebas se ejecutan sin errores. | Pull Request fusionado e historial/salida de pruebas sobre `main`. |

## 3. Prueba retroactiva sobre la Semana 2

La rebanada vertical de la Semana 2 se revisa con este DoD.

| Criterio | Situación encontrada en Semana 2 | Resultado |
|---|---|---|
| Contrato OpenAPI | Se definió `POST /api/v1/lecturas`. | Parcialmente verificable; debe contrastarse con el archivo OpenAPI real. |
| Recorrido arquitectónico | Se declararon las capas Controlador → Servicio RFID → Dominio → Persistencia. | Definido en el documento; debe comprobarse en el código. |
| Prueba automatizada | Se propuso una prueba de integración con respuesta `201 Created`. | No se considera cumplido hasta mostrar una ejecución real. |
| Revisión por otro integrante | Se indicó que el PR debe ser aprobado por un compañero. | Debe comprobarse en GitHub. |
| Commits con Issue | Se definieron commits convencionales, pero los ejemplos no incluyen número de Issue. | Este criterio podría rechazar la rebanada. |
| Deuda registrada | Se documentó el caso de EPC no asociado y un supuesto temporal. | Cumple documentalmente; debe existir también en GitHub. |
| Integración por PR y pruebas en verde | Se definió la integración mediante PR. | Debe comprobarse en el repositorio. |

## 4. Declaración de fuente

La Definición de Terminado es el compromiso asociado al incremento descrito por la Guía de Scrum.

Los criterios concretos de este documento fueron adaptados por el equipo CISPER a su proyecto y a su flujo de trabajo.
