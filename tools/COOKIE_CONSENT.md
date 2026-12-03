# Consentimiento de cookies de Lumekori

**Estado: desactivado.** Las páginas estáticas publicadas por GitHub Pages no
contienen referencias al módulo ni a su CSS. No hay inicializador, aviso,
enlace de preferencias, solicitudes o acceso al almacenamiento del sistema de
consentimiento. Los archivos siguen disponibles para uso futuro. No se
incorporan cookies, publicidad, analítica ni proveedores nuevos.

## Inventario previo

- Sitio estático bilingüe con HTML versionado directamente y recursos comunes
  en `assets/`. La raíz de la rama `main` publica en GitHub Pages.
- El control antiguo del pie solo mostraba u ocultaba un texto. No guardaba
  decisiones ni habilitaba o bloqueaba servicios. Se retiraron su HTML,
  escuchadores y estilos, incluso en las previsualizaciones que los copiaban.
  Se mantienen los enlaces y los textos de todas las políticas.
- Hay fuentes remotas de Google y enlaces externos (Play Store y redes
  sociales), no píxeles sociales gestionados por el aviso anterior. La
  revisión del código de la web y del widget Alba v9 no encontró una
  integración de anuncios o analítica en el cliente. Alba carga su widget
  desde su subdominio, usa almacenamiento para la posición y la sesión de
  chat, y llama a su API cuando se envía un mensaje. No se envió ningún chat
  de prueba a producción.
- Se conservan el estado de autenticación de Firebase, las preferencias de
  interfaz existentes y el flujo del formulario de testers. Ese formulario
  inicia Firebase App Check con reCAPTCHA Enterprise y consulta la
  disponibilidad en Firestore; no son integraciones incorporadas por este
  trabajo. La evidencia del navegador depende de que el navegador permita
  completar las solicitudes externas. No se enviaron formularios ni se
  cambiaron servicios o configuraciones. Esto no es una evaluación legal ni
  una auditoría del tratamiento interno de los proveedores.

## Activación futura

1. En una rama, inventariar etiquetas, cabeceras, solicitudes y almacenamiento
   de todas las páginas y acciones relevantes desde un perfil limpio. Distinguir
   los servicios necesarios de los opcionales; revisar políticas y requisitos
   aplicables para ese despliegue. No activar por el mero hecho de tener el código.
2. Cambiar `COOKIE_CONSENT_ENABLED` a `True` en
   `tools/configure-cookie-consent.py`. Ejecutar
   `python tools/configure-cookie-consent.py` y revisar las referencias generadas
   en el HTML. En esta arquitectura sin compilación, es necesario subir el HTML
   generado junto con el cambio de configuración. No modificar a mano las
   referencias. Para desactivar, volver a `False` y regenerar.
3. Validar antes de desplegar: opción de aceptar y rechazar igualmente visibles;
   selección granular; teclado y lector de pantalla; móvil; los dos temas;
   almacenamiento bloqueado; recarga, revocación y múltiples pestañas.
   Comprobar en la pestaña de red que el rechazo y la ausencia de decisión no
   inicien servicios opcionales.
4. Para una nueva integración opcional, registrar un adaptador en
   `assets/consent/services.js`. No incorporar SDK, píxeles, preconexiones,
   iframes ni beacons directos en el HTML. El archivo de registro se importa
   antes de decidir: no debe tener efectos laterales. Cada adaptador declara
   una categoría, recibe un `AbortSignal` en `start(signal)` y devuelve
   inmediatamente una función de limpieza. Implementar baja efectiva del
   proveedor, cancelar trabajo pendiente, eliminar elementos y almacenamiento
   opcionales que el sitio pueda controlar, y comprobar que no reaparezcan al
   revocar. AbortSignal no deshace solicitudes enviadas ni garantiza apagar un
   SDK que no coopera: si no se puede detener y verificar, no desplegarlo
   con este adaptador. No instalar ningún proveedor solo para probar.
5. Incrementar `REVISION` en `assets/consent/state.js` cuando cambien las
   finalidades o los proveedores de forma relevante. Una decisión anterior,
   inválida, futura o vencida no permite servicios opcionales en la siguiente
   lectura. El valor se conserva en `localStorage` durante hasta 180 días
   como decisión vigente ({versión, fecha, selección}); no es una cookie.
   Si el navegador no deja persistir, la elección funciona solo en la página
   actual. Volver a desactivar no lee ni borra una decisión guardada previamente.
6. Antes de integrar, ejecutar las pruebas y repetir el inventario posterior.
   Registrar qué dominios sirven recursos, cuáles escriben almacenamiento y
   qué acciones lo desencadenan. Si algún verificador externo está bloqueado,
   se debe repetir la comprobación en un navegador con acceso normal.

## Verificación reproducible

Con Node 22+ y Python 3.10+:

```sh
python tools/configure-cookie-consent.py --check
node --test tools/test-cookie-consent.mjs
# El navegador y Playwright son dependencias de prueba, no del sitio.
python -m pip install playwright
python -m playwright install chromium
PYTHONDONTWRITEBYTECODE=1 python tools/check-cookie-consent-browser.py
```

El test abre una copia temporal con el sistema habilitado y comprueba el
repositorio sin habilitar, con solicitudes externas bloqueadas durante las
pruebas locales para no confundirlas con el módulo. Acepta
`--chromium /ruta` y `--axe /ruta/a/axe.min.js` para revisar el diálogo con
reglas WCAG automáticas. No sustituye un recorrido manual con lector de
pantalla ni la verificación en dispositivos o navegadores distintos.

La interfaz vive en `assets/consent/ui.js` y `ui.css`. El motor de
decisiones y los bloqueos se pueden probar sin DOM en `state.js`.
