# TRYWIN Renacimiento · Combate 03

[Ensayar en el navegador](https://rujob.github.io/Rol/renacimiento/)

Pulsa **Ensayar una batalla**. Helion presenta su orden, Meridian responde y el GM evalúa. En práctica una persona representa todos los papeles y controla la partida local. No introduzcas secretos reales en ese modo. La práctica se borra al recargar.

## Salas nuevas

Las salas de Renacimiento y las de Alpha 0.9.3 usan las mismas cuentas, con invitaciones y partidas separadas. En Renacimiento, un asalto terrestre a una región con defensa terrestre abre una sala privada al cierre del turno. Las entradas sin defensores siguen la resolución rápida existente. Entra por **Fuerzas → Combates** o por la consola del GM.

Cada bando tiene una orden privada por ronda. El GM puede leer los escritos y ver las fuerzas. Solo el GM puede resolver. Si falta alguien debe marcar expresamente la ausencia. Los participantes conservan el control del resto de sus fuerzas. Los turnos mundiales siguen disponibles y pueden modificar el estado por suministros o crisis. Un pacto válido o cambio de control puede cancelar la batalla en el siguiente cierre.

## Arbitraje provisional

- El GM valora coherencia, medios disponibles, interpretación del escenario, adaptación y coordinación. Cada criterio vale de 0 a 2. Suma los cinco valores para obtener una nota sobre 10. Una ausencia confirmada recibe 0 y una retirada deja de competir.
- La base de una unidad es 5 para compañías, 4 para especialistas y 6 para vehículos terrestres o unidades nacionales. Se suma hasta 3 por equipo y módulos. Se multiplica por el estado operativo, por 0,7 si hay aislamiento y por la pasiva de especialistas cuando corresponde. Varkhan aplica su pasiva al defender. La defensa suma 2 en bosque, 4 en montaña y 4 si es capital.
- La fuerza se multiplica por 0,80 + 0,04 × nota. Sin azar en esta modalidad. En igualdad de máximos se conserva el control. El ganador pierde 5 puntos de estado por unidad, los demás 15 y los retirados 5. No equivale a bajas individuales.
- El GM previsualiza antes de confirmar. Puede continuar hasta tres rondas. Una retirada, la tercera ronda o menos de dos bandos con puntuación positiva terminan el combate. Las capitales se conservan. Al capturar una provincia los defensores vuelven a su capital.
- La justificación y las órdenes completas quedan en el acta privada del GM. Cada bando recibe su propio resultado. La crónica es pública y opcional. No copies secretos en ella.

## Asistencia local opcional

ASTRA usa LanguageModel del navegador del GM solo si está disponible y ya instalado. No descarga modelos, no usa claves en la web y no envía estrategias a un proveedor externo. El GM solicita una recomendación y decide las notas manualmente. El modelo nunca escribe en la base de datos. La integración se comprobó con respuestas simuladas y con la ruta manual. Queda pendiente evaluar calidad e imparcialidad con un modelo real.

## Reproducir las pruebas

Desde la raíz del repositorio, ejecuta con Node 22 o superior y Python con Playwright instalado.

```sh
node renacimiento/build.cjs
npm test
node renacimiento/test.cjs
node renacimiento/api-test.cjs
python renacimiento/browser.py /ruta/a/chromium
```

El generador escribe exclusivamente en docs/renacimiento. Se sirve con GitHub Pages. El servidor compartido usa edge.mjs y server/engine.cjs mediante bundle.cjs. Los ensayos de autenticación y persistencia emplean dobles locales de los servicios.

## Revisión de dictámenes

El GM ve el estado de cada combate y puede solicitar el dictamen una vez recibidas las órdenes. Copia la consulta en el chat privado del proyecto, revisa la respuesta en la sala y decide si usar el borrador. Las notas se conservan al cambiar de expediente en la misma pestaña y turno. El cierre del turno invalida las consultas. El modelo local opcional también permite cargar sus notas. El GM revisa el texto público y confirma los cambios.

Para WebKit con Playwright ejecuta `python renacimiento/browser.py webkit`. Las pruebas simulan el proveedor de identidad, el envío de invitaciones y el modelo local. No requieren cuentas reales.
