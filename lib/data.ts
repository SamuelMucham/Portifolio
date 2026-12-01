// =====================================================================
//  SEUS DADOS — edite tudo aqui. Tudo que está como exemplo precisa ser trocado
//  pelas suas informações reais antes de publicar.
// =====================================================================

export const PROFILE = {
  name: "Samuel Mucham",
  initials: "futura foto",
  role: "Desenvolvedor Web Iniciando carreira",
  headline: "Crio sites e sistemas modernos, rápidos e fáceis de usar.",
  intro:
    "Desenvolvo sites, landing pages e sistemas com Next.js e TypeScript, do layout ao deploy, sempre pensando no resultado para o cliente.",
  location: "Curitiba, PR",
  availability: "Disponível para novos projetos",
  // Foto (opcional): coloque em /public/images e escreva "/images/foto.jpg"
  photo: null as string | null,
  // Currículo (opcional): coloque o PDF em /public e escreva "/curriculo.pdf"
  cv: null as string | null,
  // Endereço do site publicado (SEO). Defina NEXT_PUBLIC_SITE_URL na Vercel.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const HERO_TAGS = ["Frontend", "Sites e landing pages", "Web 3D", "Next.js", "TypeScript", "React", "HTML e CSS", "GitHub", "Vercel", "JavaScript", "Vite", "API", "Python"];

// Indicadores do topo. Itens com `value: null` não aparecem.
export const STATS: { label: string; value: string | null }[] = [
  { label: "projetos no portfólio", value: null }, // preenchido automaticamente
  { label: "anos de experiência", value: null }, // ex.: "2+"
];

export const STATUS_LINES = [
  "Next.js · React · TypeScript",
  "Sites responsivos e rápidos",
  "Atendimento direto, sem intermediários",
];

export const ABOUT = {
  title: "Sobre mim",
  paragraphs: [
    "Sou desenvolvedor iniciante, com formação técnica concluída em Desenvolvimento de Sistemas e Ensino Médio em andamento. Tenho conhecimentos em tecnologias web e busco aprimorar minhas habilidades e adquirir experiência na área de tecnologia.",
  ],
  cards: [
    {
      icon: "🎯",
      title: "Foco no resultado",
      text: "Cada decisão pensa em levar mais clientes e contatos para o negócio.",
    },
    {
      icon: "🧩",
      title: "Código organizado",
      text: "Projetos fáceis de manter e de atualizar, com tudo em um só lugar.",
    },
    {
      icon: "📱",
      title: "Feito para o celular",
      text: "Layouts que funcionam bem em telas pequenas e grandes.",
    },
    {
      icon: "🚀",
      title: "Entrega com clareza",
      text: "Prazos combinados e comunicação simples durante todo o projeto.",
    },
  ],
};

export type TimelineItem = {
  period: string;
  title: string;
  place: string;
  text: string;
};

// Exemplos: troque pelo seu histórico real (ou apague a lista para ocultar a seção). 
export type SkillCategory = "Frontend" | "Backend" | "DevOps";
export const SKILL_CATEGORIES: ("Todas" | SkillCategory)[] = [
  "Todas",
  "Frontend",
  "Backend",
  "DevOps",
];

export type Skill = {
  name: string;
  category: SkillCategory;
  text: string;
};

// Ajuste a lista conforme o que você realmente domina.
export const SKILLS: Skill[] = [
  { name: "TypeScript", category: "Frontend", text: "Código tipado e mais seguro." },
  { name: "HTML e CSS", category: "Frontend", text: "Layouts responsivos e acessíveis." },
  { name: "JavaScript", category: "Frontend", text: "Interatividade e lógica no navegador." },

  { name: "APIs com Next.js", category: "Backend", text: "Rotas e integrações do lado do servidor." },
  { name: "GitHub", category: "DevOps", text: "Versionamento e trabalho em equipe." },
  { name: "Vercel", category: "DevOps", text: "Publicação e domínio do site." },
  { name: "Vite", category: "DevOps", text: "Ferramenta de build rápida e moderna." },
  { name: "Next.js", category: "Frontend", text: "Framework React para aplicações web modernas." },
];

export const SKILLS_VISIBLE = 6;

export type Project = {
  title: string;
  text: string;
  tags: string[];
  href: string | null; // link do site no ar (ou null para "em breve")
  repo: string | null; // link do código (ou null)
};

// Projetos de exemplo. Troque títulos, textos e links pelos seus.
export const PROJECTS: Project[] = [
  {
    title: "3F Distribuidora de Bebidas",
    text: "Site de distribuidora de bebidas com produtos por categoria, carrinho com pedido pelo WhatsApp e taxa de entrega calculada por quilômetro.",
    tags: ["Next.js", "CSS", "Animações"],
    href: "https://3fbebidas.vercel.app/",
    repo: "https://github.com/SamuelMucham/3F",
  },
];

export const GITHUB_URL = "https://github.com/SamuelMucham";

export type Contact = {
  id: string;
  label: string;
  value: string; // o que aparece e é copiado
  href: string; // para onde o botão "Abrir" leva
  icon: string;
};

// Valores de exemplo: troque pelos seus contatos.
export const CONTACTS: Contact[] = [
  {
    id: "email",
    label: "E-mail",
    value: "samuelmuchan06@gmail.com",
    href: "mailto:samuelmuchan06@gmail.com",
    icon: "✉️",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "(41) 99775-3043",
    href: "https://wa.me/5541997753043",
    icon: "💬",
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/SamuelMucham",
    href: GITHUB_URL,
    icon: "🐙",
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "instagram.com/seu-usuario",
    href: "https://www.instagram.com/samuel.mucham?cnvx=MXJpc2UyeXBxdmVneQ%3D%3D",
    icon: "�",
  },
];
