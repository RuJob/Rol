# TRYWIN · La Era de las Soberanías
Alpha 0.6.7 · Fase 6 · Piloto multijugador. Universo industrial retrofuturista, mapa regional de 210 hexágonos, 11–15 jugadores y GM, 25–50 turnos flexibles. Fases 1–5 aprobadas con balance provisional. Consumo fundacional de 30 ENE.

## Acceso
Regístrate, confirma el correo si se solicita y entra. El GM crea partida y comparte el código por privado. Los demás se unen y eligen nación. El GM avanza las fases. Para volver desde otro dispositivo utiliza el mismo código con la misma cuenta. El modo local 0.6.2 es independiente. La sesión se mantiene al recargar la pestaña hasta que caduque o salgas.

## Operación
Node 22 o superior. Ejecutar npm test. En una base nueva aplicar schema.sql una sola vez. Desplegar la función trywin con index.js generado por node bundle.cjs > index.js. La función valida la sesión con Auth antes de leer partidas o escribir. GET únicamente comprueba disponibilidad. Desactivar la validación JWT de la pasarela solo para esta función con validación interna. Render usa SUPABASE_URL y SUPABASE_PUBLISHABLE_KEY, npm test como build y npm start. Nunca incluir claves privilegiadas. Los cambios del motor requieren volver a desplegar la función.

## Historial y siguientes pasos
0.6.3 integra invitaciones, selección exclusiva, órdenes privadas, control por revisión y proyección por jugador. Revisión de despliegue con validación de reinicios, aislamiento de sesión y consultas cada 15 segundos con página visible.
0.6.4 incorpora controles de catálogos, gestión GM, práctica local y sesiones. En práctica puedes alternar entre GM y nación sin guardar. Ejecuta npm run pages antes de npm test. Para pruebas adicionales instala Playwright y define CHROME con la ruta de Chromium antes de ejecutar node server/ui-test.cjs. Pendientes piloto con cuentas reales, combate híbrido completo, eventos, simulaciones de balance y documentación final.

### Publicación estática
El cliente se conecta directamente a Auth y a la función de Supabase con URL y clave publicable. En Render Static Site usar npm test y publicar solo public/. El servidor Node anterior es opcional. El test de API usa dobles locales para Auth y almacenamiento.

### Alternativa GitHub Pages
En Settings → Pages selecciona Deploy from a branch, main y /docs. Las dos páginas en docs son copias del cliente. Tras modificar public ejecuta npm run pages y confirma ambos directorios juntos. Comprueba la URL de confirmación de correo en Supabase Auth antes del piloto.

## Alpha 0.6.5 · Frente regional
El centro del atlas sigue la capital o la región seleccionada. Arrastra para desplazar la vista, ajusta el zoom y pulsa Centrar para volver al foco. La capa de relieve distingue costa, bosque, montaña y mar. Los contactos son recuentos por región visible. No revelan las órdenes.

**Ejercicio sin guardar.** Helion comienza en fase 6 con el grupo en el 39. Selecciona el 40, pulsa Asaltar, cambia a GM y avanza la fase. Abre Partes de combate. El ejercicio modifica solo el escenario local.

**Asaltos.** En fase 6 reserva un grupo terrestre libre con estado mínimo de 40, adyacente a una región enemiga sin pacto. Al cerrar, primero se resuelven marchas. Los grupos que asaltan no defienden su origen. Se suman por nación las fuerzas de cada unidad terrestre operativa. Cada una aporta 4 más el nivel del modelo y hasta 2 puntos de equipo y módulos, multiplicados por su estado porcentual y por 0,7 si está aislada, redondeando al entero más cercano con mínimo 1. La defensa requiere estado 20, recibe 2 en bosque, 4 en montaña y 4 en capital. Cada bando con tropas tira 1d6. El empate favorece al defensor. Cada participante pierde 10 puntos de estado si gana o 35 si pierde. La victoria atacante transfiere la región con sus instalaciones y repliega la guarnición rival a su capital. Las capitales solo admiten incursiones. La resolución terrestre es provisional, sin combate naval ni aéreo independiente.

## Alpha 0.6.7 · El Crisol (propuesta)
Cinco escenarios experimentales de 11 a 15 naciones, ordenadas por catálogo. El GM selecciona el número de plazas al crear. Esta prueba utiliza las primeras N naciones y no asigna automáticamente a la persona que llega primero. La geografía se guarda una sola vez. Entrar y elegir únicamente afecta a la tabla de miembros. Las plazas sin elegir siguen presentes, con su economía activa si el GM decide avanzar antes de reunir al grupo. En partidas guardadas se respeta la geografía existente.

Las cuatro regiones iniciales por nación son contiguas, con un puerto y al menos dos vecinos neutrales terrestres. Cada escenario ofrece 10 regiones terrestres por nación. El resto del tablero es un mar interior conectado. Los recorridos son propuestas sin balance competitivo definitivo. En práctica el botón Siguiente fase permite seguir el turno sin cambiar al GM. Usa Mundo para ver todas las capitales.
