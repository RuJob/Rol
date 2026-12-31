# TRYWIN · La Era de las Soberanías
Alpha 0.6.4 · Fase 6 · Piloto multijugador. Universo industrial retrofuturista, mapa regional de 210 hexágonos, 11–15 jugadores y GM, 25–50 turnos flexibles. Fases 1–5 aprobadas con balance provisional. Consumo fundacional de 30 ENE.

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
