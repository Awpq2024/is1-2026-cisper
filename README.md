# CISPER – Semana 14 | referencia ejecutable

**No es el código original de CISPER.** Continúa el ejemplo autónomo S12. No sobrescribas `src`, `package.json`, pruebas, contrato OpenAPI ni persistencia del repositorio real. El servicio de respaldo del ejemplo es de laboratorio (una instancia, archivo JSONL persistente, sin autenticación, red aislada); en CISPER usa el servicio de respaldo existente. No se ha construido ni publicado ninguna imagen aquí.

## Qué subir y en qué rama

1. `docs/config-secretos-s14`: actualizar el `CONTRIBUTING.md` de la raíz con la primera política de `docs/Politicas_para_CONTRIBUTING.md`; PR propio, revisión y suite.
2. `docs/manejo-errores-s14`: agregar la segunda política al mismo archivo, por PR propio.
3. `refactor/factor-iii-config`: adaptar `src/config.js` y `.env.example`, agregar exclusiones a `.gitignore` sin borrar las reglas existentes. Dharien; revisor Axel.
4. `refactor/factor-vi-estado`: adaptar `src/repositorio.js` al respaldo existente. Luis; revisor Dharien.
5. `refactor/factor-xi-eventos`: adaptar `src/logger.js`. Eddy; revisor Luis.
6. `fix/errores-respaldo-s14`: corregir un módulo asignado a Axel (y mantener PR de refactor separado por factor/módulo si aplica). Revisor Eddy. Cada integrante debe realizar su propio ciclo rojo-verde-refactor y PR de refactorización, sin mezclar factores; asignación por confirmar.
7. `chore/docker-s14`: crear `Dockerfile` y `.dockerignore` en la raíz, adaptados a las rutas/gestor reales. El `backing/` es solo una opción de laboratorio, no sustituye el almacenamiento real. Integrar con revisión y suite.

No subas el ZIP como archivo. Los registros de la referencia pueden archivarse en `docs/Proceso/semana-14/referencia/`, identificados como ejemplo, no como evidencia de main. No subas `.env` ni credenciales. No configures CI ni despliegues esta semana.

## Ejecución local de la referencia

Requiere Node 22 o superior: `npm ci`, `npm test`, `npm run smoke`. El humo arranca dos procesos y un respaldo aislado, cambia APP_ENV, reinicia ambos y comprueba la recuperación y el error 503. No requiere Docker. Los 4 defectos temporales de `evidencias/` son experimentos posteriores al código, no ciclos TDD de los estudiantes.

## Construcción desde main y publicación (Bash / Git Bash)

Tras adaptar e integrar los PR, en un clon limpio del repositorio real y con Docker Desktop iniciado:

```bash
git switch main
git pull --ff-only origin main
git status --porcelain  # debe estar vacío, incluidos archivos no rastreados
npm ci
npm test
SHA=$(git rev-parse HEAD)
OWNER=awpq2024 # confirmar propietario con permiso de publicación
IMAGE=ghcr.io/$OWNER/is1-2026-cisper:$SHA
docker build --label "org.opencontainers.image.revision=$SHA" --label "org.opencontainers.image.source=https://github.com/Awpq2024/is1-2026-cisper" -t "$IMAGE" .
```

Para la referencia, ejecutar `bash scripts/smoke-docker.sh "$IMAGE"`; para el sistema real, adaptar las rutas, payload y servicio de respaldo antes de ejecutarlo. Guardar salida de la suite, prueba de humo, inspección y auditoría de secretos. La misma imagen debe pasar A y B sin reconstrucción. Revisar `docker history --no-trunc "$IMAGE"` localmente sin copiar secretos a evidencias; revisar capas y contenido, no solo `.dockerignore`. Revisar historial del repo; si hubo secreto, rotarlo en el emisor. La exclusión de `.env` no garantiza por sí sola que no haya secretos.

```bash
read -rsp 'PAT clásico (write:packages): ' CR_PAT; echo
printf '%s' "$CR_PAT" | docker login ghcr.io -u TU_USUARIO --password-stdin
unset CR_PAT
docker push "$IMAGE"
docker pull "$IMAGE"
docker image inspect "$IMAGE" --format '{{index .Config.Labels "org.opencontainers.image.revision"}} {{json .RepoDigests}}'
docker logout ghcr.io
```

Comprobar que la revisión coincide con SHA, registrar digest y enlace real del paquete, vincularlo al repositorio y otorgar permiso de lectura al docente. No publicar el proyecto en abierto sin autorización. Verificar descarga desde otra sesión autorizada. `docker pull` de una etiqueta genérica no acredita trazabilidad. Si la suite real usa Jest, conserva su comando y lockfile.

Referencias: https://docs.docker.com/reference/dockerfile/ y https://docs.github.com/es/packages/working-with-a-github-packages-registry/working-with-the-container-registry
