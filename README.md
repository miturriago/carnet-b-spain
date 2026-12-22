# Carnet B España

App para preparar **los dos exámenes** del permiso de conducir B en España: el teórico y el práctico.

## Examen teórico

- 12 clases por tema
- 133 preguntas propias con explicación, por tema o repasando fallos
- Simulacro: 30 preguntas, 30 minutos, 3 fallos como máximo
- 30 señales dibujadas
- Cambios normativos de 2026 (RD 518/2026)

## Examen práctico

- Enfocado a coche automático (código 78)
- Apartados que evalúa el examinador y tipos de falta
- 12 situaciones de tráfico dibujadas
- Checklist de comprobaciones y maniobras
- Registro de prácticas con resultado apto o no apto

## Uso

Necesita Node 18 o superior. No tiene dependencias.

```bash
npm start
```

Abre http://localhost:4178. El avance se guarda en `data/progreso.json`, que está fuera de git.

También puedes abrir `index.html` directamente. En ese caso el avance queda en el navegador, y puedes descargarlo o cargarlo en JSON desde Inicio.

## Estructura

| Archivo | Contenido |
| --- | --- |
| `index.html` | Página y estilos |
| `app.js` | Clases, preguntas, señales, situaciones y lógica |
| `server.js` | Servidor local y guardado del avance |

## Aviso

Es material de estudio personal, sin relación con la DGT. Las preguntas no son las oficiales. Contenido revisado el 22 de diciembre de 2026: confirma la normativa vigente en [dgt.es](https://www.dgt.es) y en el [BOE](https://www.boe.es).

## Autor

Mauricio Maldonado Iturriago ([@miturriago](https://github.com/miturriago))
