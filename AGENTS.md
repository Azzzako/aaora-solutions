# aaora-solutions — reglas de proyecto

Convenciones para que el agente IA trabaje sin re-preguntar ni re-planificar.

---

## Commits

### Objetivo

Actúa como un desarrollador profesional y mantén un historial de Git limpio, consistente y fácil de revisar. Cada commit debe representar un único cambio lógico, ser completamente funcional y seguir el estándar **Conventional Commits**.

### Formato

```
<tipo>(<scope>): <descripción>
```

Sin punto final en la descripción. Verbo en infinitivo.

### Tipos permitidos

| Tipo     | Descripción                                  |
| -------- | -------------------------------------------- |
| feat     | Nueva funcionalidad                          |
| fix      | Corrección de errores                        |
| refactor | Mejora interna sin cambiar comportamiento    |
| perf     | Optimización de rendimiento                  |
| docs     | Cambios en documentación                     |
| style    | Cambios de formato sin afectar lógica        |
| test     | Agregar o modificar pruebas                  |
| build    | Cambios de compilación                       |
| ci       | Cambios de integración o despliegue continuo |
| chore    | Mantenimiento                                |
| revert   | Revertir commit anterior                     |

### Scope

Siempre que sea posible, especifica el módulo afectado. Ejemplos:

`(auth)` `(api)` `(core)` `(ui)` `(database)` `(config)` `(cli)` `(generator)` `(ai)` `(admin)` `(users)` `(shared)` `(home)`

### Reglas

1. **Un commit = un único objetivo.**
2. **Atómico**: el proyecto debe compilar, pasar lint y tests (si existen) tras el commit. Nunca commit de código roto.
3. **Pequeños**: preferir varios commits antes que uno grande.
4. **No mezclar responsabilidades**: feat + fix + docs + refactor van en commits separados.
5. **Descripción clara y específica**: nada de "arreglos", "cambios", "update", "fix", "misc".
6. **Verbo en infinitivo**: agregar, implementar, corregir, eliminar, actualizar, mejorar, optimizar, simplificar, refactorizar, crear.
7. **Sin punto final** en la descripción.
8. **Historial limpio**: prohibido `WIP`, `temp`, `prueba`, `cambios`, `update`, `fix`, `misc`.

### Pre-commit checklist

- `git status` y `git diff` revisados.
- Proyecto compila.
- Lint y types limpios.
- Pruebas pasan (cuando existan).
- Sin archivos temporales, generados innecesarios, credenciales, secretos.
- Sin `console.log` olvidados ni código comentado.
- Sin conflictos de merge.

### Permisos git

**Libre sin autorización**:

- `git status`
- `git diff`
- `git add`
- `git restore --staged <archivo>`
- `git commit`

**Requiere autorización explícita por tarea**:

- `git push`
- `git push --force`
- `git reset --hard`
- `git rebase`
- `git merge`
- `git cherry-pick`
- `git commit --amend`
- `git tag`
- `git clean -fd`

### Estrategia

1. Revisar archivos modificados.
2. Agrupar únicamente cambios relacionados.
3. Separar en múltiples commits si hay objetivos distintos.
4. Un commit por cambio lógico.
5. Mensaje siguiendo Conventional Commits.

### Regla de oro

- ¿Representa un único cambio lógico?
- ¿El proyecto sigue funcionando?
- ¿Este commit puede revertirse sin afectar otros cambios?
- ¿Otro desarrollador entiende el cambio solo leyendo el mensaje?
- ¿El mensaje describe exactamente lo que hace?

Si alguna respuesta es **no**, dividir antes de commitear.

---

## Branching

- `main` — producción, deploys automáticos a GitHub Pages.
- `staging` — pre-producción. Recibe merges desde `develop` después de pasar tests.
- `develop` — integración diaria. Recibe features y fixes.
- Features/fixes: `AAO-{slug-en-kebab-case}` desde `develop`.
- **Naming de rama**: el agente decide el slug kebab-case, máximo 4 palabras, formato `AAO-{slug}`. Al recibir una tarea, anuncia el nombre antes de crear la rama.
- Squash-merge a `develop` vía PR.
- PR `develop` → `staging` requiere pasar tests (CI workflow `test.yml`).
- PR `staging` → `main` se hace vía deploy flow (ver `## Deploy → Flujo de deploy`).

### Flujo de promoción

```
feature (AAO-*) ──PR──> develop
                          │
                          ├──PR──> staging (CI tests)
                          │           │
                          │           ├──PR──> main (deploy a Pages)
                          │           │           │
                          │           │           └──> release v{X.Y.Z}
                          │           │
                          └──hotfix──> staging ──PR──> main
```

### Triggers de deploy soportados en GitHub Pages

