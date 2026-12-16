import { asset } from "./config";

export type Lang = "es" | "en";
export type Copy = { es: string; en: string };

export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: Copy;
};

export type ProjectLink = { href: string; label: Copy };

export type Project = {
  id: string;
  index: string;
  title: string;
  status: Copy;
  summary: Copy;
  role: Copy;
  problem: Copy;
  solution: Copy;
  highlights: { es: string[]; en: string[] };
  stack: string[];
  links: ProjectLink[];
  visual: "parking" | "viaje" | "heatmap" | "signals" | "store";
  caption: Copy;
  shots?: Shot[];
};

export type SideProject = {
  title: string;
  summary: Copy;
  stack: string;
  links: ProjectLink[];
};

export type Job = {
  when: Copy;
  role: Copy;
  place: string;
  points: { es: string[]; en: string[] };
};

export type Study = { when: string; title: Copy; place: string };
export type Course = { when: string; title: Copy; place: string };

export const ui = {
  es: {
    metaTitle: "Andrés Escobar — Desarrollador Full Stack Senior",
    metaDescription:
      "Andrés Escobar, desarrollador full stack senior. PHP/Laravel, Vue y MERN. Productos completos, de la arquitectura a producción.",
    skip: "Saltar al contenido",
    sectionsLabel: "Secciones",
    nav: {
      about: "Sobre mí",
      services: "Especialidades",
      stack: "Stack",
      projects: "Proyectos",
      experience: "Experiencia",
      education: "Formación",
      contact: "Contacto",
    },
    langLabel: "Idioma",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    hero: {
      kicker: "Andrés Escobar",
      title: "Desarrollador Full Stack Senior",
      stackLine: "PHP/Laravel · Vue · MERN",
      lead: "Productos completos, de la arquitectura a producción.",
      availability: "Disponible para trabajo remoto y para equipos en España.",
      projects: "Ver proyectos",
      contact: "Contacto",
      cv: "Descargar CV",
      statYears: "años de experiencia",
      statRoles: "etapas profesionales",
      statProjects: "proyectos destacados",
      specLabel: "Enfoque",
      spec: [
        { k: "Backend", v: "PHP · Laravel" },
        { k: "Frontend", v: "Vue · React" },
        { k: "Producto", v: "MERN · Node" },
      ],
    },
    services: {
      kicker: "01 — Especialidades",
      title: "Donde está el oficio.",
      lead: "Tres frentes. Cada uno con trabajo ya entregado.",
      items: [
        {
          title: "Backend PHP / Laravel",
          text: "APIs, arquitectura y el acceso al sistema.",
          points: [
            "APIs REST con Laravel y PHP",
            "Diseño de arquitectura e implementación",
            "Autenticación, roles y control de acceso",
            "Eloquent, SQL Server y modelos relacionales",
            "Colas y procesos en segundo plano",
          ],
        },
        {
          title: "Frontend Vue / React",
          text: "SPAs, componentes y estado de la interfaz.",
          points: [
            "Aplicaciones de una sola página en Vue.js y en React",
            "Componentes, estado y formularios de operación",
            "Paneles de administración y flujos de mostrador",
            "TypeScript en el cliente",
          ],
        },
        {
          title: "MERN / Node",
          text: "Producto en tiempo real, integraciones y MongoDB.",
          points: [
            "Aplicaciones con MongoDB, Express, React y Node.js",
            "Tiempo real: mapas de liquidez, alertas y posiciones",
            "Websockets e integraciones (Telegram, WhatsApp)",
            "Despliegue en Vercel y Render",
          ],
        },
      ],
    },
    about: {
      kicker: "05 — Sobre mí",
      title: "Oficio claro, de la base de datos a la pantalla.",
      p1: "Soy un desarrollador de software con experiencia en la creación y el mantenimiento de aplicaciones y sitios web, en la gestión de bases de datos y en la implementación de APIs. Busco soluciones eficientes y escalables, con buenas prácticas y tecnologías actuales.",
      p2: "Trabajo en equipo, con orden y con ganas de seguir aprendiendo. Entrego la funcionalidad y también dejo el sistema claro: pruebas, documentación y el arreglo de lo que falla en producción.",
      p3: "Colombia es mi base. La arquitectura, la interfaz y los datos sirven igual a cualquier equipo que construya producto en serio.",
      factsTitle: "En breve",
      facts: [
        ["Base", "Colombia"],
        ["Oficio", "Full stack"],
        ["Desde", "2021"],
        ["Código", "github.com/andru16"],
      ] as const,
    },
    stack: {
      kicker: "04 — Stack",
      title: "Herramientas con las que ya entrego.",
      lead: "Interfaz, servidor, datos y el hábito de dejarlo en producción.",
      groups: {
        interface: "Interfaz",
        server: "Servidor",
        data: "Datos",
        practice: "Práctica",
      },
    },
    projects: {
      kicker: "03 — Proyectos",
      title: "Trabajo seleccionado",
      lead: "Dos productos en vivo y tres casos privados desarrollados de principio a fin.",
      case: "Caso de estudio",
      close: "Cerrar",
      problem: "Problema",
      solution: "Solución",
      stack: "Stack",
      highlights: "Qué destaca",
      links: "Enlaces",
      others: "Otros proyectos",
      othersLead:
        "Más trabajo público, con el código a la vista.",
    },
    experience: {
      kicker: "02 — Experiencia",
      title: "Trayectoria.",
      lead: "Cuatro etapas. Del puesto de programación al producto en MERN.",
    },
    education: {
      kicker: "06 — Formación",
      title: "Estudios y cursos.",
      studies: "Historial académico",
      courses: "Cursos",
      graduated: "Graduación",
    },
    contact: {
      kicker: "07 — Contacto",
      title: "Contáctame.",
      lead: "Cuénteme sobre su proyecto o su vacante y le respondo pronto.",
      name: "Nombre",
      email: "Correo",
      message: "Mensaje",
      send: "Enviar mensaje",
      github: "GitHub",
      linkedin: "LinkedIn",
      cv: "Descargar CV",
      errName: "Escriba su nombre.",
      errEmail: "Escriba un correo válido.",
      errMessage: "Escriba un mensaje.",
      sending: "Enviando…",
      sent: "Mensaje enviado. Gracias por escribirme, le respondo pronto.",
      sendError: "No se pudo enviar el mensaje. Intente de nuevo o escríbame directamente a",
      subject: "Portafolio",
    },
    footer: "Portafolio",
    illustration: "Ilustración",
  },
  en: {
    metaTitle: "Andrés Escobar — Senior Full Stack Developer",
    metaDescription:
      "Andrés Escobar, senior full-stack developer. PHP/Laravel, Vue, and MERN. Complete products, from architecture to production.",
    skip: "Skip to content",
    sectionsLabel: "Sections",
    nav: {
      about: "About",
      services: "Expertise",
      stack: "Stack",
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      contact: "Contact",
    },
    langLabel: "Language",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    hero: {
      kicker: "Andrés Escobar",
      title: "Senior Full Stack Developer",
      stackLine: "PHP/Laravel · Vue · MERN",
      lead: "Complete products, from architecture to production.",
      availability: "Available for remote work and for teams in Spain.",
      projects: "View projects",
      contact: "Contact",
      cv: "Download CV",
      statYears: "years of experience",
      statRoles: "professional chapters",
      statProjects: "featured projects",
      specLabel: "Focus",
      spec: [
        { k: "Backend", v: "PHP · Laravel" },
        { k: "Frontend", v: "Vue · React" },
        { k: "Product", v: "MERN · Node" },
      ],
    },
    services: {
      kicker: "01 — Expertise",
      title: "Where the craft sits.",
      lead: "Three fronts. Each one already shipped.",
      items: [
        {
          title: "PHP / Laravel backend",
          text: "APIs, architecture, and access to the system.",
          points: [
            "REST APIs with Laravel and PHP",
            "Architecture design and implementation",
            "Authentication, roles, and access control",
            "Eloquent, SQL Server, and relational models",
            "Queues and background work",
          ],
        },
        {
          title: "Vue / React frontend",
          text: "SPAs, components, and interface state.",
          points: [
            "Single-page applications in Vue.js and React",
            "Components, state, and operational forms",
            "Admin panels and counter flows",
            "TypeScript on the client",
          ],
        },
        {
          title: "MERN / Node",
          text: "Real-time product, integrations, and MongoDB.",
          points: [
            "Applications on MongoDB, Express, React, and Node.js",
            "Real time: liquidity maps, alerts, and positions",
            "Websockets and integrations (Telegram, WhatsApp)",
            "Deploys on Vercel and Render",
          ],
        },
      ],
    },
    about: {
      kicker: "05 — About",
      title: "A clear craft, from the database to the screen.",
      p1: "I am a software developer with experience building and maintaining applications and websites, managing databases, and implementing APIs. I aim for efficient, scalable solutions, with sound practice and current tools.",
      p2: "I work with a team, with order, and with a wish to keep learning. I ship the feature and I also leave the system clear: tests, documentation, and a fix for what breaks in production.",
      p3: "Colombia is home. Architecture, interface, and data travel the same way to any team that builds a real product.",
      factsTitle: "In short",
      facts: [
        ["Base", "Colombia"],
        ["Craft", "Full stack"],
        ["Since", "2021"],
        ["Code", "github.com/andru16"],
      ] as const,
    },
    stack: {
      kicker: "04 — Stack",
      title: "Tools I already ship with.",
      lead: "Interface, server, data, and the habit of shipping it.",
      groups: {
        interface: "Interface",
        server: "Server",
        data: "Data",
        practice: "Practice",
      },
    },
    projects: {
      kicker: "03 — Projects",
      title: "Selected work",
      lead: "Two live products and three private cases, built end to end.",
      case: "Case study",
      close: "Close",
      problem: "Problem",
      solution: "Solution",
      stack: "Stack",
      highlights: "Highlights",
      links: "Links",
      others: "Other projects",
      othersLead: "More public work, with the code in view.",
    },
    experience: {
      kicker: "02 — Experience",
      title: "Track record.",
      lead: "Four chapters. From the programming desk to a MERN product.",
    },
    education: {
      kicker: "06 — Education",
      title: "Studies and courses.",
      studies: "Academic record",
      courses: "Courses",
      graduated: "Graduation",
    },
    contact: {
      kicker: "07 — Contact",
      title: "Contact me.",
      lead: "Tell me about your project or your role, and I will get back to you soon.",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send message",
      github: "GitHub",
      linkedin: "LinkedIn",
      cv: "Download CV",
      errName: "Please enter your name.",
      errEmail: "Please enter a valid email.",
      errMessage: "Please enter a message.",
      sending: "Sending…",
      sent: "Message sent. Thank you for reaching out, I will get back to you soon.",
      sendError: "The message could not be sent. Please try again or email me directly at",
      subject: "Portfolio",
    },
    footer: "Portfolio",
    illustration: "Illustration",
  },
} as const;

