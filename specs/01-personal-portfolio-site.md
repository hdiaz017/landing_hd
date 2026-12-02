# SPEC 01 — Sitio web personal (portafolio y CV) de una sola página

> **Status:** approved
> **Depends on:** Ninguna
> **Date:** 2026-12-01
> **Objective:** Construir y publicar en Netlify un sitio estático en español, de una sola página, que muestre quién soy, mis proyectos y mi CV (con PDF descargable) y se pueda compartir con una URL pública.
> **Nota:** el SPEC 02 reemplaza las secciones `#cv` y `#contacto` de este spec: los enlaces de contacto y el botón de CV pasan a mostrarse junto al nombre y las dos secciones se eliminan.

---

## Por qué existe este spec

El repo es el starter básico de Astro sin contenido propio. Este spec define el primer entregable completo y compartible. El inglés queda fuera a propósito, pero la estructura se prepara para añadirlo después sin reescribir componentes (ver Decisiones).

---

## Alcance

**Dentro:**

- Una única página `/` en español con cuatro secciones ancladas: Sobre mí (`#sobre-mi`), Proyectos (`#proyectos`), CV (`#cv`) y Contacto (`#contacto`). _(CV y Contacto reemplazadas por el SPEC 02.)_
- Proyectos gestionados con una content collection de Astro (`src/content/projects/*.md`) validada con schema.
- Sección CV renderizada en la web (experiencia, educación, habilidades) más botón de descarga de un PDF servido desde `public/`.
- Contacto solo mediante enlaces: email (`mailto:`), GitHub y LinkedIn.
- Estilos con CSS scoped de Astro, minimalista, con modo claro/oscuro vía `prefers-color-scheme`.
- Metadatos básicos para compartir: `<title>`, `description`, Open Graph (título, descripción, imagen) y `lang="es"`.
- Diseño responsive (móvil y escritorio).
- Despliegue en Netlify con URL pública como último paso.

**Fuera de alcance (para specs futuros):**

- Versión en inglés e i18n (`/es`, `/en`, selector de idioma, CV en inglés). Spec propio.
- Páginas de detalle por proyecto (`/proyectos/[slug]`).
- Formulario de contacto o cualquier backend.
- Blog, analíticas, comentarios o CMS.
- Dominio propio personalizado.
- Tailwind u otro framework de UI/CSS.
- Tests automatizados y linter.

---

## Modelo de datos

**Collection `projects`** (`src/content.config.ts`, loader `glob` sobre `src/content/projects/*.md`):

```ts
// Schema (Zod, vía astro:content)
const projects = defineCollection({
   loader: glob({ pattern: '*.md', base: './src/content/projects' }),
   schema: ({ image }) =>
      z.object({
         title: z.string(),
         summary: z.string().max(200), // texto corto para la tarjeta
         tags: z.array(z.string()), // p. ej. ["Astro", "TypeScript"]
         repoUrl: z.url().optional(),
         demoUrl: z.url().optional(),
         cover: image().optional(), // imagen en src/assets/projects/
         order: z.number().default(0), // menor = aparece primero
         featured: z.boolean().default(false),
      }),
});
```

El cuerpo Markdown de cada proyecto es opcional en este spec: solo se usa `summary` en la tarjeta.

**Perfil y CV** (`src/data/profile.ts` y `src/data/cv.ts`, objetos TypeScript tipados):

```ts
// src/data/profile.ts
export const profile = {
   name: '', // nombre completo
   headline: '', // p. ej. "Desarrollador de software"
   about: '', // 2–3 párrafos para #sobre-mi
   email: '',
   githubUrl: '',
   linkedinUrl: '',
   cvPdfPath: '/cv-es.pdf',
};

// src/data/cv.ts
export const cv = {
   experience: [
      /* { role, company, period, bullets: string[] } */
   ],
   education: [
      /* { title, institution, period } */
   ],
   skills: [
      /* { group: string, items: string[] } */
   ],
};
```

Convenciones:

- Todo el texto visible vive en `src/data/` o en los `.md` de proyectos, nunca incrustado en los componentes. Esto deja el contenido separado de la presentación para el futuro spec de i18n.
- El PDF se coloca en `public/cv-es.pdf` y se sirve en `/cv-es.pdf`.
- Imágenes de portada en `src/assets/projects/` (procesadas por Astro).
- El contenido inicial son datos reales proporcionados por mí; mientras no existan, se usan valores de ejemplo claramente marcados para sustituir.

---

## Plan de implementación

Cada paso deja el sitio ejecutable con `pnpm dev` y compilable con `pnpm build`.

1. **Limpiar el starter.** Eliminar `src/components/Welcome.astro` y el contenido por defecto de `src/pages/index.astro`; dejar una página con un `<h1>` vacío. Ajustar `src/layouts/Layout.astro` con `lang="es"`, `<title>` y `description` configurables por prop. Verificación: `pnpm dev` muestra la página sin referencias al starter.
2. **Estilos base.** Crear `src/styles/global.css` con variables CSS (colores, tipografía, espaciado), modo claro/oscuro con `prefers-color-scheme` y un contenedor centrado; importarlo en `Layout.astro`.
3. **Datos de perfil.** Crear `src/data/profile.ts` y `src/data/cv.ts` con los tipos y valores iniciales.
4. **Cabecera y navegación.** Crear `src/components/Header.astro` con enlaces ancla a las cuatro secciones y añadirlo al layout. Verificación: los enlaces hacen scroll a cada sección (vacías, con su `id`).
5. **Sección Sobre mí.** Crear `src/components/About.astro` que lea `profile` e incluirla en `index.astro` con `id="sobre-mi"`.
6. **Content collection de proyectos.** Crear `src/content.config.ts` con el schema y al menos dos archivos de ejemplo en `src/content/projects/`. Verificación: `pnpm build` valida el schema; un campo inválido hace fallar el build.
7. **Sección Proyectos.** Crear `src/components/ProjectCard.astro` y `src/components/Projects.astro`, que consulte la colección con `getCollection`, ordene por `order` y renderice tarjetas con título, resumen, tags y enlaces a repo/demo cuando existan.
8. **Sección CV.** Crear `src/components/CV.astro` que renderice `cv` (experiencia, educación, habilidades) y un botón «Descargar CV (PDF)» enlazado a `profile.cvPdfPath`. Colocar el PDF en `public/cv-es.pdf`.
9. **Sección Contacto.** Crear `src/components/Contact.astro` con enlaces a email, GitHub y LinkedIn (`target="_blank"` y `rel="noopener noreferrer"` en los externos).
10.   **Metadatos para compartir.** Añadir en `Layout.astro` las etiquetas Open Graph y Twitter Card; añadir `public/og-image.png` y definir `site` en `astro.config.mjs` con la URL de Netlify.
11.   **Revisión responsive y accesibilidad básica.** Ajustar estilos para móvil, asegurar jerarquía de encabezados (`h1` único, `h2` por sección), `alt` en imágenes y foco visible en enlaces.
12.   **Desplegar en Netlify.** Crear `netlify.toml` con `build.command = "pnpm build"` y `publish = "dist"`, fijar la versión de Node, conectar el repo y publicar. Anotar la URL pública en `README.md`.

---

## Criterios de aceptación