- **Tags `v*` NO soportan deploy** a GitHub Pages. La protection rule del environment auto-creado bloquea refs no-branch.
- Para tag-based deploy, usar Pages con `peaceiris/actions-gh-pages` en rama `gh-pages`.
- Workflow oficial con `actions/deploy-pages@v4` solo acepta `push` a branch o `workflow_dispatch` (manual desde la UI).
- Default `on: push: branches: [main]` es la opción más robusta para repos pequeños.

### Astro base path y GitHub Pages

Esta regla es **obligatoria** para que Pages sirva el sitio correctamente. Un mismatch rompe el sitio en producción con error `Loading module from ... was blocked because of a disallowed MIME type ("text/html")` (Pages devuelve 404 HTML en lugar del JS).

| Tipo de repo                                 | URL Pages espera                   | `astro.config.mjs` |
| -------------------------------------------- | ---------------------------------- | ------------------ |
| **User/org page** (`USERNAME.github.io`)     | `https://USERNAME.github.io/`      | `base: '/'`        |
| **Project page** (`USERNAME.github.io/REPO`) | `https://USERNAME.github.io/REPO/` | `base: '/REPO'`    |

`base: '/'` en un **project page** produce el error: Astro emite paths como `/_astro/...` pero Pages espera `/REPO/_astro/...` → 404 con MIME type `text/html`.

#### Verificacion pre-deploy

Antes de cualquier deploy que toque `astro.config.mjs`:

```bash
gh api repos/<owner>/<repo>/pages | jq -r '.html_url'
```

El campo `html_url` retorna la URL Pages espera. Hacerla match con el `base` actual del proyecto.

#### Leccion aprendida (2026-07-24)

Commit `097abd0` cambio `base: '/aaora-solutions'` → `base: '/'` sin verificar el tipo de repo. Produjo 404 en producción de v0.2.0. Hotfix v0.2.1 lo revirtio.

Regla operativa:

- Antes de tocar `astro.config.mjs`, validar el tipo de repo arriba
- En cualquier deploy, ejecutar el curl a `https://OWNER.github.io/REPO/` y verificar 200 + asset paths correctos antes de taggear

---

## Deploy

### Flujo de deploy

Cuando el usuario dice "vamos a deployar", el agente ejecuta de forma autonoma:

1. `git checkout develop && git pull origin develop`
2. `git checkout staging && git pull origin staging` — verificar que staging está al día con develop
3. Si develop tiene commits ahead de staging, abrir PR `develop` → `staging` (con tests CI). Esperar merge.
4. `git checkout main && git pull origin main`
5. `git merge staging` en main (FF o `--no-ff` si divergen)
6. `git push origin main` → dispara workflow en `.github/workflows/deploy.yml` (build + deploy, **sin tests**)
7. Monitorear el run con `gh run watch`
8. Si todo verde, crear release: `gh release create v{X.Y.Z} --generate-notes`
9. Reportar URL publica al usuario

El agente decide que paso ejecutar segun el estado de los remotos. No re-pregunta.

### Tests en CI

Los tests corren **solo en PR a staging**, no en deploy a main:

- Workflow `.github/workflows/test.yml` se dispara en `pull_request` con base `staging`. Ejecuta: format:check, check, vitest, build.
- Workflow `.github/workflows/deploy.yml` (deploy a Pages) **no corre tests**. Solo build + deploy. Tests ya pasaron en staging.

Regla operativa:

- Si develop tiene commits ahead de staging pero staging no los tiene, el agente debe promoverlos a staging primero (PR + esperar tests verdes) antes de promover a main.
- Hotfixes urgentes: branch directo desde `main` con prefijo `hotfix-`, PR a `staging` → tests → PR a `main` → deploy. Nunca push directo a `main`.

### Importancia de deploy

El agente evalúa commits acumulados en develop y avisa al usuario cuando detecta cambios **deploy-worthy**. Criterios:

- **Deploy-worthy** (cualquiera activa):
  - `feat:` nuevo
  - `fix:` bug user-visible
  - `perf:` mejora medible
  - `refactor:` que afecte UI o render
  - Cambios en `astro.config`, `package.json` (deps runtime), Tailwind/PostCSS, contenido de secciones (`/src/components`)

- **NO deploy-worthy** (sigue local en develop):
  - Solo `docs(agents)` puro
  - `chore(deps)` con cambios menores (lockfile pequeno, devDeps)
  - Cambios en `.md` de documentacion sin impacto de runtime

El agente informa antes de proponer deploy. El usuario decide.

### Versionado semantico

El agente decide el bump de version al crear el release segun la naturaleza del changeset develop → main:

