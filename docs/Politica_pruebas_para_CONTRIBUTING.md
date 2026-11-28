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
