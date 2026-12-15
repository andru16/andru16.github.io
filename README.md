# Andrés Escobar — portafolio

Sitio estático del portafolio de Andrés Escobar, desarrollador full stack. Español por defecto, con cambio a inglés que se recuerda en el navegador.

Se publica en [andru16.github.io](https://andru16.github.io) con GitHub Pages. El mismo build sirve si el repositorio se importa en Vercel (framework Vite, salida `dist`).

## Desarrollo

```bash
npm install
npm run dev
npm run build
npm run preview
```

Hace falta Node 20 o superior.

## LinkedIn

La URL completa no venía en el CV (solo `linkedin.com/in/andres-`). Está en `src/config.ts`, constante `SITE.linkedin`, marcada con un TODO. Mientras quede vacía, el botón no se muestra.

## Contacto en el sitio

El correo público es `afescobar2001@gmail.com`. El teléfono no aparece en la página ni en el PDF de descarga: se tapó en la copia que vive en `public/cv/andres-escobar-cv.pdf`.

## Despliegue

El workflow `.github/workflows/pages.yml` construye el sitio y lo publica con `actions/deploy-pages` en cada push a `main`. En el repositorio, la fuente de GitHub Pages debe ser **GitHub Actions**.
