# Portfolio de Santiago Goncalvez

Sitio web personal de Santiago Goncalvez (developer + creator + builder) donde muestra
proyectos, servicios, proceso, testimonios y contacto. Desplegado en producción:
https://santiagogoncalvez.com

## Stack

- Astro 5 (output estático, `dist/`)
- Tailwind CSS 4 vía `@tailwindcss/vite`
- TypeScript estricto (`astro/tsconfigs/strict`)
- Motion (`motion`) para animaciones
- Fuentes: Inter y Onest (`@fontsource-variable`)
- Playwright para tests e2e

## Flujo de trabajo git (obligatorio)

- **Siempre se trabaja en `development`**: los cambios y commits van a esa rama.
- **`main` es producción y NO se toca por cuenta propia**: solo cuando Santiago lo diga
  explícitamente, después de probar todo. Recién ahí se mergea `development` → `main`.
- Después de pasar algo a producción, se vuelve a `development`.
- Los commits se hacen con la skill `super-commit` (Conventional Commits: `feat:`,
  `fix:`, `docs:`, `chore:`, `refactor:`…), atómicos y validados.

## Calidad antes de commitear

- `npm.cmd run astro -- check` (tipos) sin errores.
- `npm.cmd run build` OK.
- `npm.cmd run test:e2e` si el cambio toca la UI.
- Cero `any`/`as` en código de producción; `unknown` en los bordes (datos externos).

## Comandos

- `npm run dev` — servidor de desarrollo en http://localhost:4321
- `npm run build` — build estático a `dist/`
- `npm run preview` — preview del build
- `npm run test:e2e` — tests Playwright (levanta el dev server solo)
- `npm run test:e2e:ui` — Playwright en modo UI
- `npm run astro -- check` — chequeo de tipos

Nota: en esta máquina PowerShell bloquea `npm.ps1` (execution policy). Usar `npm.cmd`
en la shell de PowerShell.

## Estructura

```
src/
  pages/        index.astro (landing única), 404.astro
  layouts/      Layout.astro (head, SEO, theme)
  components/
    sections/   Hero/, Products/ (productos propios), Content (YouTube + redes),
                Experience, AboutMe, Contact
    shared/     Header, Footer, Main, SectionContainer, Card/, botones,
                títulos (PrincipalTitle, Subtitle, Paragraph), ThemeToggle, LogoSG
  constants/    products.mjs, site.mjs, navItems.mjs, contact.mjs, cardVariants.js
  icons/        SVGs (incluye YouTube, TikTok, Reddit)
  assets/       imágenes
  scripts/      JS de cliente
  styles/       global.css
tests/e2e/      home.spec.ts
docs/           perfil-y-links.md, fuentes, logos, imágenes, favicons
public/         estáticos servidos tal cual
```

## Gotchas verificados en esta máquina

- `fetch` (undici) en build time deja un handle abierto que crashea el cierre del
  build en Windows (`Assertion failed ... uv async.c`). En `Content.astro` se usa
  `node:https` con `agent: false` y `connection: close` en su lugar.
- La instalación de browsers de Playwright (`npx playwright install chromium`) se
  cuelga al 100% de la descarga en esta máquina: los e2e no corren localmente por
  ahora. Validar con `npm.cmd run build` + `npm.cmd run astro -- check`.

## Convenciones

- **Estilo de copy y UI (regla de Santiago)**:
  - Nada de texto todo en mayúsculas (se lee como generado por IA). Punto verde sutil
    (o blanco) para estados, no "EN PRODUCCIÓN".
  - Nunca guiones largos (—) ni punto medio (·). Usar guion común (-), coma o punto.
  - Copys muy simples, cortos y directos. Que se entiendan sin jerga y se
    complementen con lo visual.
  - Estética minimalista en blanco y negro; el color solo como acento mínimo.
- Alias de imports (en `astro.config.mjs` y `tsconfig.json`): `@`, `@components`,
  `@sections`, `@shared`, `@icons`, `@assets`, `@styles`, `@scripts`, `@constants`.
- Indentación con 3 espacios en `.astro`, `.mjs`, `.ts` y configs.
- Contenido editable (nav, contacto) vive en `src/constants/`, no hardcodeado en componentes.
- Secciones de la home se componen en `src/pages/index.astro` dentro de `SectionContainer`.
- Estilos inline en el build (`inlineStylesheets: "always"`).
- Tema claro/oscuro con toggle y clase `dark` en `<html>`.
- Diseño mobile-first, accesible, enfocado en performance y UX.
