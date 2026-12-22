# Carnet B España

App para preparar **los dos exámenes** del permiso de conducir B en España: el teórico y el práctico.

## Examen teórico

- 12 clases por tema
- 185 preguntas propias con explicación, por tema o repasando fallos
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
4. Configuración del proyecto > Tus apps > **Web** (`</>`): registra la app y copia el objeto `firebaseConfig` en `firebase-config.js`.
5. En la terminal:

```bash
npm i -g firebase-tools
firebase login
firebase use --add          # elige tu proyecto
firebase deploy             # sube la web y las reglas de firestore.rules
```

La app queda en `https://TU-PROYECTO.web.app`. Si usas un dominio propio, añádelo en Authentication > Settings > Authorized domains.

## Probar en local

```bash
npm start
```

Abre http://localhost:4178. El login con Google funciona en `localhost` sin configurar nada más.

## Estructura

| Archivo | Contenido |
| --- | --- |
| `index.html` | Página y estilos |
| `app.js` | Clases, preguntas, señales, situaciones y lógica |
| `server.js` | Servidor local para probar |
| `firebase.js` | Login con Google y guardado en Firestore |
| `firebase-config.js` | Configuración web de tu proyecto de Firebase |
| `firestore.rules` | Progreso privado; perfiles, códigos y mensajes solo entre amigos |
| `firebase.json` | Configuración del deploy |
| `manifest.webmanifest`, `sw.js`, `icons/` | App instalable y uso sin conexión |

## Aviso

Es material de estudio personal, sin relación con la DGT. Las preguntas no son las oficiales. Contenido revisado el 22 de diciembre de 2026: confirma la normativa vigente en [dgt.es](https://www.dgt.es) y en el [BOE](https://www.boe.es).

## Autor

Mauricio Maldonado Iturriago ([@miturriago](https://github.com/miturriago))
