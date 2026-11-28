# Proyectos Socioproductivos · Educación Media (MPPE)

Presentación web de 13 láminas para orientar a estudiantes de 5to año sobre los Proyectos
Socioproductivos. Incluye notas del orador, trivia, guía del informe, banco de ideas y modo
proyector.

**Demo:** https://erikayakelin26092000-rgb.github.io/proyectos-socio-productivos/

## Créditos

- **Tutor:** Elvis Polanco
- **Institución:** Unidad Educativa Hijos de Luz
- **Localidad:** Bucaral, Flor Amarillo, Valencia, Edo. Carabobo
- **Directora:** Iris de Mujica
- **Docente guía de 5to año:** Jose Guevara
- **WhatsApp:** [0414-471-9804](https://wa.me/584144719804)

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
    institution.ts          Datos del tutor, institución y contacto
    quizData.ts             Preguntas de la trivia
    guideTemplate.ts        Estructura del informe y consejos
    projectIdeas.ts         Banco de ideas y áreas
  components/
    slides/                 Componentes de lámina + contrato SlideComponentProps
    ui/                     Modal, SlideShell, PhaseBanner, Card
    Header / Controls / SpeakerNotes / SlideViewer / modales
  utils/                    deck (escala), clipboard, audio, cn
  assets/                   Imágenes WebP que Vite inlinea en el build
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

## Despliegue en GitHub Pages

El sitio se publica con `.github/workflows/pages.yml` en cada push a `main` (o manualmente
con **Actions → Deploy to GitHub Pages → Run workflow**). El workflow ejecuta los tests,
compila con `GITHUB_PAGES=true` —lo que fija `base` en `/proyectos-socio-productivos/`— y
publica `dist` como artefacto de Pages. Un test rojo bloquea el despliegue.

Requisito único: en **Settings → Pages**, la fuente debe ser **GitHub Actions**. El workflow
intenta habilitarla automáticamente; si el token no tiene permiso, actívala una vez a mano.

URL publicada: https://erikayakelin26092000-rgb.github.io/proyectos-socio-productivos/

## Distribución offline

`vite-plugin-singlefile` inserta el JS, el CSS y las dos imágenes WebP dentro de
`dist/index.html` (≈950 kB), así que el build es un único archivo. La **única dependencia
externa son las fuentes de Google Fonts**: para uso sin internet, sirve las fuentes en local.

