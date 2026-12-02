# SPEC 02 — Enlaces de contacto y botón de CV junto al nombre

> **Status:** approved
> **Depends on:** SPEC 01
> **Date:** 2026-12-02
> **Objective:** Eliminar las secciones CV y Contacto y mostrar los enlaces de contacto (como iconos) y el botón de descarga del CV a un lado del nombre, al inicio de la página.

---

## Por qué existe este spec

El SPEC 01 definió cuatro secciones (Sobre mí, Proyectos, CV y Contacto). El CV ya se entrega como PDF y el contacto son solo tres enlaces; ambos no justifican una sección propia. Moverlos junto al nombre los deja visibles desde el primer pantallazo y acorta la página. Este spec modifica el alcance del SPEC 01 y lo reemplaza en lo que respecta a las secciones `#cv` y `#contacto`.

---

## Alcance

**Dentro:**

- Eliminar las secciones `#cv` y `#contacto` de `src/pages/index.astro` y sus entradas en la navegación del header.
- Eliminar los componentes `src/components/CV.astro` y `src/components/Contact.astro`.
- Nuevo componente `src/components/ProfileHeader.astro` al inicio de la página: el `<h1>` con el nombre a un lado, y al otro lado los tres enlaces de contacto (Email, GitHub, LinkedIn) como iconos más el botón «Descargar CV (PDF)».
- Iconos SVG inline (sin librería de iconos), decorativos (`aria-hidden="true"`), con el nombre accesible en `aria-label` de cada enlace.
- Layout responsive: en escritorio el bloque de acciones queda al lado del nombre; a 375 px se apila debajo del nombre.
- Conservar `src/data/cv.ts` sin usar y sin modificar.
- Conservar el PDF en `public/Hiram_Diaz_resume.pdf`.

**Fuera de alcance (para specs futuros):**

- Cambios en el header fijo (marca y navegación), salvo quitar los enlaces a `#cv` y `#contacto`.
- Mostrar de nuevo el contenido del CV (experiencia, habilidades) en la web.
- Borrar `src/data/cv.ts`.
- Librería de iconos o dependencias nuevas.
- Versión en inglés e i18n.
- Formulario de contacto u ofuscación del email.
- Cambios en las secciones Sobre mí y Proyectos.

---

## Modelo de datos

Este spec no introduce estructuras nuevas. Cambios sobre las existentes:

```ts
// src/data/nav.ts
export const sections = [
   { id: 'sobre-mi', label: 'Sobre mí' },
   { id: 'proyectos', label: 'Proyectos' },
   // se eliminan { id: 'cv' } y { id: 'contacto' }
] as const;

// Se conservan sin cambios: cvLabels.download y contactLabels
// (se reutilizan como texto del botón y como aria-label de los iconos).
// Se pueden eliminar de cvLabels las claves experience, education y skills si quedan sin uso.
```

Convenciones:

- Los datos siguen saliendo de `profile` (`email`, `githubUrl`, `linkedinUrl`, `cvPdfPath`). No se incrusta texto visible en el componente.
- Los enlaces externos (GitHub, LinkedIn) llevan `target="_blank"` y `rel="noopener noreferrer"`; el email usa `mailto:`.

---

## Plan de implementación

Cada paso deja el sitio ejecutable con `pnpm dev` y compilable con `pnpm build`.

1. **Crear `ProfileHeader.astro`.** Componente con el `<h1>{profile.name}</h1>` y, al lado, los tres enlaces con iconos SVG inline y el botón de descarga (`download`, `href={profile.cvPdfPath}`). Estilos scoped con flex: fila en escritorio, columna a 375 px. Verificación: el componente compila al importarlo.
2. **Usar el componente en `index.astro`.** Sustituir el `<h1>` suelto por `<ProfileHeader />`. Las secciones CV y Contacto siguen presentes por ahora. Verificación: `pnpm dev` muestra nombre, iconos y botón al inicio; sigue habiendo un único `<h1>`.
3. **Quitar las secciones CV y Contacto.** Eliminar sus `<section>` e imports en `index.astro`, y borrar `src/components/CV.astro` y `src/components/Contact.astro`.
4. **Actualizar la navegación.** Quitar `cv` y `contacto` de `sections` en `src/data/nav.ts`; limpiar las claves de `cvLabels` que queden sin uso. Verificación: el header solo muestra Sobre mí y Proyectos.
5. **Ajustar estilos y accesibilidad.** Revisar `src/styles/global.css` (sin reglas huérfanas de las secciones eliminadas), foco visible en iconos y botón, objetivos táctiles de al menos 44×44 px, y que no haya scroll horizontal a 375 px.
6. **Actualizar documentación.** Ajustar `README.md` y el texto del SPEC 01 si mencionan las secciones CV/Contacto, anotando que las reemplaza este spec.

