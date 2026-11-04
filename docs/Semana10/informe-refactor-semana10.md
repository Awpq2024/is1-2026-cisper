# Informe de refactor — CISPER — Semana 10

## 1. Identificación
- Curso: Ingeniería de Software I (IS1-2026)
- Proyecto: CISPER — Plataforma web y API REST para gestión de inventario y lecturas masivas RAIN RFID
- Integrantes: Dharien Anthony Llanos Quispe; Luis Fabrizio Huacca Huarzaya; Eddy Jeanpierre Mamani Gonzales; Axel Wilber Pari Quispe.
- Repositorio: `is1-2026-cisper`
- Módulo candidato: `src/services/lectura.service.js`
- Función candidata: `registrarLectura(datos)`

## 2. Selección del módulo
El servicio de lecturas RFID es candidato porque concentra validaciones de negocio y delega la persistencia al repositorio. La selección definitiva debe confirmarse comparando la complejidad de los módulos candidatos y verificando que el módulo sea intervenido en el Sprint 2. El ZIP del repositorio no demuestra por sí solo esos dos criterios.

## 3. Línea base disponible en el código inspeccionado
Se identificaron los archivos relacionados `src/services/lectura.service.js`, `src/repositories/lectura.repository.js`, `src/controllers/lectura.controller.js` y `tests/lectura.test.js`.

Observaciones estáticas preliminares:

| Función | Parámetros visibles | Decisiones observadas | Observación |
|---|---:|---:|---|
| `registrarLectura(datos)` | 1 | 2 condiciones `if` | Valida `epc` y `lectorId`, luego delega al repositorio. |
| `save(datosLectura)` | 1 | 0 | Construye y guarda la lectura. |
| `findAll()` | 0 | 0 | Retorna la colección en memoria. |
| `crearLectura(req, res)` | 2 | manejo condicional y `catch` | Traduce errores del servicio a respuestas HTTP. |

Estas observaciones no sustituyen las cinco métricas formales requeridas.

## 4. Control de comportamiento
Existe `tests/lectura.test.js`, asociado al registro de una lectura mediante `POST /api/v1/lecturas` y a la respuesta HTTP 201.

**Estado de ejecución: no verificado.** En el ZIP revisado, `package.json` estaba vacío (0 bytes), por lo que no se pudo confirmar la configuración de scripts y dependencias para ejecutar Jest/Supertest. No se declara la prueba como aprobada sin una ejecución real.

## 5. Estándar de construcción
Se adjunta `docs/Construccion/estandar-construccion-cisper.md`. Debe ser revisado y ratificado por el equipo.

## 6. Cambios de refactor y commits
No se atribuyen cambios, commits ni hashes que no estén verificados en el historial Git. Esta sección debe registrar cada cambio pequeño que el equipo aplique realmente, la función afectada, la heurística y el hash del commit.

| Archivo | Función | Heurística | Cambio realizado | Commit |
|---|---|---|---|---|
| Por registrar tras ejecutar el refactor | — | — | No se afirma un cambio no verificado | — |

## 7. Medición posterior y comparación
Pendiente de ejecutar después del refactor. Deben utilizarse exactamente las mismas cinco medidas, funciones, herramienta y configuración que en la línea base.

| Función | Métrica 1 antes/después | Métrica 2 antes/después | Métrica 3 antes/después | Métrica 4 antes/después | Métrica 5 antes/después |
|---|---|---|---|---|---|
| `registrarLectura` | Pendiente | Pendiente | Pendiente | Pendiente | Pendiente |

## 8. Revisión cruzada
No se inventan hallazgos ni respuestas de revisores. Registrar los comentarios reales recibidos en el Pull Request, con localizador (archivo y función), criterio CR1–CR16 o heurística, problema comprobable, severidad y respuesta del equipo.

## 9. Contribución individual
El acta del proyecto identifica a los integrantes, pero la contribución individual debe documentarse con las funciones realmente leídas, hallazgos realizados, roles asumidos y commits verificables por cada persona.

## 10. Elementos observados fuera del refactor
Cualquier defecto, advertencia o mejora funcional detectada que no sea necesaria para preservar el comportamiento debe registrarse como elemento independiente del tablero, sin incorporarla al refactor.

## 11. Reflexión
El servicio expresa reglas mediante la validación de `epc` y `lectorId` y delega la persistencia al repositorio. El significado completo de los datos aceptados también depende del contrato de la API y de los acuerdos del equipo. La refactorización debe mejorar la claridad interna sin alterar las respuestas ni el contrato observable.

## 12. Evidencias de publicación
- Estándar de construcción: agregar enlace al archivo publicado.
- Pull Request del refactor: agregar URL real.
- Elemento del tablero Sprint 2: agregar URL real.
- Ejecución del control antes y después: adjuntar salidas o capturas reales.
- Métricas antes y después: adjuntar resultados reales.
- Revisión cruzada: adjuntar comentarios reales.

## 13. Estado del informe
Este documento organiza la información identificable del repositorio y deja explícitas las evidencias operativas que aún no se pudieron verificar. No debe presentarse como refactor final completado hasta ejecutar las pruebas, realizar los cambios, medir, crear el PR y recibir la revisión cruzada.