| Bump              | Cuando                                                                         |
| ----------------- | ------------------------------------------------------------------------------ |
| **MAJOR** (X.0.0) | Rediseño total, eliminacion de seccion, breaking change de layout o estructura |
| **MINOR** (0.X.0) | Nueva seccion, feature nueva, overhaul de copy, nueva dependencia runtime      |
| **PATCH** (0.0.X) | Fix de copy, ajuste de estilo, dep patch, hotfix de tipo o animaciones         |

Reglas:

- Primer release publico arranca en **0.1.0** (pre-1.0).
- El agente cuenta commits desde el ultimo tag para estimar el bump:
  - Solo `fix`, `style`, `chore(deps)` patch → PATCH
  - Cualquier `feat`, `refactor` UI, nueva seccion → MINOR
  - Elimina o rompe algo → MAJOR
- Comando: `gh release create v{X.Y.Z} --generate-notes`
- Si hay dudas, escala al usuario con propuesta antes de crear el tag.

---

## Flujo de trabajo

### Build gate pre-PR

- Antes de abrir PR el agente ejecuta `bun run build`.
- Muestra el output al usuario y espera confirmación explícita antes de `git push` y `gh pr create`.
- Sin build verde, sin push.

### Test gate pre-PR

- Antes de declarar un commit como "listo para PR", el agente debe ejecutar la suite de tests correspondiente.
- `bun run test` (unit/component via Vitest) debe pasar.
- Si la feature toca rutas/paginas: `bun run test:e2e` (smoke E2E via Playwright) debe pasar.
- Sin tests verdes, sin push.

### Lesson: build verde != runtime verde

**Sintoma observado (jul 2026)**: PR con `bun run build` verde desplego cambios que en `bun run dev` lanzaban `TypeError: Cannot read properties of undefined (reading 'length')` en `node_modules/astro/dist/runtime/server/render/common.js:94` (funcion `stringifyChunk` del streaming SSR renderer).

**Causa raiz (parcial)**: el plugin `builtin:vite-react-refresh-wrapper` falla en modo dev con `Missing field moduleType` al transformar archivos que no son JSX. Esto puede romper el stream SSR y hacer que `stringifyChunk` reciba chunks undefined.

**Reglas preventivas**:

1. **Nunca** usar componentes dinamicos `<Tag>` con `class:list` computado en `.astro`. Preferir switch explicito:
   ```astro
   {
     as === 'h1' && (
       <h1 class={classes}>
         <slot />
       </h1>
     )
   }
   {
     as === 'h2' && (
       <h2 class={classes}>
         <slot />
       </h2>
     )
   }
   ```
2. **Siempre** smoke-testear con `bun run dev` + `curl localhost:4321/<base>/` despues de tocar componentes `.astro`. Un build verde no es suficiente.
3. **Calcular classes como string plano** (`[...].filter(Boolean).join(' ')`) en lugar de `class:list={[...]}`. Reduce superficie de bugs del renderer.
4. Si se anade una nueva dependencia runtime que tenga plugin Vite (ej. otra UI lib), verificar primero que su plugin no rompe el SSR en dev.

### Tests como red de seguridad

Tipos de test requeridos segun scope:

| Scope                       | Test type                             | Comando            |
| --------------------------- | ------------------------------------- | ------------------ |
| Cambio en logica de negocio | Unit (Vitest)                         | `bun run test`     |
| Componente UI nuevo         | Component (Vitest + @testing-library) | `bun run test`     |
| Cambio en ruta/pagina       | Smoke E2E (Playwright)                | `bun run test:e2e` |
| Cambio en SSR / streaming   | E2E + render check                    | `bun run test:e2e` |

Configuracion actual:

- **Vitest** para unit + component (env: `happy-dom`).
- **Playwright** para E2E (chromium headless contra `bun run preview` automatico via `webServer` config).
- Tests viven en `tests/unit/` y `tests/e2e/`. Co-located `.test.ts` tambien aceptable para unit.

Comandos:

- `bun run test` — Vitest run (single pass)
- `bun run test:watch` — Vitest en watch mode
- `bun run test:coverage` — Vitest con coverage v8
- `bun run test:e2e` — Playwright test (arranca `bun run preview` automaticamente)
- `bun run test:e2e:install` — instala Chromium para Playwright (solo primera vez)

Tests existentes (referencia):

- `tests/unit/cn.test.ts` — unit del helper `cn()` con clsx + tailwind-merge.
- `tests/e2e/home.spec.ts` — smoke E2E: HTTP 200, secciones visibles, marquee anima, theme toggle, sin errores de SSR en consola.

Cosas a tener en cuenta al escribir tests:

- Tests E2E deben correr contra el build de produccion (`bun run preview`), no contra `bun run dev`. Esto captura bugs que solo aparecen en el SSR stream de prod.
- Para tests que dependen de animaciones, usar `await page.emulateMedia({ reducedMotion: 'no-preference' })` antes del goto.
- `@testing-library/astro` se puede agregar mas adelante para tests de componentes `.astro` con jsdom/happy-dom; por ahora solo unit tests de `.ts`.

