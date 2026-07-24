# aaora-solutions — Design System

Tokens, tipografía, espaciado, radios y estados para todos los componentes. Cualquier UI nueva debe usar estos valores.

---

## Tono

Tech minimalista. Neutros dominan, teal como único acento saturado. Tipografía sin serif. Casi nada de sombras o border-radius grande.

---

## Modo de color

Light + dark. Toggle manual con persistencia en `localStorage` (key: `aaora-theme`).

- Default: `light`
- Toggle: botón sol/luna en `Navbar.astro`
- Aplicación: atributo `data-theme="dark"` en `<html>`

Las clases Tailwind usan tokens (`bg-paper`, `text-ink`, `bg-accent`) que resuelven dinámicamente vía CSS variables en `src/styles/global.css`.

---

## Paleta

### Light (default)

| Token                   | Valor     | Uso                                      |
| ----------------------- | --------- | ---------------------------------------- |
| `--color-paper`         | `#ffffff` | `bg-paper` — fondos principales          |
| `--color-paper-subtle`  | `#f8fafc` | `bg-paper-subtle` — secciones alternas   |
| `--color-ink`           | `#0a0f1c` | `text-ink` — texto principal             |
| `--color-muted`         | `#64748b` | `text-muted` — texto secundario          |
| `--color-subtle`        | `#94a3b8` | `text-subtle` — metadata, captions       |
| `--color-border`        | `#e2e8f0` | `border-border` — separadores suaves     |
| `--color-border-strong` | `#cbd5e1` | `border-border-strong` — bordes de cards |

### Dark (`[data-theme="dark"]`)

| Token                   | Valor     |
| ----------------------- | --------- |
| `--color-paper`         | `#050811` |
| `--color-paper-subtle`  | `#0a0f1c` |
| `--color-ink`           | `#f1f5f9` |
| `--color-muted`         | `#94a3b8` |
| `--color-subtle`        | `#64748b` |
| `--color-border`        | `#1e293b` |
| `--color-border-strong` | `#334155` |

### Acento — Teal

| Variante               | Light     | Dark      | Uso                                                 |
| ---------------------- | --------- | --------- | --------------------------------------------------- |
| `--color-accent`       | `#14b8a6` | `#2dd4bf` | Principal (CTA, links, focus rings)                 |
| `--color-accent-hover` | `#0d9488` | `#14b8a6` | Hover                                               |
| `--color-accent-soft`  | `#ccfbf1` | `#042f2e` | Tints para badges, hover sutiles (`bg-accent-soft`) |

### Estados semanticos

| Token             | Light     | Dark      |
| ----------------- | --------- | --------- |
| `--color-success` | `#10b981` | `#34d399` |
| `--color-warning` | `#f59e0b` | `#fbbf24` |
| `--color-danger`  | `#ef4444` | `#f87171` |
| `--color-info`    | `#3b82f6` | `#60a5fa` |

Exponer via clases: `text-success`, `bg-danger/10`, `border-warning`, etc.

---

## Tipografia

- **Sans**: Inter (300, 400, 500, 600, 700, 800) — actual
- **Mono**: JetBrains Mono — `<code>`, badges numericos, valores tecnicos

Aplicar via `font-sans` (default) y `font-mono`.

---

## Espaciado

Escala Tailwind default. No custom. Usar `4`/`6`/`8`/`12`/`16`/`24`/`32` segun jerarquia.

---

## Border radius

| Token           | Valor    | Uso                                       |
| --------------- | -------- | ----------------------------------------- |
| `--radius-none` | `0`      | Tags, badges, code, separadores           |
| `--radius-sm`   | `4px`    | Inputs, checkboxes                        |
| `--radius-md`   | `8px`    | Cards, secciones                          |
| `--radius-lg`   | `16px`   | Cards destacadas de landing (hero, stats) |
| `--radius-full` | `9999px` | Pills, botones, avatares                  |

**Prohibido** `rounded-2xl` o mayor — rompe el lenguaje visual tech minimal.

Excepcion: `--radius-lg` solo permitido en cards de landing hero (hero-webq, stat-card-floating). Resto del sistema sigue en `--radius-md`.

Acceso via Tailwind classes `rounded-none`, `rounded-sm`, `rounded` (md), `rounded-lg`, `rounded-full`.

---

## Sombras

Maximo permitido:

```css
--shadow-card: 0 1px 2px rgba(0, 0, 0, 0.04);
```

En dark mode: `0 1px 2px rgba(0,0,0,0.4)`. Cualquier otra sombra requiere revision.

Excepcion para landing hero:

```css
--shadow-glow-accent: 0 0 80px -20px rgb(20 184 166 / 0.25);
--shadow-glow-accent-dark: 0 0 80px -20px rgb(45 212 191 / 0.35);
```

Uso restringido a `gradient-glow.astro` (fondo ambient) y `display-heading` con variante `glow`. No aplicar a cards de contenido normal.

Preferir `border-border-strong` + `bg-paper-subtle` antes que sombras.

## Gradientes

| Token               | Valor                                                              | Uso                                                     |
| ------------------- | ------------------------------------------------------------------ | ------------------------------------------------------- |
| `--gradient-accent` | `linear-gradient(135deg, #ff5a8a 0%, #ff7a3d 100%)`                | Solo en `.text-gradient` (heading decorativo "Agency.") |
| `--gradient-glow-1` | `radial-gradient(circle, rgb(20 184 166 / 0.35), transparent 70%)` | Blob glow ambient teal                                  |
| `--gradient-glow-2` | `radial-gradient(circle, rgb(168 85 247 / 0.25), transparent 70%)` | Blob glow ambient purpura (esquinas)                    |

Aplicar via clases Tailwind `text-gradient` y componentes `gradient-glow`.

---

## Motion

- GSAP + ScrollTrigger ya configurados
- Hover transitions: 150ms `ease-out`
- Hover teal: `bg-accent-soft` (tint), no box-shadow glow
- Focus ring: `outline-2 outline-offset-2 outline-accent`

---

## Iconografia

SVG inlineado en cada componente. Stroke 1.6, line-cap `round`, line-join `round`. Color siempre via `currentColor`.

---

## Componentes homologados

Cualquier componente nuevo debe responder a los tokens listados arriba. Si necesitas un valor que no esta aqui:

1. Anadirlo a este documento
2. Anadirlo a `global.css` (`@theme`)
3. Documentar su uso

No usar valores hardcoded (`#ff5a1f`, `rgba(...)` random) directamente en componentes.

### Librerias instaladas

- **shadcn/ui primitives** (en `src/components/ui/`): accordion, dialog, tooltip, popover, dropdown-menu, label, input, textarea, select, checkbox, radio-group. React + Radix UI; usar como `client:load` islands en Astro.
- **Lucide icons** (`lucide-react`): 1000+ iconos tree-shakable. Importar solo el icono usado: `import { ChevronDown } from 'lucide-react'`.
- **cn() helper** (`src/lib/utils.ts`): combinar clases Tailwind con merge de `tailwind-merge`.

### Path alias

`@/*` mapea a `src/*`. Usar en imports de utilities y componentes UI.

---

## Como extender el sistema

1. Pedir el caso al usuario (que tipo de componente, donde se usa)
2. Definir tokens nuevos si los actuales no alcanzan
3. Documentar en este archivo
4. Implementar
