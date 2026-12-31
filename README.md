# TRYWIN · La Era de las Soberanías
Alpha 0.9.0 · Turnos abiertos. Universo industrial retrofuturista, mapa regional de 210 regiones, 11–15 jugadores y GM, 25–50 turnos flexibles. Fases 1–5 aprobadas con balance provisional. Consumo fundacional de 30 ENE.

## Acceso
Regístrate, confirma el correo si se solicita y entra. El GM crea partida y comparte el código por privado. Los demás se unen y eligen nación. El GM cierra cada turno. Para volver desde otro dispositivo utiliza el mismo código con la misma cuenta. La práctica actual funciona en memoria y se reinicia al salir. La sesión se mantiene al recargar la pestaña hasta que caduque o salgas.

## Turnos abiertos · 0.9.0

Elige **Probar una partida** para practicar sin cuenta. Los cambios existen solo en esa pestaña hasta que salgas o recargues. El selector de nación permite probar a los demás jugadores y al GM. En una sala real cada cuenta conserva su rol.

### Primer turno

La región con estrella es tu capital. Toca **Desglose** para comprobar instalaciones, espacios y guarnición. En **Menú → Guía de turno** tienes ejemplos. El orden de estas acciones queda a tu elección.

- **Industria** permite construir y ampliar. Cada región tiene seis espacios. Las obras descuentan recursos al aprobarse y cuentan en la próxima liquidación.
- **Reclutar** indica plazas, personal, compra, mantenimiento y requisitos. Puedes usar inmediatamente las unidades compradas.
- **Fuerzas** permite agrupar, equipar, marchar, explorar y ocupar. Toca **Mover tropas**, selecciona destino y pulsa **Marchar**. Amarillo significa registrado. Puedes retirar la orden sin cancelar las demás. Los grupos con órdenes pendientes deben cancelarlas antes de reorganizarse.
- **Desarrollo** permite comprar un nivel y registrar un proyecto por turno. Si investigas antes de subir de nivel se conserva la tirada original. Las habilidades mantienen costes y recargas.
- **Diplomacia** permite pactos, acceso bilateral y venta por acuerdo. Las propuestas de venta caducan al cierre. Un pacto firmado después de ordenar un asalto impide el ataque.
- **El Telégrafo** reúne decisiones, crisis, misiones y diario nacional. La respuesta se aplica inmediatamente. La misión concede su recompensa una sola vez.

### Un solo cierre

En práctica, pulsa **Cerrar turno**. En partida privada marca **Marcar listo** cuando quieras avisar al GM. Es voluntario y se retira al emitir otra acción válida. El GM puede cerrar aunque falten avisos. La confirmación afecta a todas las naciones.

El motor aplica las crisis pendientes, verifica los asaltos, mueve agrupaciones, resuelve combates, comprueba suministro y ocupaciones, y contabiliza producción y mantenimiento. Caducan las ventas y avisos de listo. El turno siguiente se abre con su boletín. El resultado se guarda con una única revisión. La liquidación anterior aparece en **Desarrollo** con reservas iniciales, ingresos, consumos y saldo.

**Ejemplo de expansión.** En T1 envía una compañía a una llanura neutral adyacente. Tras el cierre, en T2 pulsa Ocupar y deja la compañía allí. En T3 abre Industria y pulsa Anexionar si se mantiene la conexión con la capital. La primera anexión cuesta 80 MAT, 40 SUM y 120 CRE. Cada región adicional por encima de la inicial añade 20 MAT y 30 CRE. Una ruta de varios turnos retrasa la llegada. El avance parcial se conserva.

### Dirección de campaña

1. Crea una sala de 11 a 15 plazas, comparte el código solo con los participantes y acuerda la duración del turno. Las plazas sin asignar permanecen en el mundo.
2. Revisa propuestas de investigación y solicitudes pendientes. Una aprobación registra la decisión del GM sin crear equipo automáticamente. No publiques balances ni órdenes privadas.
3. Comprueba las naciones marcadas como listas y el número de órdenes. Avisa de la hora límite y confirma un único cierre. Si aparece un conflicto de revisión, lee el estado actualizado antes de reintentar.
4. Verifica el turno, la bitácora, los partes y las liquidaciones. Los informes privados de combate solo son visibles para sus participantes y el GM.

La actualización conserva el mapa de cada sala. Para partidas antiguas con movimientos ya resueltos, termina la liquidación pendiente sin repetir movimientos. Para las demás mantiene las órdenes. La conversión se guarda con el primer cambio aceptado. Las pestañas antiguas deben recargarse.

