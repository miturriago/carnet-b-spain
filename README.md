# Carnet B España

App para preparar **los dos exámenes** del permiso de conducir B en España: el teórico y el práctico.

## Examen teórico

- 26 clases organizadas en los 10 temas del manual del permiso B, en tarjetas con dibujos y preguntas rápidas
- 303 preguntas propias con explicación, por tema del libro, por clase o repasando fallos
- Enlaces a los tests oficiales de práctica de la DGT
- Simulacro: 30 preguntas, 30 minutos, 3 fallos como máximo
- 30 señales dibujadas y dibujos interactivos en las clases: tarjetas que se giran, juego de prioridad animado, escala de alcohol y frenada según la velocidad
- 8 vídeos animados de percepción del riesgo, como en el examen nuevo de la DGT
- Cambios normativos de 2026 (RD 518/2026)

## Examen práctico

- Enfocado a coche automático (código 78)
- Apartados que evalúa el examinador y tipos de falta
- 12 situaciones de tráfico dibujadas
- Checklist de comprobaciones y maniobras
- Registro de prácticas con resultado apto o no apto

## Para seguir estudiando

- **Plan de estudio**: pones la fecha tentativa del teórico (y del práctico), los minutos al día y los días de la semana. Cada día te dice qué toca y se reajusta solo si te saltas un día.
- **Rachas**: meta diaria de 10 puntos (1 por pregunta, 10 por clase leída). Cada 7 días seguidos ganas un protector que cubre un día fallado.
- **Avisos de racha**: si a la hora que eliges (17:00 a 22:00) aún no has llegado a la meta, te llega una notificación al móvil. Se activan en la pantalla de racha. En iPhone hace falta tener la app instalada en la pantalla de inicio (iOS 16.4 o más).
- **Amigos y liga semanal**: añades amigos con un código o un enlace, compites por puntos de lunes a domingo y puedes picar con frases fijas a quien va por detrás.
- **App instalable (PWA)**: se añade a la pantalla de inicio del móvil, abre a pantalla completa y funciona sin conexión.

## Progreso con tu cuenta de Google

Al entrar con Google, todo el avance (clases leídas, respuestas, simulacros, checklist y prácticas) se guarda en Firestore, en `progreso/{uid}`, y se sincroniza entre dispositivos. Sin sesión, se queda en el navegador. Al entrar, lo que tenías en el navegador se suma a tu cuenta.

## Desplegar en Firebase (plan gratuito Spark)

1. Crea un proyecto en https://console.firebase.google.com
2. **Authentication** > Sign-in method > activa **Google**.
3. **Firestore Database** > Crear base de datos (modo producción, región `eur3` o `europe-southwest1`).
4. Configuración del proyecto > Tus apps > **Web** (`</>`): registra la app y copia el objeto `firebaseConfig` en `src/firebase-config.js`.
5. En la terminal:

```bash
npm i -g firebase-tools
firebase login
firebase use --add          # elige tu proyecto (en este repo ya está: smartseals-prueba)
firebase deploy             # comprueba, construye (npm run check) y sube dist/ y las reglas
```

Antes de subir, `firebase deploy` ejecuta `npm run check`: si falla el lint, un test o la build, no se despliega nada.

La app queda en `https://TU-PROYECTO.web.app`. Si usas un dominio propio, añádelo en Authentication > Settings > Authorized domains.

## Avisos de racha

- La app guarda en `avisos/{uid}` los dispositivos que quieren aviso (tokens de Firebase Cloud Messaging), la hora y la zona horaria.
- `.github/workflows/avisos.yml` ejecuta `scripts/avisos.js` cada hora. Avisa a quien, en su zona horaria, esté en la hora elegida, no haya llegado a la meta, tenga racha y no haya recibido ya el aviso hoy (`ult`). Si un token ya no vale, lo borra.
- La racha se calcula con `src/racha.js`, el mismo código que usa la app, y tiene en cuenta los protectores.
- El repo es público, así que el registro de la tarea solo muestra recuentos, nunca datos de nadie.
- Desde la pestaña **Actions > Avisos de racha > Run workflow** se puede lanzar a mano: con "Solo calcular" no envía nada, y con "Ignorar la hora" avisa ya a quien esté en riesgo, y con "Mandar un mensaje de prueba" comprueba que las notificaciones llegan.
- GitHub pausa las tareas programadas de un repo público tras 60 días sin commits. Si pasa, se reactiva desde esa misma pestaña.

Para configurarlo en un proyecto nuevo:

1. **Clave pública (VAPID)**: Consola de Firebase > Configuración del proyecto > Cloud Messaging > Configuración web > Certificados de push web > *Generar par de claves*. Copia la clave en `vapidKey` de `src/firebase-config.js`. Mientras esté vacía, la app no muestra los avisos.
2. **Cuenta de servicio**: Configuración del proyecto > Cuentas de servicio > *Generar nueva clave privada*. Guárdala como secreto del repo y borra el archivo:

   ```bash
   gh secret set FIREBASE_SERVICE_ACCOUNT < ruta/al/archivo.json
   rm ruta/al/archivo.json
   ```

