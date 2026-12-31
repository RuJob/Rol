# TRYWIN · La Era de las Soberanías
Alpha 0.6.8 · Fase 6 · Piloto multijugador. Universo industrial retrofuturista, mapa regional de 210 regiones, 11–15 jugadores y GM, 25–50 turnos flexibles. Fases 1–5 aprobadas con balance provisional. Consumo fundacional de 30 ENE.

## Acceso
Regístrate, confirma el correo si se solicita y entra. El GM crea partida y comparte el código por privado. Los demás se unen y eligen nación. El GM avanza las fases. Para volver desde otro dispositivo utiliza el mismo código con la misma cuenta. La práctica actual funciona en memoria y se reinicia al salir. La sesión se mantiene al recargar la pestaña hasta que caduque o salgas.

## Operación
Node 22 o superior. Ejecutar npm test. En una base nueva aplicar schema.sql una sola vez. Desplegar la función trywin con index.js generado por node bundle.cjs > index.js. La función valida la sesión con Auth antes de leer partidas o escribir. GET únicamente comprueba disponibilidad. Desactivar la validación JWT de la pasarela solo para esta función con validación interna. Render usa SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY, npm test como build y npm start. Nunca incluir claves privilegiadas. Los cambios del motor requieren volver a desplegar la función.

## Historial y siguientes pasos
0.6.3 integra invitaciones, selección exclusiva, órdenes privadas, control por revisión y proyección por jugador. Revisión de despliegue con validación de reinicios, aislamiento de sesión y consultas cada 15 segundos con página visible.
0.6.4 incorpora controles de catálogos, gestión GM, práctica local y sesiones. En práctica puedes alternar entre GM y nación sin guardar. Ejecuta npm run pages antes de npm test. Para pruebas adicionales instala Playwright y define CHROME con la ruta de Chromium antes de ejecutar node server/ui-test.cjs. Pendientes piloto con cuentas reales, combate híbrido completo, eventos, simulaciones de balance y documentación final.

### Publicación estática
El cliente se conecta directamente a Auth y a la función de Supabase con URL y clave publicable. En Render Static Site usar npm test y publicar solo public/. El servidor Node anterior es opcional. El test de API usa dobles locales para Auth y almacenamiento.

### Alternativa GitHub Pages
En Settings → Pages selecciona Deploy from a branch, main y /docs. Los archivos de docs son copias del cliente. Tras modificar public ejecuta npm run pages y confirma ambos directorios juntos. Comprueba la URL de confirmación de correo en Supabase Auth antes del piloto.

## Alpha 0.6.5 · Frente regional
El centro del atlas sigue la capital o la región seleccionada. Arrastra para desplazar la vista, ajusta el zoom y pulsa Centrar para volver al foco. La capa de relieve distingue costa, bosque, montaña y mar. Los contactos son recuentos por región visible. No revelan las órdenes.

**Ejercicio sin guardar.** Helion comienza en fase 6 en su capital. Selecciona la región marcada, pulsa Asaltar, cambia a GM y avanza la fase. Abre Partes de combate. El ejercicio modifica solo el escenario local.

**Asaltos.** En fase 6 reserva un grupo terrestre libre con estado mínimo de 40, adyacente a una región enemiga sin pacto. Al cerrar, primero se resuelven marchas. Los grupos que asaltan no defienden su origen. Se suman por nación las fuerzas de cada unidad terrestre operativa. Cada una aporta 4 más el nivel del modelo y hasta 2 puntos de equipo y módulos, multiplicados por su estado porcentual y por 0,7 si está aislada, redondeando al entero más cercano con mínimo 1. La defensa requiere estado 20, recibe 2 en bosque, 4 en montaña y 4 en capital. Cada bando con tropas tira 1d6. El empate favorece al defensor. Cada participante pierde 10 puntos de estado si gana o 35 si pierde. La victoria atacante transfiere la región con sus instalaciones y repliega la guarnición rival a su capital. Las capitales solo admiten incursiones. La resolución terrestre es provisional, sin combate naval ni aéreo independiente.

## 0.6.8 · Atlas de soberanías

Nuevas partidas de 11 a 15 naciones. El servidor sortea una capital terrestre única por nación durante la creación. Las conexiones se guardan por versión de mapa. Elegir nación, entrar tarde o recargar no redistribuye capitales. Las partidas antiguas mantienen su geografía y posesiones.

La carta política usa provincias numeradas. La capa de relieve diferencia llanura, bosque, montaña, tierras áridas, ruinas de la Gran Ruptura, costa y agua. Al tocar una región se indican sus vecinas y terreno. Solo cuenta una frontera compartida. Los lagos son agua. Cada nación empieza con sus cuatro unidades, una base y cuatro instalaciones ligeras en su única región. El núcleo de la capital añade 30 MAT, 30 SUM y 30 ENE por turno, 1 de desarrollo y 15 de consumo energético antes de los modificadores. Quedan dos espacios industriales. El recargo de expansión aumenta tras la primera anexión. Un grupo con todos sus puntos disponibles puede gastar el turno entero en una etapa de terreno más costosa que su movilidad. Explorar ruinas añade 40 CRE al descubrimiento.

Para reproducir la geometría con Python 3, ejecutar python3 server/cartography.py, npm run pages y npm test. La geometría de distritos-1 debe mantenerse fija en partidas guardadas. Una geografía futura requerirá una clave de versión nueva.