export const stackGroups: {
  id: keyof (typeof ui)["es"]["stack"]["groups"];
  items: { name: string; mark: string; icon: string }[];
}[] = [
  {
    id: "interface",
    items: [
      { name: "HTML5", mark: "H5", icon: "html" },
      { name: "CSS3", mark: "C3", icon: "css" },
      { name: "JavaScript", mark: "JS", icon: "javascript" },
      { name: "TypeScript", mark: "TS", icon: "typescript" },
      { name: "React", mark: "Re", icon: "react" },
      { name: "Vue.js", mark: "Vu", icon: "vue" },
      { name: "Angular", mark: "Ng", icon: "angular" },
      { name: "Bootstrap", mark: "Bs", icon: "bootstrap" },
      { name: "Tailwind CSS", mark: "Tw", icon: "tailwind" },
    ],
  },
  {
    id: "server",
    items: [
      { name: "Node.js", mark: "No", icon: "node" },
      { name: "Express", mark: "Ex", icon: "express" },
      { name: "PHP", mark: "Ph", icon: "php" },
      { name: "Laravel", mark: "Lv", icon: "laravel" },
    ],
  },
  {
    id: "data",
    items: [
      { name: "MongoDB", mark: "Mg", icon: "mongodb" },
      { name: "MySQL", mark: "My", icon: "mysql" },
      { name: "MariaDB", mark: "Ma", icon: "mariadb" },
      { name: "SQL Server", mark: "Ss", icon: "sqlserver" },
    ],
  },
  {
    id: "practice",
    items: [
      { name: "Git", mark: "Git", icon: "git" },
      { name: "Bitbucket", mark: "Bb", icon: "bitbucket" },
      { name: "CI/CD", mark: "Ci", icon: "cicd" },
      { name: "APIs REST", mark: "API", icon: "api" },
      { name: "Testing", mark: "Ok", icon: "testing" },
    ],
  },
];

