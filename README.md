# Pablo Limachi — Portafolio v2 (Architectural Light & Kinetic Edition)

Portafolio de ingeniería en **Astro 5 + TypeScript + Tailwind CSS v4 + islas React**, diseñado con una estética arquitectónica clara (**Blanco `#FFFFFF` + Slate `#F8FAFC` + bloques de contraste `#000000` + micro-acento Naranja Técnico `#EA580C`**) e interacciones físicas fluidas.

## Características clave

- **Hero con escultura isométrica 3D interactiva (`HeroStack3D`):** 4 capas flotantes con inclinación 3D reactiva al puntero, máscara vertical `.word-swap` y texto variable **`ProximityText`** sensible a la cercanía del cursor.
- **Ticker técnico con inercia (`KineticTicker`):** banda horizontal continua con amortiguación exponencial al pasar el mouse.
- **Vitrina de proyectos filtrable (`ProjectsShowcase`):** filtros instantáneos por área (`Producción & Go`, `Data Science & ML`, `Spring & Django`), spotlight reactivo al cursor, modal de vista rápida con galería y páginas dedicadas de caso de estudio.
- **Casos de estudio interactivos (`/proyectos/[slug]` y `/en/projects/[slug]`):** incluyen `ArchitectureDiagram` interactivo por capas y `OpenApiInspector` para explorar los endpoints reales de `Atrevida Fit`.
- **Canvas reactivo al scroll (`KineticRings`):** arcos concéntricos que aceleran suavemente con la velocidad del scroll detrás de la sección de Experiencia.
- **Soporte bilingüe nativo (`/` ES y `/en/` EN)** con CVs ATS de 1 página por idioma (`CV_Pablo Limachi.pdf` y `CV_Pablo_Limachi_EN.pdf`), portada Open Graph (`og-cover.png`), `sitemap.xml` con `hreflang`, página `404` y `JSON-LD (Person)`.

## Comandos

```bash
bun install      # (o npm install)
bun run dev      # Servidor de desarrollo (http://localhost:4321)
bun run check    # Verificación estricta TypeScript + Astro
bun run build    # Typecheck + build estático en dist/
bun run preview  # Servidor local del build de producción
```