[Informe del piloto](PILOTO.md) · [Balance y escenarios](BALANCE.md)

## Operación
Node 22 o superior. Ejecutar npm test. En una base nueva aplicar schema.sql una sola vez. Desplegar la función trywin con index.js generado por node bundle.cjs > index.js. La función valida la sesión con Auth antes de leer partidas o escribir. GET únicamente comprueba disponibilidad. Desactivar la validación JWT de la pasarela solo para esta función con validación interna. Render usa SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY, npm test como build y npm start. Nunca incluir claves privilegiadas. Los cambios del motor requieren volver a desplegar la función.

## Historial y siguientes pasos
0.6.3 integra invitaciones, selección exclusiva, órdenes privadas, control por revisión y proyección por jugador. Revisión de despliegue con validación de reinicios, aislamiento de sesión y consultas cada 15 segundos con página visible.
0.6.4 incorpora controles de catálogos, gestión GM, práctica local y sesiones. En práctica puedes alternar entre GM y nación sin guardar. Ejecuta npm run pages antes de npm test. El piloto automatizado está documentado en PILOTO.md.

### Publicación estática
El cliente se conecta directamente a Auth y a la función de Supabase con URL y clave publicable. En Render Static Site usar npm test y publicar solo public/. El servidor Node anterior es opcional. El test de API usa dobles locales para Auth y almacenamiento.

### Alternativa GitHub Pages
En Settings → Pages selecciona Deploy from a branch, main y /docs. Los archivos de docs son copias del cliente. Tras modificar public ejecuta npm run pages y confirma ambos directorios juntos. Comprueba la URL de confirmación de correo en Supabase Auth antes del piloto.

## Alpha 0.6.5 · Frente regional
El centro del atlas sigue la capital o la región seleccionada. Arrastra para desplazar la vista, ajusta el zoom y pulsa Centrar para volver al foco. La capa de relieve distingue costa, bosque, montaña y mar. Los contactos son recuentos por región visible. No revelan las órdenes.

**Ejercicio sin guardar.** Helion comienza en su capital. Selecciona la región marcada, pulsa Asaltar y cierra el turno. Abre Partes de combate. El ejercicio modifica solo el escenario local.

**Asaltos.** Reserva un grupo terrestre libre con estado mínimo de 40, adyacente a una región enemiga sin pacto. Al cerrar, primero se resuelven marchas. Los grupos que asaltan no defienden su origen. Se suman por nación las fuerzas de cada unidad terrestre operativa. Cada una aporta 4 más el nivel del modelo y hasta 2 puntos de equipo y módulos, multiplicados por su estado porcentual y por 0,7 si está aislada, redondeando al entero más cercano con mínimo 1. La defensa requiere estado 20, recibe 2 en bosque, 4 en montaña y 4 en capital. Cada bando con tropas tira 1d6. El empate favorece al defensor. Cada participante pierde 10 puntos de estado si gana o 35 si pierde. La victoria atacante transfiere la región con sus instalaciones y repliega la guarnición rival a su capital. Las capitales solo admiten incursiones. La resolución terrestre es provisional, sin combate naval ni aéreo independiente.

## 0.6.8 · Atlas de soberanías

Nuevas partidas de 11 a 15 naciones. El servidor sortea una capital terrestre única por nación durante la creación. Las conexiones se guardan por versión de mapa. Elegir nación, entrar tarde o recargar no redistribuye capitales. Las partidas antiguas mantienen su geografía y posesiones.

La carta política usa provincias numeradas. La capa de relieve diferencia llanura, bosque, montaña, tierras áridas, ruinas de la Gran Ruptura, costa y agua. Al tocar una región se indican sus vecinas y terreno. Solo cuenta una frontera compartida. Los lagos son agua. Cada nación empieza con sus cuatro unidades, una base y cuatro instalaciones ligeras en su única región. El núcleo de la capital añade 30 MAT, 30 SUM y 30 ENE por turno, 1 de desarrollo y 15 de consumo energético antes de los modificadores. Quedan dos espacios industriales. El recargo de expansión aumenta tras la primera anexión. Un grupo con todos sus puntos disponibles puede gastar el turno entero en una etapa de terreno más costosa que su movilidad. Explorar ruinas añade 40 CRE al descubrimiento.

Para reproducir la geometría con Python 3, ejecutar python3 server/cartography.py, npm run pages y npm test. La geometría de distritos-1 debe mantenerse fija en partidas guardadas. Una geografía futura requerirá una clave de versión nueva.