const shot = (
  file: string,
  alt: Copy,
): Shot => ({
  src: asset(file),
  width: 1440,
  height: 900,
  alt,
});

export const projects: Project[] = [
  {
    id: "parking",
    index: "01",
    title: "Parking SaaS",
    status: { es: "En producción", en: "In production" },
    summary: {
      es: "SaaS para operar aparcamientos: coches y motos, tickets, caja, membresías y varias sedes. El cliente y la API están publicados.",
      en: "A SaaS for running a car park: cars and motorcycles, tickets, the till, memberships, and multiple sites. The client and the API are both live.",
    },
    role: {
      es: "Diseño y desarrollo del cliente y de la API.",
      en: "Design and development of the client and the API.",
    },
    problem: {
      es: "Un aparcamiento vive de la entrada, la salida y el cierre de caja. Con coches y motos, varios cajeros y más de una sede, las hojas de cálculo se rompen: no queda claro quién cobró, qué tarifa aplicó ni cómo se respalda el día.",
      en: "A car park lives on entries, exits, and closing the till. With cars and motorcycles, several cashiers, and more than one site, spreadsheets break: it is no longer clear who charged, which rate applied, or how the day is backed up.",
    },
    solution: {
      es: "Una plataforma multiempresa. Cada organización define categorías de vehículo, tarifas, cajas e impresión. La operación —tickets, pagos, caja, membresías y convenios— vive en un panel con roles de cajero, supervisor y administrador. Por encima, planes de suscripción, auditoría, notificaciones, reportes y respaldos. El cliente es React 19 con TypeScript, Vite, Tailwind CSS, TanStack Query, React Hook Form y Zod. La API es Express 5 con MongoDB, JWT, Helmet y límite de tasa, en módulos (auth, tickets, vehículos, caja, pagos, membresías, sedes, suscripciones, impresión, reportes, auditoría y respaldos hacia disco, S3, Google Cloud Storage o Azure). Hay pruebas con Vitest. Cliente y API están en Vercel.",
      en: "A multi-company platform. Each organization defines vehicle categories, rates, tills, and printing. Day-to-day work — tickets, payments, the till, memberships, and agreements — lives in a panel with cashier, supervisor, and administrator roles. Above that: subscription plans, audit, notifications, reports, and backups. The client is React 19 with TypeScript, Vite, Tailwind CSS, TanStack Query, React Hook Form, and Zod. The API is Express 5 with MongoDB, JWT, Helmet, and rate limiting, split into modules (auth, tickets, vehicles, till, payments, memberships, sites, subscriptions, printing, reports, audit, and backups to disk, S3, Google Cloud Storage, or Azure). Tests run on Vitest. Client and API are on Vercel.",
    },
    highlights: {
      es: [
        "Coches y motos, con categorías y tarifas que define cada sede",
        "Tickets de entrada y salida, pagos y cierre de caja",
        "Roles de cajero, supervisor, administrador y superadministrador",
        "Membresías, convenios y varias sedes en la misma cuenta",
        "Reportes con exportación a Excel y PDF, e impresión de tickets",
        "Respaldos programados, auditoría, notificaciones y planes",
        "Cliente y API en repositorios distintos, con pruebas en Vitest",
      ],
      en: [
        "Cars and motorcycles, with categories and rates set per site",
        "Entry and exit tickets, payments, and till close",
        "Cashier, supervisor, administrator, and super-administrator roles",
        "Memberships, agreements, and multiple sites on one account",
        "Reports exported to Excel and PDF, plus ticket printing",
        "Scheduled backups, audit, notifications, and plans",
        "Client and API in separate repositories, tested with Vitest",
      ],
    },
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "TanStack Query",
      "Zod",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Vitest",
      "Vercel",
    ],
    links: [
      {
        href: "https://parking-saas-client.vercel.app",
        label: { es: "Demo", en: "Live" },
      },
      {
        href: "https://parking-saas-core.vercel.app/api/health",
        label: { es: "API", en: "API" },
      },
      {
        href: "https://github.com/andru16/parking-saas-client",
        label: { es: "Repo cliente", en: "Client repo" },
      },
      {
        href: "https://github.com/andru16/parking-saas-core",
        label: { es: "Repo API", en: "API repo" },
      },
    ],
    visual: "parking",
    caption: {
      es: "Sitio en producción.",
      en: "Live site.",
    },
    shots: [
      shot("media/parking-hero.webp", {
        es: "Portada de Parking SaaS en producción.",
        en: "Parking SaaS landing page, live in production.",
      }),
      shot("media/parking-features.webp", {
        es: "Características de Parking SaaS.",
        en: "Parking SaaS features.",
      }),
    ],
  },
  {
    id: "viaje",
    index: "02",
    title: "Experiencia Viaje",
    status: { es: "En vivo", en: "Live" },
    summary: {
      es: "Asistente para preparar un viaje: destino, presupuesto, clima, moneda e historial. Angular en el cliente y Laravel en la API.",
      en: "An assistant for preparing a trip: destination, budget, weather, currency, and history. Angular on the client and Laravel on the API.",
    },
    role: {
      es: "Frontend en TypeScript y API en PHP.",
      en: "TypeScript frontend and PHP API.",
    },
    problem: {
      es: "Armar un viaje obliga a cruzar país, ciudad, clima, moneda y un presupuesto, y a poder volver a una búsqueda que ya se hizo. Repartirlo en pestañas sueltas se pierde.",
      en: "Planning a trip means crossing country, city, weather, currency, and a budget, and being able to return to a search already made. Scattered across tabs, it gets lost.",
    },
    solution: {
      es: "Un flujo por pasos, con la demo del frontend en línea. Angular 18 y TypeScript guían país y ciudad, presupuesto, resumen del viaje e historial de búsquedas, y consultan el clima del destino. La API, en Laravel 10 y PHP 8.1, expone países, ciudades, tasas de cambio, información de moneda y el registro del historial. La interfaz usa Bootstrap 5, RxJS y ng-select.",
      en: "A step-by-step flow, with the frontend demo live. Angular 18 and TypeScript walk through country and city, budget, trip summary, and search history, and look up the weather at the destination. The API, in Laravel 10 and PHP 8.1, exposes countries, cities, exchange rates, currency details, and the stored history. The interface uses Bootstrap 5, RxJS, and ng-select.",
    },
    highlights: {
      es: [
        "Pasos: país y ciudad, presupuesto, resumen e historial",
        "Consulta del clima del destino desde el frontend",
        "Tasas de cambio e información de moneda en la API",
        "Historial de búsquedas que se puede registrar y listar",
        "Angular 18, TypeScript y Bootstrap en el cliente",
        "Laravel 10 y PHP 8.1 en el servidor",
      ],
      en: [
        "Steps: country and city, budget, summary, and history",
        "Destination weather looked up from the frontend",
        "Exchange rates and currency details on the API",
        "Search history that can be stored and listed",
        "Angular 18, TypeScript, and Bootstrap on the client",
        "Laravel 10 and PHP 8.1 on the server",
      ],
    },
    stack: [
      "Angular",
      "TypeScript",
      "RxJS",
      "Bootstrap",
      "Laravel",
      "PHP",
      "REST",
    ],
    links: [
      {
        href: "https://andru16.github.io/experiencia-viaje-frontend/",
        label: { es: "Demo", en: "Demo" },
      },
      {
        href: "https://github.com/andru16/experiencia-viaje-frontend",
        label: { es: "Frontend", en: "Frontend" },
      },
      {
        href: "https://github.com/andru16/experiencia-viaje-backend",
        label: { es: "Backend", en: "Backend" },
      },
    ],
    visual: "viaje",
    caption: {
      es: "Destino, presupuesto, resumen e historial.",
      en: "Destination, budget, summary, and history.",
    },
  },
  {
    id: "montoya",
    index: "03",
    title: "Montoya 360",
    status: { es: "Proyecto privado", en: "Private project" },
    summary: {
      es: "Plataforma de una comunidad de trading, hecha de punta a punta: liquidez, liquidaciones, volumen, sesiones, miembros y administración.",
      en: "A trading-community platform, built end to end: liquidity, liquidations, volume, sessions, members, and administration.",
    },
    role: {
      es: "Desarrollo completo para un cliente.",
      en: "End-to-end build for a client.",
    },
    problem: {
      es: "Una comunidad de trading necesitaba leer el mercado en vivo —liquidez, liquidaciones, volumen y flujo por sesión— y administrar a sus miembros, sin recomponer el análisis a mano cada vez.",
      en: "A trading community needed to read the market live — liquidity, liquidations, volume, and flow by session — and to administer its members, without rebuilding the analysis by hand each time.",
    },
    solution: {
      es: "Una plataforma construida de extremo a extremo. Incluye un mapa de calor de liquidez en tiempo real, pools de apalancamiento y de liquidación, perfil de volumen, CVD por sesión de trading, ranking de miembros, panel de administración y un reproductor de música. El stack es Node.js, React y MongoDB. Está desplegada en Render y los archivos viven en Cloudflare R2.",
      en: "A platform built from end to end. It includes a real-time liquidity heatmap, leverage and liquidation pools, a volume profile, CVD by trading session, a member ranking, an admin panel, and a music player. The stack is Node.js, React, and MongoDB. It is deployed on Render, and files live on Cloudflare R2.",
    },
    highlights: {
      es: [
        "Mapa de calor de liquidez en tiempo real",
        "Pools de apalancamiento y de liquidación",
        "Perfil de volumen",
        "CVD separado por sesión de trading",
        "Ranking de miembros",
        "Panel de administración",
        "Reproductor de música",
        "Node.js, React y MongoDB; Render y Cloudflare R2",
      ],
      en: [
        "Real-time liquidity heatmap",
        "Leverage and liquidation pools",
        "Volume profile",
        "CVD split by trading session",
        "Member ranking",
        "Administration panel",
        "Music player",
        "Node.js, React, and MongoDB; Render and Cloudflare R2",
      ],
    },
    stack: ["Node.js", "React", "MongoDB", "Render", "Cloudflare R2"],
    links: [],
    visual: "heatmap",
    caption: {
      es: "Liquidez, volumen y sesiones de trading.",
      en: "Liquidity, volume, and trading sessions.",
    },
  },
  {
    id: "trading",
    index: "04",
    title: "Trading Assistant",
    status: { es: "Proyecto privado", en: "Private project" },
    summary: {
      es: "Plataforma propia de análisis para BTC, ETH y SOL: señales de scalping, alertas por Telegram, posiciones en vivo y replay.",
      en: "A personal analysis platform for BTC, ETH, and SOL: scalping signals, Telegram alerts, live positions, and replay.",
    },
    role: {
      es: "Diseño y desarrollo de una herramienta propia.",
      en: "Design and development of a personal tool.",
    },
    problem: {
      es: "Hacía falta un sistema propio para escalpear BTC, ETH y SOL: una señal a tiempo, un aviso que llegue al momento y una forma de revisar qué habría pasado.",
      en: "What was missing was a personal system for scalping BTC, ETH, and SOL: a timely signal, an alert that arrives in the moment, and a way to review what would have happened.",
    },
    solution: {
      es: "Un motor de señales de scalping con alertas en tiempo real por Telegram, un seguidor de posiciones en vivo y un motor de backtesting con replay. Los datos viven en MongoDB, el servicio está en Node.js y el despliegue es en Render. La suite pasa de 300 pruebas automatizadas.",
      en: "A scalping signal engine with real-time Telegram alerts, a live position follower, and a backtesting engine with replay. Data lives in MongoDB, the service is Node.js, and the deploy is on Render. The suite has more than 300 automated tests.",
    },
    highlights: {
      es: [
        "Motor de señales de scalping para BTC, ETH y SOL",
        "Alertas en tiempo real por Telegram",
        "Seguimiento de posiciones en vivo",
        "Backtesting con motor de replay",
        "MongoDB y Node.js, desplegado en Render",
        "Más de 300 pruebas automatizadas",
      ],
      en: [
        "Scalping signal engine for BTC, ETH, and SOL",
        "Real-time alerts on Telegram",
        "Live position following",
        "Backtesting with a replay engine",
        "MongoDB and Node.js, deployed on Render",
        "More than 300 automated tests",
      ],
    },
    stack: ["Node.js", "MongoDB", "Telegram", "Render"],
    links: [],
    visual: "signals",
    caption: {
      es: "Señales, alerta y replay.",
      en: "Signals, alert, and replay.",
    },
  },
  {
    id: "tienda",
    index: "05",
    title: "Tienda-Inventario",
    status: { es: "Proyecto privado", en: "Private project" },
    summary: {
      es: "SaaS de tienda e inventario, vendido por suscripción. Productos, stock, ventas, compras y pedidos contra entrega por WhatsApp.",
      en: "A store and inventory SaaS, sold by subscription. Products, stock, sales, purchases, and cash-on-delivery orders over WhatsApp.",
    },
    role: {
      es: "Producto propio, de la operación al panel.",
      en: "A personal product, from the operation to the panel.",
    },
    problem: {
      es: "Un negocio que vende en el mostrador y por WhatsApp necesita el catálogo, el stock, las ventas y las compras en un solo sistema. Si ese software se ofrece a varios comercios, cada uno configura lo suyo sin ver los datos del otro.",
      en: "A business that sells at the counter and over WhatsApp needs the catalog, the stock, the sales, and the purchases in one system. When that software is offered to several shops, each one configures its own operation without seeing the others’ data.",
    },
    solution: {
      es: "Un SaaS multiempresa. Cada negocio configura lo suyo: catálogo de productos y variantes, existencias, ventas, compras y pedidos contra entrega con aviso por WhatsApp. La administración es un panel con barra lateral.",
      en: "A multi-company SaaS. Each business configures its own catalog of products and variants, stock, sales, purchases, and cash-on-delivery orders with a WhatsApp notice. Administration is a panel with a sidebar.",
    },
    highlights: {
      es: [
        "Varios negocios en la misma plataforma, vendido por suscripción",
        "Productos, variantes y control de stock",
        "Ventas y compras",
        "Pedidos contra entrega con WhatsApp",
        "Panel de administración con barra lateral",
        "Configuración distinta para cada negocio",
      ],
      en: [
        "Several businesses on one platform, sold by subscription",
        "Products, variants, and stock control",
        "Sales and purchases",
        "Cash-on-delivery orders with WhatsApp",
        "Admin panel with a sidebar",
        "Configuration that differs per business",
      ],
    },
    stack: ["SaaS", "Inventario", "WhatsApp"],
    links: [],
    visual: "store",
    caption: {
      es: "Catálogo, stock, ventas y pedidos.",
      en: "Catalog, stock, sales, and orders.",
    },
  },
];