---

## Criterios de aceptación

- [ ] `pnpm build` termina sin errores.
- [ ] `pnpm astro check` termina sin errores.
- [ ] El HTML generado no contiene `id="cv"` ni `id="contacto"`.
- [ ] No existen `src/components/CV.astro` ni `src/components/Contact.astro`, y ningún archivo los importa.
- [ ] El header fijo solo tiene enlaces a `#sobre-mi` y `#proyectos`.
- [ ] Al inicio de la página, el nombre y el bloque de acciones aparecen en la misma fila a 1280 px de ancho.
- [ ] A 375 px el bloque de acciones queda debajo del nombre y no hay scroll horizontal.
- [ ] Hay tres iconos de contacto con `aria-label` «Email», «GitHub» y «LinkedIn» y sus SVG tienen `aria-hidden="true"`.
- [ ] El enlace de email apunta a `mailto:` + `profile.email`; GitHub y LinkedIn apuntan a los valores de `profile.ts` y abren con `rel="noopener noreferrer"`.
- [ ] El botón «Descargar CV (PDF)» descarga `/Hiram_Diaz_resume.pdf` y el archivo existe en `dist/`.
- [ ] La página tiene un único `<h1>` con el nombre.
- [ ] Los iconos y el botón son alcanzables con Tab y muestran foco visible.
- [ ] Cada icono tiene un área clicable de al menos 44×44 px.
- [ ] En modo oscuro los iconos y el botón mantienen contraste legible.
- [ ] `src/data/cv.ts` sigue existiendo sin cambios.

---

## Decisiones

- **Sí:** bloque junto al `<h1>`, no en el header fijo. Es lo pedido, mantiene el header limpio y evita duplicar el nombre con acciones.
- **No:** acciones en el header fijo o en ambos sitios. Llenaría la barra en móvil y duplicaría enlaces.
- **Sí:** iconos SVG inline con `aria-label`. Es compacto y no añade dependencias; la accesibilidad se resuelve con el nombre accesible del enlace.
- **No:** librería de iconos. Tres iconos no justifican una dependencia.
- **No:** enlaces solo texto. Se descartó a favor de los iconos por compacidad, a cambio de cuidar `aria-label`, foco y tamaño táctil.
- **Sí:** conservar `src/data/cv.ts` sin usar. Permite reutilizar el contenido más adelante; borrarlo sería irreversible sin necesidad.
- **No:** borrar `cv.ts` ahora. Si pasa a ser deuda, se retira en un spec posterior.
- **Sí:** apilar el bloque bajo el nombre en móvil. Nombre, tres iconos y botón no caben en una línea a 375 px.
- **Sí:** mantener el texto «Descargar CV (PDF)» visible en el botón. Es la acción principal y no debe depender solo de un icono.

---

## Riesgos

| Riesgo                                                        | Mitigación                                                                                    |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Iconos sin texto no se entienden o son inaccesibles           | `aria-label` en cada enlace, foco visible y área mínima de 44×44 px (criterios verificables). |
| Quedan enlaces rotos a `#cv` o `#contacto` (README, OG, etc.) | Paso 6 y criterio de que el HTML no contiene esos `id`; buscar las referencias con `grep`.    |
| `cv.ts` sin usar queda desactualizado respecto al PDF         | Aceptado; el PDF es la fuente vigente y `cv.ts` no se muestra en la web.                      |
| El `<h1>` junto a otros elementos rompe la jerarquía          | El `<h1>` se mantiene único y las acciones no son encabezados.                                |

---

## Lo que **no** entra en este spec

- Cambios en el header fijo más allá de quitar dos enlaces.
- Renderizar de nuevo el CV en la web.
- Borrar `src/data/cv.ts`.
- Librería de iconos.
- Versión en inglés, formulario de contacto u ofuscación del email.

Cada uno de estos, si se aborda, va en su propio spec.
