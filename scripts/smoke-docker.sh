#!/usr/bin/env bash
# Ejecutar desde la raíz de la referencia; pasar imagen ya construida (o descargada).
set -euo pipefail
IMAGE=${1:?Uso: bash scripts/smoke-docker.sh imagen:sha}
NAME=cisper-s14-$$
NET=$NAME-net; VOL=$NAME-data; STORE=$NAME-store; APP=$NAME-app
cleanup(){ docker rm -f "$APP" "$STORE" >/dev/null 2>&1 || true; docker network rm "$NET" >/dev/null 2>&1 || true; docker volume rm "$VOL" >/dev/null 2>&1 || true; }
trap cleanup EXIT
docker network create "$NET" >/dev/null; docker volume create "$VOL" >/dev/null
docker build -t cisper-respaldo-s14:local backing
start_store(){ docker run -d --name "$STORE" --network "$NET" --network-alias respaldo -e STORE_PORT=9090 -e STORE_FILE=/data/lecturas.jsonl -v "$VOL":/data cisper-respaldo-s14:local >/dev/null; }
start_app(){ docker run -d --name "$APP" --network "$NET" -p 127.0.0.1::8080 -e PORT=8080 -e APP_ENV="$1" -e STORE_URL=http://respaldo:9090 "$IMAGE" >/dev/null; PORT=$(docker port "$APP" 8080/tcp | head -1 | awk -F: '{print $NF}'); URL=http://127.0.0.1:$PORT; }
health(){ local i; for i in {1..50}; do if curl -fsS "$URL/health" 2>/dev/null; then echo; return; fi; sleep 0.2; done; docker logs "$APP"; return 1; }
start_store; start_app aula; A=$(health); echo "Entorno A: $A"; echo "$A" | node -e 'const a=JSON.parse(require("fs").readFileSync(0));require("assert").equal(a.ambiente,"aula")'
R=$(curl -fsS -H 'Content-Type: application/json' -d '{"epc":"AB12","lectorId":"L1","fechaHora":"2026-01-01T00:00:00.000Z","ubicacion":"A","rssi":-45}' "$URL/api/v1/lecturas"); ID=$(echo "$R" | node -pe 'JSON.parse(require("fs").readFileSync(0)).id'); test -n "$ID"
docker logs "$APP"; docker rm -f "$APP" "$STORE" >/dev/null
start_store; start_app laboratorio; B=$(health); echo "Entorno B: $B"; echo "$B" | node -e 'const a=JSON.parse(require("fs").readFileSync(0));require("assert").equal(a.ambiente,"laboratorio")'
curl -fsS "$URL/api/v1/lecturas/$ID" | ID="$ID" node -e 'const a=JSON.parse(require("fs").readFileSync(0));require("assert").equal(a.id,process.env.ID)'; echo 'Persistencia: OK'
docker logs "$APP"; docker exec "$APP" sh -c 'test ! -d /app/test && test ! -d /app/.git && test ! -e /app/.env && test -z "$(find /app -name "*.log" -print)"'; echo 'Exclusiones básicas: OK'
docker image inspect "$IMAGE" --format 'ID={{.Id}} revision={{index .Config.Labels "org.opencontainers.image.revision"}} digest={{json .RepoDigests}}'
echo 'HUMO DOCKER OK'