export const sideProjects: SideProject[] = [
  {
    title: "Wonderland XV",
    summary: {
      es: "Aplicación para que los invitados de un evento suban y revisen fotos. Panel de administración, cupo de subida y descarga en ZIP. React, Express, MongoDB y Cloudinary, en Vercel.",
      en: "An app for event guests to upload and review photos. An admin panel, an upload quota, and a ZIP download. React, Express, MongoDB, and Cloudinary, on Vercel.",
    },
    stack: "React · Express · MongoDB · Cloudinary · Vercel",
    links: [
      {
        href: "https://client-mu-one-54.vercel.app",
        label: { es: "Demo", en: "Live" },
      },
      {
        href: "https://github.com/andru16/client",
        label: { es: "Cliente", en: "Client" },
      },
      {
        href: "https://github.com/andru16/server",
        label: { es: "Servidor", en: "Server" },
      },
    ],
  },
  {
    title: "Inventario",
    summary: {
      es: "Panel y API para artículos, categorías, proveedores, movimientos de inventario, usuarios y roles. Node.js, Express y MongoDB.",
      en: "A panel and API for articles, categories, suppliers, stock movements, users, and roles. Node.js, Express, and MongoDB.",
    },
    stack: "Node.js · Express · MongoDB",
    links: [
      {
        href: "https://github.com/andru16/inventario",
        label: { es: "Código", en: "Code" },
      },
    ],
  },
  {
    title: "Inventario Almacén",
    summary: {
      es: "Almacén en Laravel: productos, marcas, categorías, compras, ventas, facturación, ingresos y salidas, clientes y proveedores.",
      en: "A Laravel warehouse: products, brands, categories, purchases, sales, invoicing, stock in and out, customers, and suppliers.",
    },
    stack: "Laravel · PHP · SQL",
    links: [
      {
        href: "https://github.com/andru16/inventarioAlmacen",
        label: { es: "Código", en: "Code" },
      },
    ],
  },
  {
    title: "Inventario escolar",
    summary: {
      es: "Aplicación de consola en Python y SQLite para categorías, productos y estadísticas de inventario.",
      en: "A Python and SQLite console app for categories, products, and inventory statistics.",
    },
    stack: "Python · SQLite",
    links: [
      {
        href: "https://github.com/andru16/inventario-escolar",
        label: { es: "Código", en: "Code" },
      },
    ],
  },
];

