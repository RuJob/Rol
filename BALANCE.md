# TRYWIN · Informe de la Alpha 0.8.0

## Reglas activas

El Telégrafo se abre desde el mapa. Las misiones rotan cada turno entre construcción, investigación, reclutamiento y exploración. Se pagan 25, 30, 35 y 55 CRE respectivamente al completar la primera acción válida. La misión de investigación premia el registro. La aprobación del GM es independiente y no concede efectos automáticos.

Cada cuarto turno y tras una liquidación deficitaria surge una crisis en la primera provincia no capital por identificador o en la capital si es la única. Una respuesta en fase 2 o 3 cuesta 20 SUM o 45 CRE y borra la tensión. El primer incumplimiento deja una protesta. El segundo en la misma región provoca una rebelión al abrir la fase 4. La capital solo sufre un paro de −15 de estado por unidad. En provincia, la guarnición propia vuelve a la capital y las industrias se conservan suspendidas. La administración original puede reintegrarla en fase 3 con una frontera conectada, 25 SUM y 60 CRE. En partidas antiguas los nuevos boletines comienzan en la próxima fase 2.

Los acuerdos de acceso permiten una oferta de venta por pareja y dirección en fase 5. La oferta caduca al salir de la fase. Se intercambian 20 MAT por 40 CRE al aceptar, ajustados por habilidades. Una oferta no bloquea fondos. El servidor vuelve a comprobar las reservas del comprador y las existencias del vendedor.

## Método

Desde la raíz ejecutar `npm run pages`, `npm test` y `node balance.cjs 824 docs/balance.csv`. Repetir para 825–828, cambiando el destino. La semilla controla mapa, boletines y tiradas. Los datos originales de la primera pasada están en [baseline.csv](docs/baseline.csv). [balance.csv](docs/balance.csv) recoge 200 filas de la semilla 824 tras el ajuste. [Resumen de las cinco semillas](docs/series.csv).

Cada plan usa Helion con 15 naciones, cuatro compañías, una capital y 25 turnos. El resto no compite, salvo el comprador que acepta ofertas. No se modelan guerras o conducta humana. Las unidades marchan al primer vecino viable, ocupan y solicitan anexión. Se investiga cada turno y se toma la primera opción del boletín. Los planes industriales intentan hasta cuatro obras antes de anexionar, expansión y militar una, los demás dos. Militar recluta hasta 12 unidades. Tecnología compra antes de anexionar. Comercio intenta una venta por turno y alterna industria comercial. Recuperación pierde todos los edificios salvo cuatro iniciales y hasta 300 CRE en T7. Adversidad pierde hasta 120 CRE cada tres turnos. Son perturbaciones de prueba. El simulador no ordena movimientos en partidas reales.

Las filas reflejan reservas al cierre antes de la liquidación, producción bruta del siguiente turno y neta tras almacenamiento y consumo. Reserva al cierre = apertura − gastos + extras − pérdidas. Próxima apertura = máximo entre cero y cierre + neta. El valor de activos suma el precio de catálogo en CRE de industrias y unidades, sin MAT, tecnología ni reservas. Acciones cuenta órdenes aceptadas del jugador. El tiempo de recuperación se mide al igualar el desarrollo anterior al daño. El archivo inicial tiene menos columnas.

Ejemplo industrial T1, semilla 824. 1000 CRE − 360 de construcción + 25 de misión = 665. Al comenzar T2 se suman 250 − 50 = 200 CRE. Los materiales pasan de 600 a 400 y la liquidación añade 138.

## Resultados medios al cierre de T25

|Plan|Desarrollo|NT medio|Regiones|Activos CRE|NT 5 alcanzado|
|---|---:|---:|---:|---:|---:|
|Industria|21,20|5|12|15644|5/5|
|Expansión|14,58|4|12,8|10504|0/5|
|Militar|11,17|3|12,8|8636|0/5|
|Tecnología|19,41|4,2|11,8|14100|1/5|
|Equilibrio|19,98|4|12,8|14528|0/5|
|Comercio|20,74|4,4|12,8|15962|2/5|
|Recuperación|6,06|2|12|4032|0/5|
|Adversidad|18,47|4|12,8|13272|0/5|

Con semilla 824 solo comercio alcanzaba NT 5. El precio de NT 2–5 pasó de 600/1200/2400/4000 a 600/1000/1600/2400 CRE antes de descuentos. Las partidas nuevas limitan el ingreso productivo por recurso físico a 1200 + 100 por región tras cubrir consumo. No se confiscan existencias ni se limitan premios o intercambios. En la misma semilla tres planes llegaron a NT 5 y el industrial cerró con 1460 MAT frente a 13798.

Industria consigue el nivel máximo con mayor regularidad. Comercio encabeza los activos medios con un comprador garantizado. Militar alcanza 12 unidades frente a cuatro, sin poder aprovecharlas en combate en esta prueba. El plan tecnológico anticipa NT 2 pero sacrifica inversión. La expansión rápida deja espacio sin urbanizar. La recuperación tarda 11–13 turnos y queda rezagada en NT. La adversidad retarda el desarrollo sin bloquearlo.

## Auditoría y límites

Ejecutar `python server/browser.py /ruta/a/chromium` con Playwright para Python. El recorrido móvil y de escritorio incluye partida de práctica hasta la reintegración, controles cartográficos, decisión, obra, misión, reclutamiento, agrupación, equipo, habilidad, investigación, aprobación, tratado, venta, marcha, cancelación, ocupación, anexión, protestas, rebelión y ejercicio de asalto. Un escenario preparado aporta desarrollo, puerto y recursos para comprobar módulos, aeronave y patrullera. Dos sesiones aisladas prueban el controlador de salas con identidad y almacenamiento simulados.

Quedan para piloto la concurrencia con cuentas reales, Safari físico, campañas de 50 turnos y enfrentamientos entre estilos y facciones. La demolición y el ranking con premios no están activos y sus posibles ciclos no se han validado. No se ha medido el tiempo de administración de un GM humano. La muestra no permite declarar equilibrio competitivo definitivo.
