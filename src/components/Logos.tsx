import {
  siAngular,
  siBitbucket,
  siBootstrap,
  siCss,
  siExpress,
  siGit,
  siHtml5,
  siJavascript,
  siLaravel,
  siMariadb,
  siMongodb,
  siMysql,
  siNodedotjs,
  siPhp,
  siReact,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";

const BRAND: Record<string, SimpleIcon> = {
  html: siHtml5,
  css: siCss,
  javascript: siJavascript,
  typescript: siTypescript,
  react: siReact,
  vue: siVuedotjs,
  angular: siAngular,
  bootstrap: siBootstrap,
  tailwind: siTailwindcss,
  node: siNodedotjs,
  express: siExpress,
  php: siPhp,
  laravel: siLaravel,
  mongodb: siMongodb,
  mysql: siMysql,
  mariadb: siMariadb,
  git: siGit,
  bitbucket: siBitbucket,
};

/** Algunos logos oficiales son casi negros y se pierden sobre el fondo. */
const FILL_OVERRIDE: Record<string, string> = {
  express: "#F4F0E8",
  angular: "#DD0031",
};

const CHIP: Record<string, string> = {
  HTML5: "#E34F26",
  CSS3: "#663399",
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  React: "#61DAFB",
  "Vue.js": "#4FC08D",
  Angular: "#DD0031",
  Bootstrap: "#7952B3",
  "Tailwind CSS": "#06B6D4",
  Vite: "#BD34FE",
  "TanStack Query": "#FF4154",
  Zod: "#3E67B1",
  "Node.js": "#5FA04E",
  Express: "#F4F0E8",
  PHP: "#777BB4",
  Laravel: "#FF2D20",
  MongoDB: "#47A248",
  MySQL: "#4479A1",
  MariaDB: "#C0765A",
  "SQL Server": "#CC2927",
  JWT: "#D63AFF",
  Vitest: "#6E9F18",
  Vercel: "#F4F0E8",
  RxJS: "#E30B5C",
  REST: "#E4C7A2",
  Render: "#46E3B7",
  "Cloudflare R2": "#F38020",
  Telegram: "#26A5E4",
  SaaS: "#E4C7A2",
  Inventario: "#B7C9BC",
  WhatsApp: "#25D366",
};

export function chipColor(name: string): string | undefined {
  return CHIP[name];
}

export function BrandIcon({ id }: { id: string }) {
  const icon = BRAND[id];
  if (!icon) return <FallbackIcon id={id} />;
  const fill = FILL_OVERRIDE[id] ?? `#${icon.hex}`;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="brand-icon">
      <path d={icon.path} fill={fill} />
    </svg>
  );
}

function FallbackIcon({ id }: { id: string }) {
  if (id === "sqlserver") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="brand-icon">
        <ellipse cx="12" cy="6" rx="7" ry="3" fill="none" stroke="#CC2927" strokeWidth="1.6" />
        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" fill="none" stroke="#CC2927" strokeWidth="1.6" />
        <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" fill="none" stroke="#CC2927" strokeWidth="1.6" />
      </svg>
    );
  }
  if (id === "cicd") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="brand-icon">
        <path
          d="M7 7h7a4 4 0 1 1 0 8H8"
          fill="none"
          stroke="#46E3B7"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path d="M10 4L7 7l3 3M14 20l3-3-3-3" fill="none" stroke="#46E3B7" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === "api") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="brand-icon">
        <circle cx="6" cy="12" r="2.2" fill="#E4C7A2" />
        <circle cx="18" cy="7" r="2.2" fill="#7C6CFF" />
        <circle cx="18" cy="17" r="2.2" fill="#46E3B7" />
        <path d="M8 12h6M14 12l3.2-4M14 12l3.2 4" stroke="#E4C7A2" strokeWidth="1.4" fill="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="brand-icon">
      <circle cx="12" cy="12" r="8" fill="none" stroke="#6E9F18" strokeWidth="1.7" />
      <path d="M8 12.2l2.4 2.4L16.2 9" fill="none" stroke="#6E9F18" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
