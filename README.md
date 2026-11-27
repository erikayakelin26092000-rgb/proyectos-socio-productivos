# Proyectos Socioproductivos · Educación Media (MPPE)

Presentación web de 13 láminas para orientar a estudiantes de 5to año sobre los Proyectos
Socioproductivos. Incluye notas del orador, trivia, guía del informe, banco de ideas y modo
proyector.

## Stack

- React 19 + TypeScript (strict)
- Vite 7
- Tailwind CSS 4
- Playwright para pruebas end-to-end

## Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Typecheck (`tsc --noEmit`) y build de producción |
| `npm run preview` | Sirve el build |
| `npm run typecheck` | Solo comprobación de tipos |
| `npm run lint` | ESLint (flat config + reglas de hooks) |
| `npm test` | Tests Playwright (usa Chrome instalado en local) |
| `npm run test:report` | Abre el último informe de Playwright |

## Estructura

```
src/
  slides.ts                 Registro único: orden, metadatos, notas y componente
  data/
    slideContent.ts         Contenido educativo de las láminas
    quizData.ts             Preguntas de la trivia
    guideTemplate.ts        Estructura del informe y consejos
    projectIdeas.ts         Banco de ideas y áreas
  components/
    slides/                 Componentes de lámina + contrato SlideComponentProps
    ui/                     Modal, SlideShell, PhaseBanner, Card
    Header / Controls / SpeakerNotes / SlideViewer / modales
  utils/                    deck (escala), clipboard, audio, cn
tests/deck.spec.ts          Pruebas de comportamiento en navegador real
```

### Añadir o reordenar una lámina

1. Crea el componente en `src/components/slides/` con el tipo `SlideComponentProps`.
2. Añade una entrada a `SLIDES` en `src/slides.ts` con su `component` y `variant`
   (`cover`, `content` o `closing`).

No hay que tocar el visor, el contador ni la vista de cuadrícula: todos se derivan del
registro.

### Contenido

El texto pedagógico vive en `src/data/slideContent.ts`. Las notas del orador viven junto a
cada lámina en `src/slides.ts`.

## Atajos de teclado

| Tecla | Acción |
| --- | --- |
| `→` / `Espacio` / `PageDown` | Siguiente lámina |
| `←` / `PageUp` | Lámina anterior |
| `Home` / `End` | Primera / última lámina |
| `N` | Mostrar u ocultar notas del orador |
| `G` | Vista de cuadrícula |
| `Esc` | Cerrar notas o el diálogo abierto |

Mientras un diálogo está abierto, el teclado pertenece al diálogo: no se cambia de lámina.

## Accesibilidad

- Diálogos con `<dialog>` nativo y `showModal()`: foco atrapado, `Esc`, fondo inerte y
  devolución de foco al botón que lo abrió.
- `lang="es"` y región `role="status"` que anuncia el cambio de lámina.
- Controles con nombre accesible, estado (`aria-pressed`, `aria-expanded`) y objetivos de
  al menos 24 px.
- Animaciones desactivadas con `prefers-reduced-motion`.

## Verificación

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

En CI (`.github/workflows/ci.yml`) se ejecutan lint, typecheck, tests en Chromium y build.

## Distribución offline

`vite-plugin-singlefile` inserta el JS y el CSS en `dist/index.html`, pero **la app no es
todavía autocontenida**: las imágenes de `public/images` se emiten como archivos aparte
≈1 MB y las fuentes se cargan desde Google Fonts. Para usarla sin internet conviene importar
las imágenes desde `src/assets` (convertidas a WebP) y servir las fuentes en local.
