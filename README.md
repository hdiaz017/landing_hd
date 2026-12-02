# Sitio personal (portafolio y CV)

Sitio estático en español hecho con [Astro](https://astro.build), desplegado en Netlify.

**URL pública:** _pendiente: se anota aquí tras el primer deploy en Netlify_

## Comandos

| Comando        | Acción                          |
| :------------- | :------------------------------ |
| `pnpm install` | Instala dependencias            |
| `pnpm dev`     | Servidor de desarrollo          |
| `pnpm build`   | Compila el sitio en `./dist/`   |
| `pnpm preview` | Sirve el build localmente       |

## Contenido

- Perfil (nombre, enlaces de contacto y ruta del PDF): `src/data/profile.ts`. Los enlaces de contacto y el botón de CV se muestran junto al nombre (`src/components/ProfileHeader.astro`). `src/data/cv.ts` se conserva pero ya no se usa en la web.
- Proyectos: un archivo `.md` por proyecto en `src/content/projects/` (validado por schema).
- PDF del CV: `public/Hiram_Diaz_resume.pdf`. Es la fuente vigente del CV; se reemplaza a mano cuando cambie.

## Despliegue

Netlify usa `netlify.toml` (`pnpm build`, publica `dist`, Node 22.23.4). Un push a la rama de producción dispara un nuevo deploy.
