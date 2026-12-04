# Pablo Limachi — Portafolio v2 (Backend & Data Engineering)

Portafolio personal construido con **Astro 5**, **TypeScript**, **Tailwind CSS v4** e **islas React** para interactividad enfocada en ingeniería real.

## Características

- **Arquitectura estática ultrarrápida** con Astro + TypeScript estricto.
- **Rutas bilingües reales** (`/`, `/proyectos/[slug]` en español y `/en/`, `/en/projects/[slug]` en inglés) con SEO, Open Graph y JSON-LD (`Person`).
- **Casos de estudio dedicados** con URLs compartibles para **Atrevida Fit**, **ElectoCluster**, **Drawwwy**, **TuCasa**, **Pyground** y **Fest Finder**.
- **Diagrama de arquitectura interactivo** para inspeccionar nodos, decisiones técnicas y *trade-offs*.
- **Mini-inspector OpenAPI / Swagger interactivo** para los endpoints reales de `Atrevida Fit` (incluyendo RBAC `admin_sys` y snippets `curl` copiables).
- **Galería adaptativa Dark/Light** para las 4 pantallas de `ElectoCluster` y conmutador de tema sin flash (FOUC-free).

## Comandos

```bash
npm install
npm run dev      # Desarrollo en http://localhost:4321
npm run check    # Verificación de tipos TypeScript / Astro
npm run build    # Typecheck + build de producción en dist/
npm run preview  # Vista previa local del build de producción
```
