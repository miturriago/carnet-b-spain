# Carnet B España

App para preparar **los dos exámenes** del permiso de conducir B en España: el teórico y el práctico.

## Examen teórico

- 26 clases organizadas en los 10 temas del manual del permiso B, en tarjetas con dibujos y preguntas rápidas
- 303 preguntas propias con explicación, por tema del libro, por clase o repasando fallos
- Enlaces a los tests oficiales de práctica de la DGT
- Simulacro: 30 preguntas, 30 minutos, 3 fallos como máximo
- 30 señales dibujadas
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
firebase use --add          # elige tu proyecto
firebase deploy             # comprueba, construye (npm run check) y sube dist/ y las reglas
```

Antes de subir, `firebase deploy` ejecuta `npm run check`: si falla el lint, un test o la build, no se despliega nada.

La app queda en `https://TU-PROYECTO.web.app`. Si usas un dominio propio, añádelo en Authentication > Settings > Authorized domains.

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

## Estructura

| Archivo | Contenido |
| --- | --- |
| `index.html` | Página y estilos |
| `src/main.js` | Estado, sincronización, pantallas, plan, rachas, liga y tarjetas |
| `src/contenido.js` | Carga el temario de `src/datos` |
| `src/datos/` | Temas, clases, preguntas y práctico |
| `src/dibujos/senales.js`, `src/dibujos/escenas.js` | Señales y escenas en SVG |
| `src/riesgo.js` | Vídeos animados de percepción del riesgo |
| `src/firebase.js`, `src/firebase-config.js` | Login con Google y guardado en Firestore |
| `public/` | Iconos, manifest y `sw.js` (la build le añade la versión y la lista de archivos) |
| `tests/` | Tests del contenido |
| `vite.config.js`, `eslint.config.js` | Build y lint |
| `firestore.rules` | Progreso privado; perfiles, códigos y mensajes solo entre amigos |
| `firebase.json` | Deploy: sube `dist/` con caché larga para `/assets` |

## Aviso

Es material de estudio personal, sin relación con la DGT. Las preguntas no son las oficiales. Contenido revisado el 28 de diciembre de 2026: confirma la normativa vigente en [dgt.es](https://www.dgt.es) y en el [BOE](https://www.boe.es).

## Autor

Mauricio Maldonado Iturriago ([@miturriago](https://github.com/miturriago))