export const jobs: Job[] = [
  {
    when: { es: "jul. 2025 — actualidad", en: "Jul 2025 — present" },
    role: { es: "Desarrollador full stack · MERN", en: "Full-stack developer · MERN" },
    place: "MozartAI",
    points: {
      es: [
        "Aplicaciones web en el stack MERN: MongoDB, Express, React y Node.js.",
        "APIs REST entre frontend y backend, con consultas en MongoDB.",
        "Funciones nuevas a partir del análisis y el diseño con el equipo.",
        "Pruebas, corrección de errores y mantenimiento en producción, con Git.",
      ],
      en: [
        "Web applications on the MERN stack: MongoDB, Express, React, and Node.js.",
        "REST APIs between frontend and backend, with MongoDB queries.",
        "New features from analysis and design with the team.",
        "Tests, bug fixes, and production maintenance, with Git.",
      ],
    },
  },
  {
    when: { es: "feb. 2025 — jul. 2025", en: "Feb 2025 — Jul 2025" },
    role: { es: "Desarrollador backend", en: "Backend developer" },
    place: "Control ganadero",
    points: {
      es: [
        "Diseño de arquitectura e implementación del software.",
        "Pruebas, documentación técnica y corrección de errores.",
        "Diagnóstico, mejoras y prácticas de desarrollo seguro.",
        "Planificación y control de versiones, en equipo.",
      ],
      en: [
        "Architecture design and implementation of the software.",
        "Tests, technical documentation, and bug fixes.",
        "Diagnosis, improvements, and secure-development practice.",
        "Planning and version control, with the team.",
      ],
    },
  },
  {
    when: { es: "feb. 2023 — jun. 2024", en: "Feb 2023 — Jun 2024" },
    role: { es: "Desarrollador de software", en: "Software developer" },
    place: "Ecoline Agrícola",
    points: {
      es: [
        "Funciones de punta a punta, de la planificación a la entrega.",
        "Bases de datos en SQL Server: tablas, relaciones, SQL y Eloquent.",
        "Interfaces y la unión de frontend y backend.",
      ],
      en: [
        "Features end to end, from planning to delivery.",
        "SQL Server databases: tables, relations, SQL, and Eloquent.",
        "Interfaces, and the join of frontend and backend.",
      ],
    },
  },
  {
    when: { es: "oct. 2021 — feb. 2023", en: "Oct 2021 — Feb 2023" },
    role: { es: "Técnico en programación", en: "Programming technician" },
    place: "Partes, equipos y suministros",
    points: {
      es: [
        "Aplicaciones web con frontend y backend, de punta a punta.",
        "APIs REST para integrar otros sistemas, sobre MySQL.",
        "Interfaces con Vue.js, pensadas para quien opera el sistema.",
      ],
      en: [
        "Web applications across frontend and backend, end to end.",
        "REST APIs to integrate other systems, on MySQL.",
        "Vue.js interfaces for the people operating the system.",
      ],
    },
  },
];