- [ ] `pnpm build` termina sin errores ni advertencias de schema.
- [ ] `pnpm astro check` termina sin errores (tras instalar `@astrojs/check` y `typescript`).
- [ ] No queda ninguna referencia al starter de Astro (`Welcome.astro`, textos de plantilla).
- [ ] La ruta `/` muestra las secciones Sobre mí, Proyectos, CV y Contacto, en ese orden.
- [ ] Cada enlace de la cabecera lleva a su sección mediante el `id` correspondiente.
- [ ] La sección Proyectos muestra una tarjeta por cada archivo en `src/content/projects/`, ordenadas por `order`.
- [ ] Añadir un archivo válido en `src/content/projects/` y reconstruir agrega una tarjeta sin tocar ningún componente.
- [ ] Un proyecto con `repoUrl` inválido hace fallar `pnpm build`.
- [ ] El botón «Descargar CV (PDF)» descarga o abre `/cv-es.pdf` y el archivo existe en `dist/`.
- [ ] Los enlaces de email, GitHub y LinkedIn apuntan a los valores de `profile.ts` y los externos abren con `rel="noopener noreferrer"`.
- [ ] `<html>` tiene `lang="es"` y la página tiene un único `<h1>`.
- [ ] El HTML generado incluye `og:title`, `og:description` y `og:image`.
- [ ] Al cambiar la preferencia del sistema a oscuro, los colores cambian sin romper el contraste de texto.
- [ ] A 375 px de ancho no hay scroll horizontal.
- [ ] Lighthouse (modo móvil) da ≥ 90 en Accesibilidad y en Rendimiento sobre la URL publicada.
- [ ] La URL pública de Netlify carga la página y se puede abrir desde un dispositivo sin sesión.
- [ ] Un push a la rama de producción dispara un nuevo deploy en Netlify.

---

## Decisiones

- **Sí:** una sola página con anclas. Un único enlace que compartir y menos superficie que mantener.
- **No:** multipágina ni `/proyectos/[slug]`. Se añadirá cuando haya proyectos que merezcan texto largo.
- **Sí:** content collection para proyectos. Schema validado en build y alta de proyectos creando un archivo, sin tocar código.
- **No:** array hardcodeado en componentes. Cada cambio exigiría editar HTML.
- **Sí:** datos de perfil y CV en `src/data/*.ts`. Son un único objeto, no una lista creciente, y no justifican una collection.
- **Sí:** CV en la web y PDF descargable. La web es legible y enlazable; el PDF es lo que suelen pedir reclutadores.
- **Sí:** solo español en este spec. Reduce el alcance y permite publicar antes; el inglés va en un spec propio.
- **Sí:** texto separado de los componentes (`src/data/`, `.md`). Prepara la futura i18n sin implementarla ahora.
- **No:** rutas `/es` y `/en` ahora. Se evaluarán en el spec de i18n y el cambio de URL queda diferido hasta entonces.
- **Sí:** Netlify. Gratis, despliegue automático desde Git y URL pública inmediata.
- **No:** Vercel, Cloudflare Pages ni GitHub Pages. Equivalentes válidos, pero Netlify no necesita configuración de `base` ni workflow propio.
- **Sí:** CSS scoped de Astro con variables CSS. Sin dependencias nuevas.
- **No:** Tailwind. Añade una dependencia que este tamaño de sitio no necesita.
- **Sí:** contacto solo con enlaces. Sin backend que mantener ni spam que filtrar.
- **No:** formulario de contacto. Requeriría servicio externo o función serverless.

---

## Riesgos

| Riesgo                                                | Mitigación                                                                                                      |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Datos personales reales no disponibles al implementar | Usar valores de ejemplo marcados y sustituirlos antes del paso 12; el criterio de URL pública los exige reales. |
| Publicar el email en texto plano atrae spam           | Aceptado para este spec; si molesta, ofuscar el email en un spec posterior.                                     |
| El PDF queda desactualizado respecto al CV de la web  | El PDF se regenera manualmente al cambiar `src/data/cv.ts`; se anota en `README.md`.                            |
| `pnpm` o la versión de Node no coinciden en Netlify   | Fijar Node en `netlify.toml` (≥ 22.23.4) y usar `pnpm-lock.yaml` del repo.                                      |
| Imágenes de portada pesadas dañan el rendimiento      | Usar `image()` en el schema para que Astro las optimice.                                                        |

---

## Lo que **no** entra en este spec

- Versión en inglés, rutas por idioma o selector de idioma.
- Páginas individuales de proyecto.
- Formulario de contacto, backend o CMS.
- Blog, analíticas o dominio propio.
- Tailwind o frameworks de UI.
- Tests automatizados o linter.

Cada uno de estos, si se aborda, va en su propio spec.
