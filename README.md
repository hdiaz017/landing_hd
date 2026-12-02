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

- Perfil y CV: `src/data/profile.ts` y `src/data/cv.ts`.
- Proyectos: un archivo `.md` por proyecto en `src/content/projects/` (validado por schema).
- PDF del CV: `public/cv-es.pdf`. **Se regenera a mano** cada vez que cambie `src/data/cv.ts`.

## Despliegue

Netlify usa `netlify.toml` (`pnpm build`, publica `dist`, Node 22.23.4). Un push a la rama de producción dispara un nuevo deploy.
