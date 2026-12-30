import type {
  NavItem,
  Project,
  SkillGroup,
  PersonalInfo,
  SocialLink,
} from "@/types";

export const SITE_OWNER = {
  firstName: "Cristóbal",
  lastName:  "Tapia Rojas",
  roles: [
    "Desarrollador Full Stack",
    "Desarrollador Freelance",
    "Fundador de Alvrian",
  ],
  bio: [
    "Soy Cristóbal Tapia Rojas, desarrollador web full stack. Trabajo como freelance y fundé Alvrian, mi estudio de desarrollo de sitios y aplicaciones web.",
    "Voy camino a convertirme en ingeniero civil en Informática y Telecomunicaciones de la Universidad Diego Portales. Aplico lo que aprendo en proyectos reales: desde mejorar un sitio que ya existe hasta crear una herramienta a medida.",
    "Soy un joven apasionado por el aprendizaje y la autosuperación. Cada proyecto que veas en este portafolio es un nuevo paso para seguir creciendo y mejorar mis conocimientos.",
  ],
  avatarUrl: "/cristobal.webp",
  copyright: "2026 © Portafolio. Todos los derechos reservados.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Inicio",     icon: "home",    id: "home" },
  { label: "Sobre mí",   icon: "user",    id: "about" },
  { label: "Portafolio", icon: "folder",  id: "portfolio" },
  { label: "Contacto",   icon: "mail",    id: "contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/cristobaltapiafr" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/crist%C3%B3bal-tapia-rojas-b78a4a412/" },
];

export const PERSONAL_INFO: PersonalInfo[] = [
  { label: "Nombre",        value: "Cristóbal Felipe Tapia Rojas" },
  { label: "Ubicación",     value: "Santiago, Chile" },
  { label: "Correo",        value: "cristobaltapia.fr@gmail.com" },
];

export const SKILLS: SkillGroup[] = [
  { group: "Interfaces",     items: ["React", "Next.js", "Vue", "HTML", "CSS"] },
  { group: "Servidor",       items: ["Node.js", "Express"] },
  { group: "Bases de datos", items: ["PostgreSQL", "Supabase"] },
  { group: "Herramientas",   items: ["TypeScript", "Git", "Vercel"] },
];

export const PROJECTS: Project[] = [
  {
    title: "Alvrian",
    desc: "Mi estudio de desarrollo web. Creé la marca y desarrollé su sitio: animaciones propias, formulario de cotización, contacto por WhatsApp y política de privacidad.",
    tags: ["Next.js", "React", "JavaScript", "Emprendimiento"],
    url: "https://alvrian.com",
    image: "/proyectos/alvrian.webp",
  },
  {
    title: "Casinos Gourmet",
    desc: "Sitio web de una empresa de alimentación corporativa, con sus servicios, solicitud de cotización, contacto por WhatsApp y postulación de trabajo. Recibí el proyecto avanzado y me encargué de refactorizarlo.",
    tags: ["Vue", "Vite", "JavaScript", "Refactorización"],
    url: "https://casinosgourmet.cl",
    image: "/proyectos/casinos-gourmet.webp",
  },
  {
    title: "Rhaido",
    desc: "Landing page para una productora, hecha por mí de principio a fin. Un diseño mínimo: el logo aparece de a poco sobre fondo negro y el correo de contacto queda a un clic.",
    tags: ["HTML", "CSS", "Express"],
    url: "https://rhaido.cl",
    image: "/proyectos/rhaido.webp",
  },
  {
    title: "Pedidos online para minimarket",
    desc: "Mi primer proyecto, desarrollado junto a Dante Libiot. Una plataforma web donde los clientes se registran, inician sesión y hacen sus pedidos con despacho a domicilio. Clientes, productos y pedidos se guardan en una base de datos en Supabase.",
    tags: ["HTML", "CSS", "JavaScript", "Express", "Supabase"],
    url: "https://proyecto-minimarket-frontend.vercel.app",
    image: "/proyectos/minimarket.webp",
    partner: { name: "Dante Libiot", href: "https://www.linkedin.com/in/dante-libiot-662315224/" },
  },
  {
    title: "Desarrollo frontend",
    desc: "Trabajo como desarrollador freelance en una empresa de software que crea plataformas para distintos rubros. Participo en la migración, creación y auditoría de código, en equipo y con revisión de cada cambio.",
    tags: ["Astro", "Preact", "Next.js", "TypeScript", "Trabajo en equipo"],
    highlights: ["Migración", "Creación", "Auditoría"],
  },
];

// Foto de fondo del inicio (Unsplash)
export const HERO_IMAGE = "https://images.unsplash.com/photo-1515879218367-8466d910aaa4";
