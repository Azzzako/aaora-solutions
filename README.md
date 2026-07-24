# aaora-solutions

Landing page para consultora TI construida con **Astro 5**, **Tailwind v4**, **GSAP + ScrollTrigger** y **Lenis** (smooth scroll).

## Stack

| Capa          | Tecnología                          |
| ------------- | ----------------------------------- |
| Framework     | Astro 5 (output `static`, SPA-like) |
| Estilos       | Tailwind v4 vía `@tailwindcss/vite` |
| Animación     | GSAP + ScrollTrigger                |
| Smooth scroll | Lenis + ticker GSAP                 |
| Lenguaje      | TypeScript (strict)                 |
| Tipografía    | Inter (Google Fonts)                |
| Gestor        | bun (lockfile `bun.lock`)           |

## Estructura

```
aaora-solutions/
├── astro.config.mjs         # Astro + Tailwind vite plugin
├── package.json
├── tsconfig.json
├── public/
│   └── favicon.svg
└── src/
    ├── components/
    │   ├── Navbar.astro
    │   ├── Hero.astro
    │   ├── Services.astro     # ← editar servicios aquí
    │   ├── Process.astro
    │   ├── Showcase.astro     # ← editar casos aquí
    │   ├── Tech.astro         # ← editar stack aquí
    │   ├── Testimonials.astro # ← editar testimonios aquí
    │   ├── Cta.astro
    │   └── Footer.astro
    ├── layouts/
    │   └── BaseLayout.astro
    ├── pages/
    │   └── index.astro
    ├── scripts/
    │   ├── smooth-scroll.ts   # Lenis + scroll anchor links
    │   └── animations.ts      # GSAP ScrollTrigger reveals
    └── styles/
        └── global.css         # @import tailwindcss + theme tokens
```

## Editar contenido

Todas las secciones con datos repetibles exponen un array en el frontmatter del propio componente. Editas un solo archivo:

| Quiero cambiar…                        | Archivo                                   |
| -------------------------------------- | ----------------------------------------- |
| Servicios (título, icono, descripción) | `src/components/Services.astro`           |
| Casos / proyectos                      | `src/components/Showcase.astro`           |
| Stack tecnológico                      | `src/components/Tech.astro`               |
| Testimonios                            | `src/components/Testimonials.astro`       |
| Pasos del proceso                      | `src/components/Process.astro`            |
| Marca, logo, colors                    | `src/styles/global.css` (bloque `@theme`) |

Iconos SVG inlineados en cada componente. Se usan paths simples (`stroke`) para mantener tree-shaking.

## Scripts

Gestor de paquetes: **bun** ([instalar](https://bun.sh)).

```bash
bun install      # instalar dependencias
bun run dev      # servidor en http://localhost:4321
bun run build    # build estático en ./dist
bun run preview
```

## Animaciones

Definidas en `src/scripts/animations.ts`. Atributos `data-animate`:

- `fade` → reveal individual
- `stagger` → reveal hijo-a-hijo (cada `<ul>` o `<ol>`)
- `split` → cada carácter del texto aparece desde abajo
- `data-hero`, `data-nav`, `data-pin` → parallax, navbar shrink, scroll pin

Respeta `prefers-reduced-motion`. Configurar nuevas animaciones creando bloques con la misma forma.

## Despliegue

Build estático en `./dist`. Compatible con:

- **Vercel**: `vercel --prod`
- **Netlify**: arrastrar `dist/` o conectar repo
- **Cloudflare Pages**: build cmd `bun run build`, output `dist`
- **GitHub Pages**: subir `dist/` (workflow incluido si se requiere)

## Flujo Git

| Rama      | Propósito                      |
| --------- | ------------------------------ |
| `main`    | Producción / deploy automático |
| `develop` | Rama de trabajo diaria         |

PRs de `develop` → `main`.

## Licencia

Privado · aaora-solutions.
