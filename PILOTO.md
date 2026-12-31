# TRYWIN 0.9.0 · Prueba piloto automatizada

## Resultado

Pasaron 50 turnos con 15 jugadores simulados y un GM. Se ejecutaron 1754 llamadas al controlador real usando autenticación y almacenamiento sustituidos por dobles locales. Las 750 liquidaciones coincidieron con la fórmula de reservas. Se verificaron la eliminación de avisos de listo y el rechazo de cierres obsoletos. Repetir una petición ya confirmada no volvió a cerrar el turno.

El guion utiliza una semilla fija y registra movimientos, obras, reclutamientos, acuerdos, decisiones, crisis e investigaciones. Alterna respuesta e inacción. Cada participante recibe su propia vista. El controlador se ejecuta de manera secuencial. No mide latencia de red ni concurrencia bajo carga.

El recorrido táctil seleccionó una provincia y ejecutó una marcha en 320 × 568, 390 × 844, 430 × 932 y 1366 × 900. En los dos tamaños de 390 y 1366 también se comprobó el menú, la guía, agrupaciones, comercio, equipo, ataques, ocupación, anexión, rebelión, reintegración, aprobación GM y liquidación. Un escenario con recursos preparados permitió probar blindados, módulos, aeronaves y patrulleras. Se probaron dos clientes de sala con autenticación simulada.

El simulador de balance se repitió con semilla 824. Las 200 filas de ocho estrategias y 25 turnos coincidieron con docs/balance.csv. Esto verifica esa secuencia concreta. Cambiar el orden de una compra y una investigación puede cambiar el resultado.

## Reproducción

Desde la raíz, con Node 22 o superior, Python con Playwright y un ejecutable de Chromium disponible.

```sh
npm run pages
npm test
npm run pilot
node balance.cjs 824 /tmp/trywin-check.csv
cmp docs/balance.csv /tmp/trywin-check.csv
python server/touch.py /ruta/a/chromium
python server/browser.py /ruta/a/chromium
```

El test legacy-test.cjs comprueba el archivo histórico local.html. La aplicación actual y las pruebas de turno abierto utilizan index.html, sim.js y server/engine.cjs.

## Piloto humano pendiente

Probar con usuarios reales en una sala privada independiente. Acordar un horario, asignar naciones, comparar la vista de dos cuentas reales y verificar una reconexión desde Safari en iPhone. Registrar tiempos de aprendizaje, carga del GM, incidencias simultáneas y turnos de recuperación. Las pruebas automatizadas no sustituyen esa campaña ni confirman el equilibrio final.

La aplicación continúa en alpha. No hay resolución independiente de combate aéreo y naval, clasificación automática con premios ni final automático de campaña.
