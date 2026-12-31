import {
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  icon1,
  icon2,
  icon3,
  icon4,
  mongodb,
  git,
  nextjs,
  nestjs,
  postgresql,
  prisma,
  typeorm,
  gsap,
  redis,
  bullmq,
  docker,
  playwright,
  zod,
  python,
  ghidra,
  gdb,
  wireshark,
  burpsuite,
} from "../assets";

export const profile = {
  name: "Bilal Hussien",
  shortName: "Bilal",
  role: "Full-Stack Software Engineer",
  stackLine: "TypeScript · React · Next.js · NestJS · PostgreSQL",
  location: "Giza, Egypt",
  phone: "+20 1500236177",
  email: "bilalhussien.dev5@gmail.com",
  github: "https://github.com/caesar556",
  linkedin: "https://linkedin.com/in/bilal-hussein-45442a388",
  summary:
    "Full-Stack Software Engineer shipping production TypeScript apps on Next.js, React, NestJS, and PostgreSQL. Builds multi-tenant backends secured with RBAC, JWT rotation, and KMS envelope encryption, and frontends measured at 100 Lighthouse accessibility and 0.014 CLS. Works with teams in Egypt, Saudi Arabia, and the UAE.",
  education: "B.Sc. Computer Systems and Information — Higher Institute of Computer Systems and Information (Expected 2028)",
};

