## Política de pruebas unitarias (Semana 12)

- Toda funcionalidad nueva o modificación de una regla del núcleo se desarrolla con Red-Green-Refactor: escribir la prueba, observar el fallo esperado, implementar lo mínimo y mejorar la estructura sin cambiar el resultado. Para código existente que se modifica, primero documentar pruebas de caracterización en verde.
- Las pruebas deben tener preparación, llamada y aserción, ser independientes, repetibles, sin acceso a la base real ni servicios externos. Utilizar dobles de prueba cuando corresponda.
- Cada integrante registra el caso, el elemento del tablero, el mensaje de fallo, la estrategia de verde (Fingirlo, Triangular o Implementación obvia), la refactorización y el commit; mínimo tres ciclos completos por integrante.
- La suite completa se ejecuta con una sola orden (`npm test`, si el manifiesto del repositorio la define así). Para este ejemplo: `npm test`; cobertura: `npm run coverage` con Node.js 22. En el proyecto real, conservar el marco existente (Jest si está configurado) y documentar sus órdenes verificadas.
- Cada módulo crítico tiene categoría de riesgo, criterio de cobertura y meta acordada. La meta del curso para Semana 17 es al menos 80 %. Registrar cobertura por módulo y separar código nuevo del anterior, según salida de la herramienta.
- Prohibido comentar, omitir o desactivar pruebas para integrar. No integrar defectos plantados; restaurar el código y ejecutar toda la suite.
- La integración exige PR, revisión de otro integrante y salida completa en verde anotada; no se configura CI en esta semana. El revisor comprueba casos, mensajes y aserciones; quien integra verifica la salida y el PR. La política entra por su propio PR.

Fuentes: Beck (2002), caps. 25–28 y 32; Martin (2008), pp. 132–133; Sommerville (2016), pp. 233–236; SWEBOK v4.0 (2024), KA 5, § 4; regla del curso IS1, Semana 12.
