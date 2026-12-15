/**
 * Datos de contacto y enlaces fijos del portafolio.
 * El teléfono no se publica en ningún sitio.
 */
export const SITE = {
  name: "Andrés Escobar",
  email: "afescobar2001@gmail.com",
  github: "https://github.com/andru16",
  githubHandle: "andru16",
  url: "https://andru16.github.io/",
  location: "Colombia",
  /**
   * TODO: El CV solo incluye el enlace truncado "linkedin.com/in/andres-".
   * Pega aquí la URL completa, por ejemplo:
   * "https://www.linkedin.com/in/andres-escobar"
   * Mientras esta cadena esté vacía, el botón de LinkedIn no se muestra.
   */
  linkedin: "",
  /**
   * Retrato opcional. Vacío: no se pinta ninguna foto ni un hueco de foto.
   * Para activarlo, guarda la imagen en public/ y pon aquí la ruta,
   * por ejemplo "photo.webp".
   */
  photo: "",
} as const;

export const hasLinkedIn = SITE.linkedin.trim().length > 0;

export const hasPhoto = SITE.photo.trim().length > 0;

/** Octubre de 2021, primer empleo del currículum. */
export function yearsSinceOctober2021(now = new Date()): number {
  let years = now.getFullYear() - 2021;
  if (now.getMonth() < 9) years -= 1;
  return Math.max(0, years);
}

export function asset(path: string): string {
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\//, "")}`;
}

export const CV_HREF = asset("cv/andres-escobar-cv.pdf");