export const navLinks = [
  { id: "home", title: "Home" },
  { id: "about", title: "About" },
  { id: "story", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

const services = [
  { title: "Full-Stack Engineering", description: "Type-safe apps, end to end", icon: icon1 },
  { title: "Frontend & Design Systems", description: "Accessible RTL & motion", icon: icon2 },
  { title: "Backend & Multi-Tenancy", description: "Event-driven, tenant-safe APIs", icon: icon3 },
  { title: "Security & Performance", description: "RBAC, JWT & Core Web Vitals", icon: icon4 },
];

const technologies = [
  { name: "TypeScript", icon: typescript, borderColor: "border-sky-700" },
  { name: "React", icon: reactjs, borderColor: "border-sky-400" },
  { name: "Next.js", icon: nextjs, borderColor: "border-zinc-300" },
  { name: "NestJS", icon: nestjs, borderColor: "border-red-600" },
  { name: "Node.js", icon: nodejs, borderColor: "border-green-600" },
  { name: "PostgreSQL", icon: postgresql, borderColor: "border-blue-600" },
  { name: "Prisma", icon: prisma, borderColor: "border-indigo-500" },
  { name: "TypeORM", icon: typeorm, borderColor: "border-orange-600" },
  { name: "Tailwind CSS", icon: tailwind, borderColor: "border-sky-400" },
  { name: "Redux Toolkit", icon: redux, borderColor: "border-purple-700" },
  { name: "GSAP", icon: gsap, borderColor: "border-lime-500" },
  { name: "Redis", icon: redis, borderColor: "border-red-700" },
  { name: "BullMQ", icon: bullmq, borderColor: "border-rose-600" },
  { name: "Docker", icon: docker, borderColor: "border-cyan-600" },
 
  { name: "Playwright", icon: playwright, borderColor: "border-emerald-600" },
  { name: "Zod", icon: zod, borderColor: "border-blue-500" },
  { name: "Python", icon: python, borderColor: "border-yellow-400" },
  { name: "Ghidra", icon: ghidra, borderColor: "border-orange-600" },
  { name: "GDB", icon: gdb, borderColor: "border-amber-500" },
  { name: "Burp Suite", icon: burpsuite, borderColor: "border-orange-500" },
  { name: "Wireshark", icon: wireshark, borderColor: "border-sky-500" },
  { name: "JavaScript", icon: javascript, borderColor: "border-yellow-400" },
  { name: "MongoDB", icon: mongodb, borderColor: "border-green-700" },
  { name: "Git", icon: git, borderColor: "border-orange-900" },
  { name: "HTML 5", icon: html, borderColor: "border-orange-800" },
  { name: "CSS 3", icon: css, borderColor: "border-sky-700" },
];

const experiences = [
  {
    title: "Software Engineer — Bykii",
    company: "Bykii · Giza (On-site)",
    date: "2026",
    icon: typescript,
    iconBg: "#3178C6",
    points: [
      "Modeled type-safe PostgreSQL schemas (Prisma, TypeORM) in a Turborepo monorepo shared by React and NestJS apps, enforcing tenant isolation across ERP, CRM, and e-commerce modules.",
      "Built event-driven modules: WebSocket chat, Redis/BullMQ jobs, and a per-tenant form engine.",
      "Implemented granular RBAC, automated JWT rotation, and KMS envelope encryption on sensitive fields to block cross-tenant access.",
      "Gated CI on schema drift and generated typed API clients from OpenAPI.",
    ],
  },
  {
    title: "Freelance Software Engineer — Qweelvo",
    company: "Remote · Saudi Arabia · Sole developer (frontend and backend)",
    date: "2025",
    icon: reactjs,
    iconBg: "#22C55E",
    liveUrl: "https://bahrya.vercel.app",
    points: [
      "Delivered a production restaurant site for Bahrya (Next.js, TypeScript, Tailwind CSS) with responsive RTL layouts, optimized assets, and smooth GSAP scroll animation.",
    ],
  },
  {
    title: "Freelance Software Engineer — Albawab Alshamil Marketing",
    company: "Remote · United Arab Emirates · Sole developer (frontend and backend)",
    date: "2025",
    icon: nodejs,
    iconBg: "#F99119",
    liveUrl: "https://project-start.vercel.app",
    points: [
      "Shipped a production Next.js moving-company booking site and admin dashboard for European-market clients.",
      "Built a pricing calculator that quotes moves from customer details, shortening enquiry-to-booking time, and a Chart.js dashboard of incoming work.",
    ],
  },
];

const projects = [
  {
    name: "BKOTT — Multi-Vendor Marketplace",
    description:
      "Full-stack team member on a right-to-left marketplace: 30+ isolated NestJS modules with outbox eventing, a KMS-encrypted form builder, and a BigInt credit system safe under concurrent billing. Shared Zod contracts sync web, backend, and Flutter teams; 40+ React features shipped on a tokens-only design system at 100 Lighthouse accessibility and 0.014 CLS.",
    tags: [
      { name: "TypeScript", color: "blue-text-gradient" },
      { name: "NestJS", color: "orange-text-gradient" },
      { name: "React", color: "green-text-gradient" },
      { name: "PostgreSQL", color: "pink-text-gradient" },
    ],
    image: "/images/bkott.svg",
    liveUrl: "https://bkott.com/en",
    source_code_link: "",
    highlight: "100 Lighthouse · 0.014 CLS",
  },
  {
    name: "Bykii Platform — B2B SaaS Client Portal",
    description:
      "Built a dual-role CRM and client portal from one codebase at Bykii, using granular RBAC and JWT to separate admin and customer access. Moved notifications to cron jobs and wired consultation booking to Google Calendar, removing manual scheduling.",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Express.js", color: "green-text-gradient" },
      { name: "PostgreSQL", color: "pink-text-gradient" },
      { name: "Redis", color: "orange-text-gradient" },
    ],
    image: "/images/bykii.svg",
    liveUrl: "https://bykii.com",
    source_code_link: "",
    highlight: "Multi-tenant B2B SaaS",
  },
  {
    name: "Bahrya — Restaurant Site (Qweelvo)",
    description:
      "Sole developer on a production restaurant site for Bahrya (Next.js, TypeScript, Tailwind CSS) with responsive RTL layouts, optimized assets, and smooth GSAP scroll animation.",
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "TypeScript", color: "orange-text-gradient" },
      { name: "Tailwind", color: "green-text-gradient" },
      { name: "GSAP", color: "pink-text-gradient" },
    ],
    image: "/images/bahrya.svg",
    liveUrl: "https://bahrya.vercel.app",
    source_code_link: "https://github.com/caesar556",
    highlight: "RTL · GSAP motion",
  },
  {
    name: "ReconX — Automated Reconnaissance CLI",
    description:
      "Python CLI for authorized bug bounty: concurrent subdomain enumeration (Subfinder, Assetfinder, crt.sh), DNS intelligence, conservative takeover verification across 27 provider fingerprints, HTTP probing, TLS SAN harvesting, and scope-safe API + static JavaScript discovery with bounded request budgets and JSON/Markdown reports.",
    tags: [
      { name: "Python", color: "blue-text-gradient" },
      { name: "dnspython", color: "green-text-gradient" },
      { name: "Security", color: "orange-text-gradient" },
      { name: "CLI", color: "pink-text-gradient" },
    ],
    image: "/images/reconx.svg",
    liveUrl: "",
    source_code_link: "https://github.com/caesar556/Reconx",
    highlight: "Open Source · CLI",
  },
  {
    name: "Caesar OSM 2.0 — Security Investigation Agent",
    description:
      "Autonomous, LLM-reasoned offensive security agent in Go built on 'the LLM proposes, the engine disposes': code-level scope engine, blackboard state outside the context window, evidence gate for every finding, sandboxed tool execution, append-only audit trail, resumable investigations, and Markdown/JSON/SARIF 2.1 reporting.",
    tags: [
      { name: "Go", color: "blue-text-gradient" },
      { name: "LLM", color: "orange-text-gradient" },
      { name: "MCP", color: "green-text-gradient" },
      { name: "SARIF", color: "pink-text-gradient" },
    ],
    image: "/images/caesar-osm.svg",
    liveUrl: "",
    source_code_link: "https://github.com/caesar556/Caesar-osm",
    highlight: "Open Source · Agent",
  },
];

export { services, experiences, technologies, projects };