3. `firebase deploy` sube también las reglas de `avisos/{uid}`.

## Desarrollo

Necesitas Node 20.19 o más reciente.

```bash
npm install
npm run dev        # http://localhost:4178 con recarga al guardar
npm test           # comprueba temario y preguntas
npm run lint       # busca variables sin definir y errores comunes
npm run build      # genera dist/ para producción
npm run preview    # prueba la build de dist/ en local
```

El login con Google funciona en `localhost` sin configurar nada más. En desarrollo no se registra el service worker, así nunca ves archivos viejos.

## Cambiar el contenido

Todo el temario está en `src/datos` y no hace falta tocar código:

- `temas.json`: los 10 temas del libro y, en orden, sus clases (`id`, `titulo`, `consejo`).
- `clases/<id>.html`: el texto de cada clase. Cada `<h3>` es una tarjeta.
- `preguntas.json`: una pregunta por línea. La primera opción es la correcta (la app las baraja). `dibujo` es opcional: una señal (`stop`), una escena (`m:der`) o un vídeo (`v:pelota`).
- `practico.json`: revisión del coche, faltas y maniobras del examen práctico.

**El `id` de una pregunta no se cambia ni se reutiliza nunca**: es lo que guarda el progreso. Para añadir una, usa el siguiente número libre de su clase (por ejemplo `vel-18`). Para quitarla, bórrala sin renumerar las demás. `npm test` avisa si hay ids repetidos, opciones repetidas o dibujos que no existen.

### Añadir una clase o un tema

1. Crea `src/datos/clases/<id>.html` con su texto. El `id` son 3 letras minúsculas que no usa ninguna otra clase.
2. Añádela en `temas.json`, dentro de su tema y en el orden en que se estudia. Un tema nuevo es otro objeto `{ "titulo", "clases" }`.
3. Escribe al menos 5 preguntas con `"tema": "<id>"` e ids `<id>-1`, `<id>-2`…
4. `npm test` comprueba que no falte nada: clase sin archivo, archivo sin clase o clase sin preguntas.

### Dibujos dentro de las clases

Los dibujos de las tarjetas están en `FIG`, en `src/main.js`, y se enganchan por el **título exacto del `<h3>`** de la clase (o `"Lo esencial"` para el texto que va antes del primer `<h3>`). Si cambias el título de un `<h3>` que tiene dibujo, cambia también su clave en `FIG` o el dibujo deja de salir.

`USED` evita que una pregunta rápida repita el dibujo que ya sale en el juego de la clase.

## Cómo se guarda el progreso

- Sin sesión, en `localStorage` con la clave `carnetB1`. Con sesión, además en Firestore (`progreso/{uid}`), y al entrar se juntan los dos.
- `l`: clases leídas `{ id: [leída, fecha] }`. `q`: preguntas `{ id: [aciertos, fallos, última bien] }`. También guarda simulacros (`ex`), checklist (`ck`), registro de prácticas (`log`), puntos por día (`dy`), plan (`pl`) y protectores de racha (`se`, `su`).
- Al cargar, `clean()` descarta lo que ya no existe: preguntas cuyo id no está en `preguntas.json` y clases leídas antes de `RESET` (28-12-2026, cuando se reorganizó el temario por los temas del libro). Por eso los ids no se cambian nunca.

## Estructura

| Archivo | Contenido |
| --- | --- |
| `index.html` | Página y estilos |
| `src/main.js` | Estado, sincronización, pantallas, plan, rachas, liga y tarjetas |
| `src/contenido.js` | Carga el temario de `src/datos` |
| `src/datos/` | Temas, clases, preguntas y práctico |
| `src/dibujos/senales.js`, `src/dibujos/escenas.js` | Señales y escenas en SVG |
| `src/riesgo.js` | Vídeos animados de percepción del riesgo |
| `src/racha.js` | Racha, protectores y texto del aviso (lo usan la app y el servidor) |
| `scripts/avisos.js`, `.github/workflows/avisos.yml` | Aviso de racha diario desde GitHub Actions |
| `src/firebase.js`, `src/firebase-config.js` | Login con Google y guardado en Firestore |
| `public/` | Iconos, manifest y `sw.js` (la build le añade la versión y la lista de archivos) |
| `tests/` | Tests del contenido |
| `vite.config.js`, `eslint.config.js` | Build y lint |
| `firestore.rules` | Progreso y avisos privados; perfiles, códigos y mensajes solo entre amigos |
| `firebase.json` | Deploy: sube `dist/` con caché larga para `/assets` |

## Pendiente

- Confirmar en la DGT cuántos puntos devuelve el curso de sensibilización (las fuentes dicen 4 o 6) y añadir la cifra a la clase `doc`.
- Paso 2 de la migración, si la app crece: pasar las pantallas a Svelte o Preact.

## Aviso

Es material de estudio personal, sin relación con la DGT. Las preguntas no son las oficiales. Contenido revisado el 28 de diciembre de 2026: confirma la normativa vigente en [dgt.es](https://www.dgt.es) y en el [BOE](https://www.boe.es).

## Autor

Mauricio Maldonado Iturriago ([@miturriago](https://github.com/miturriago))