export const studies: Study[] = [
  {
    when: "2026",
    title: {
      es: "Tecnólogo en Desarrollo de Software",
      en: "Technologist degree in Software Development",
    },
    place: "Fundación Universitaria Católica Lumen Gentium",
  },
  {
    when: "2022",
    title: { es: "Técnico en Programación", en: "Technician in Programming" },
    place: "SENA — Servicio Nacional de Aprendizaje",
  },
  {
    when: "2019",
    title: { es: "Bachiller académico", en: "Secondary school diploma" },
    place: "Ex Diseños del Valle",
  },
];

export const courses: Course[] = [
  {
    when: "2023",
    title: {
      es: "Fundamentos de Diseño de Interfaces UX/UI",
      en: "Fundamentals of UX/UI Interface Design",
    },
    place: "Platzi",
  },
  {
    when: "2023",
    title: {
      es: "Vue.js: Introducción y Fundamentos",
      en: "Vue.js: Introduction and Fundamentals",
    },
    place: "Platzi",
  },
  {
    when: "2023",
    title: {
      es: "Bases de Datos con MySQL y MariaDB",
      en: "Databases with MySQL and MariaDB",
    },
    place: "Platzi",
  },
  {
    when: "2022",
    title: { es: "Desarrollo web con PHP", en: "Web development with PHP" },
    place: "SENA",
  },
  {
    when: "2022",
    title: {
      es: "Introducción al Desarrollo Backend",
      en: "Introduction to Backend Development",
    },
    place: "Platzi",
  },
];