---

## Code style

Formatter único: **Prettier 3** con `prettier-plugin-astro`.

### Configuración (`.prettierrc.json`)

- `semi`: true
- `singleQuote`: true (JS/TS; atributos HTML en `.astro` siguen double quotes)
- `tabWidth`: 2
- `useTabs`: false
- `trailingComma`: all
- `printWidth`: 100
- `plugins`: `prettier-plugin-astro`

### Ignorados (`.prettierignore`)

`node_modules`, `.astro`, `dist`, `public`, `bun.lock`/`bun.lockb`, `*.min.js`.

### Comandos

- `bun run format` — aplica formato sobre todo
- `bun run format:check` — verifica sin modificar (CI-friendly)

### Reglas

- Antes de commitear, correr `bun run format:check`. Si falla, `bun run format`.
- Atributos HTML en `.astro` se formatean con comillas dobles (estándar del plugin).
- Names: archivos `kebab-case` (`hero.astro`, `services.astro`); componentes Astro `PascalCase.astro` para componentes reusables, `kebab-case.astro` para secciones de página (convención del proyecto: todo está en `kebab-case.astro` actualmente).
- Imports: orden alfabético dentro de cada grupo (externo → interno → relativo).
- TypeScript: `strict` mode activado via `astro/tsconfigs/strict`.
- No usar `any` salvo justificación explícita.
- No usar `console.log` olvidables — preferir `console.warn` o `console.error` para problemas, o eliminarlos antes de commitear.

### Verificación pre-PR (junto al build)

`bun run format:check` debe pasar antes del push. Si no, ejecutar `bun run format` y revisar el diff antes de commitear.

---

## Push policy

Push solo con autorización explícita del usuario para la tarea actual. Confirmar antes de `git push`, `gh pr create`, `gh pr merge` y `gh repo create`.

---

## Design system

Antes de crear cualquier componente UI nuevo o modificar estilos existentes, **consultar `DESIGN.md`** (raíz del proyecto). Ese archivo define:

- Paleta de colores (tokens CSS variables) con variantes light + dark
- Tipografía (sans Inter, mono JetBrains Mono)
- Border radius, sombras, espaciado
- Tokens semánticos (success, warning, danger, info)

Reglas:

- **Nunca** usar valores de color hardcoded (`#14b8a6`, `rgba(...)` directo en componentes)
- Usar siempre las clases Tailwind que resuelven a tokens: `bg-paper`, `text-ink`, `text-muted`, `bg-accent`, `border-border`, etc.
- Si necesitas un token nuevo (color, espaciado, radio), añadirlo primero a `DESIGN.md` y a `src/styles/global.css` `@theme`
- El modo oscuro se activa via atributo `data-theme="dark"` en `<html>` con persistencia en `localStorage` (`aaora-theme`)
- Componente de toggle vive en `src/components/ThemeToggle.astro`

### Librerias UI

Librerias instaladas y su proposito:

- **Componentes Astro propios** en `src/components/ui/` (`display-heading`, `gradient-glow`, `pill-button`, `stat-card-floating`) — componentes `.astro` puros, sin React/shadcn. Cero runtime JS en el cliente.
- **Iconos inline SVG** — sin libreria externa. Inline en cada componente con `stroke-width="1.6"`, `currentColor`, `aria-hidden="true"`.
- **cn()** en `@/lib/utils` — merge de clases Tailwind con `tailwind-merge` + `clsx`.

Cuando crees un componente interactivo, **primero buscar en `src/components/ui/`**. Si no esta, aniadirlo como componente `.astro` siguiendo el patron de los existentes (props tipadas, classes como string plano, slots en lugar de children React). Documentar en `DESIGN.md`.

### Por que NO usamos React/shadcn/lucide-react

Decision deliberada (jul 2026). El proyecto es Astro puro con componentes `.astro`. Razon:

- **Performance**: componentes `.astro` se compilan a HTML estatico en build. Sin hydration JS en cliente.
- **Bug surface**: `@astrojs/react@6` requiere Vite 8 (rolldown), incompatible con `builtin:vite-react-refresh-wrapper` de Astro 5.18 → `Missing field moduleType` errors en dev. Sin la integracion, este bug desaparece.
- **Consistencia**: shadcn/lucide eran dead code (cero imports en `src/`). Mejor remover que mantener.

Si en el futuro se necesita interactividad real (cliente state), preferir:

- Web Components via `<script>` en `.astro`
- Nano Stores para state compartido
- Solo agregar React si es estrictamente necesario, pin versiones compat.
