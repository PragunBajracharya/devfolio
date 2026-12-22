// ============================================================
//  Single source of truth — powers both the "code" files and
//  the rendered live previews.
// ============================================================

export const PROFILE = {
	name: "Pragun Bajracharya",
	role: "Full-Stack Developer",
	location: "Ontario, Canada",
	origin: "Kathmandu, Nepal",
	status: "available",
	email: "pragunbaj99@gmail.com",
	linkedin: "https://www.linkedin.com/in/pragun-bajracharya/",
	github: "https://github.com/PragunBajracharya",
	blurb:
		"I build full-stack web apps, from real-time multiplayer systems to polished front-ends. " +
		"I work in React, Next.js and TypeScript on the front and Node.js, Laravel and PHP on the back, " +
		"with a postgraduate diploma in cyber security behind how I handle auth and user input.",
};

export const STATS: [string, string][] = [
	["5+", "years coding"],
	["26", "technologies"],
	["4", "featured projects"],
];

export const SKILLS: Record<string, string[]> = {
	frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "jQuery", "HTML5", "CSS3", "Tailwind"],
	backend:  ["Node.js", "Express", "PHP", "Laravel", "Python", "REST APIs", "Socket.io"],
	database: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
	devops:   ["AWS", "Docker", "Git", "GitHub"],
	cms:      ["WordPress", "Shopify"],
	security: ["OWASP fundamentals", "JWT / OAuth", "Web application security"]
};

export type Role = { yr: string; role: string; org: string };
export const EXPERIENCE: Role[] = [
	{
		yr: "2023 — 2024",
		role: "PG Diploma · Cyber Security & Computer Forensics",
		org: "Lambton College — Ontario, Canada",
	},
	{
		yr: "2020 — 2022",
		role: "Web Developer",
		org: "SmartSites — Kathmandu, Nepal (2+ yrs)",
	},
	{
		yr: "2017 — 2021",
		role: "BSc · Computer & Information Sciences",
		org: "Sagarmatha College, Tribhuvan University",
	},
];

export type Project = {
	name: string;
	desc: string;
	stack: string[];
	url: string;
	img: string;
};
export const PROJECTS: Project[] = [
	{
		name: "Chess Arena",
		desc: "Real-time multiplayer chess: rating-based matchmaking, server-validated moves, Elo ratings, game review and a Stockfish opponent.",
		stack: ["TypeScript", "Next.js", "Express", "Socket.io", "PostgreSQL", "Redis"],
		url: "https://github.com/PragunBajracharya/chess-arena",
		img: "/images/Chess-Arena.png",
	},
	{
		name: "Form Builder",
		desc: "Drag-and-drop form builder in vanilla JS, with undo/redo, live preview and HTML, CSS, JS and JSON export.",
		stack: ["JavaScript", "HTML5", "CSS3"],
		url: "https://form-builder.pragunbaj.com/",
		img: "/images/Form-Builder-Pragun-Bajracharya.png",
	},
	{
		name: "P Chat App",
		desc: "Real-time messaging with live presence, JWT cookie auth and MongoDB.",
		stack: ["React", "Node.js", "Express", "Socket.io", "MongoDB"],
		url: "https://github.com/PragunBajracharya/p-chat",
		img: "/images/P-ChatApp.png",
	},
	{
		name: "Devfolio",
		desc: "This site: an IDE-style portfolio with a working terminal, command palette and a from-scratch syntax highlighter.",
		stack: ["Next.js", "React", "TypeScript", "Tailwind"],
		url: "https://pragunbaj.com/",
		img: "/images/Devfolio.png",
	},
];

// ============================================================
//  File contents — authored to read like real source
// ============================================================
export type FileMeta = {
	lang: string;
	icon: [string, string]; // [label, colorClass]
	render: PreviewKind;
	code: string;
};
export type PreviewKind = "readme" | "about" | "skills" | "experience" | "projects" | "contact";

export const FILES: Record<string, FileMeta> = {
	"README.md": {
		lang: "Markdown",
		icon: ["MD", "text-[#83a8ff]"],
		render: "readme",
		code: `# Pragun Bajracharya

> Full-Stack Developer · Ontario, Canada 🇨🇦

Welcome to my workspace. This portfolio runs as a tiny IDE —
explore the files on the left, or drive it from the terminal below.

## Quick start
- open the file tree  ->  read about.json, projects.jsx, ...
- press  Cmd/Ctrl + K  ->  jump anywhere
- focus the terminal   ->  run \`help\`, \`projects\`, \`neofetch\`

## What I do
I build full-stack web apps, from real-time multiplayer systems to
polished front-ends. React, Next.js and TypeScript on the front;
Node.js, Laravel and PHP on the back; and a postgraduate diploma in
cyber security behind how I handle auth and user input.

## Start here
- Chess Arena   ->  real-time multiplayer chess with matchmaking
- Form Builder  ->  drag-and-drop forms in vanilla JavaScript
- P Chat App    ->  live messaging with React and Socket.io

\`\`\`bash
$ whoami
pragun — builder of things that load fast and don't break
\`\`\``,
	},

	"about.json": {
		lang: "JSON",
		icon: ["{}", "text-[#e0af68]"],
		render: "about",
		code: `{
  "name": "Pragun Bajracharya",
  "title": "Full-Stack Developer",
  "location": "Ontario, Canada",
  "origin": "Kathmandu, Nepal",
  "status": "open to work",
  "summary": "Full-stack developer with 2+ years as a web developer at SmartSites and a PG Diploma in Cyber Security & Computer Forensics. I think about auth, input validation and attack surfaces while I build, not after.",
  "featured": "Chess Arena: real-time multiplayer chess with TypeScript, Socket.io, PostgreSQL and Redis",
  "interests": [
    "Application security",
    "Developer tooling",
    "Real-time systems",
    "Open source"
  ],
  "contact": {
    "email": "pragunbaj99@gmail.com",
    "linkedin": "https://linkedin.com/in/pragun-bajracharya",
    "github": "https://github.com/PragunBajracharya"
  }
}`,
	},

	"skills.js": {
		lang: "JavaScript",
		icon: ["JS", "text-[#f7df1e]"],
		render: "skills",
		code: `// the toolkit I reach for, grouped by layer
export const stack = {
  frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "jQuery", "HTML5", "CSS3", "Tailwind"],
  backend:  ["Node.js", "Express", "PHP", "Laravel", "Python", "REST APIs", "Socket.io"],
  database: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  devops:   ["AWS", "Docker", "Git", "GitHub"],
  cms:      ["WordPress", "Shopify"],
  security: ["OWASP fundamentals", "JWT / OAuth", "Web application security"]
};

export const principle = "learn one new tool every project";`,
	},

	"experience.ts": {
		lang: "TypeScript",
		icon: ["TS", "text-[#3178c6]"],
		render: "experience",
		code: `interface Role {
  period: string;
  title: string;
  org: string;
}

export const journey: Role[] = [
  {
    period: "2023 - 2024",
    title:  "PG Diploma, Cyber Security & Computer Forensics",
    org:    "Lambton College, Canada"
  },
  {
    period: "2020 - 2022",
    title:  "Web Developer",
    org:    "SmartSites, Nepal"   // 2+ years
  },
  {
    period: "2017 - 2021",
    title:  "BSc, Computer & Information Sciences",
    org:    "Sagarmatha College, TU"
  }
];`,
	},

	"projects.jsx": {
		lang: "JavaScript JSX",
		icon: ["JSX", "text-[#61dafb]"],
		render: "projects",
		code: `import { ProjectCard } from "./components";

// see them rendered in the preview pane ->
export default function Portfolio() {
  return projects.map((p) => (
    <ProjectCard
      key={p.name}
      title={p.name}
      stack={p.stack}
      href={p.url}
    />
  ));
}

const projects = [
  {
    name: "Chess Arena",
    description: "Real-time multiplayer chess with rating-based matchmaking, five time controls, Elo ratings, game review with PGN export, and a Stockfish opponent running in a Web Worker.",
    stack: ["TypeScript", "Next.js", "Express", "Socket.io", "PostgreSQL", "Redis", "Drizzle", "Turborepo"],
    link: "https://github.com/PragunBajracharya/chess-arena",
    highlight: "Server-authoritative: moves and clocks are validated on the server with the same rules package the browser uses."
  },
  {
    name: "Form Builder",
    description: "Drag-and-drop builder with 20+ element types, multi-column rows, undo/redo, live preview, and HTML, CSS, JS and JSON export.",
    stack: ["JavaScript", "HTML5", "CSS3"],
    link: "https://form-builder.pragunbaj.com/",
    highlight: "No frameworks and no dependencies, just the DOM."
  },
  {
    name: "P Chat App",
    description: "Real-time messaging app with live presence, image uploads, and themes.",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Socket.io", "Zustand"],
    link: "https://github.com/PragunBajracharya/p-chat",
    highlight: "JWT sessions in httpOnly cookies, bcrypt-hashed passwords, protected routes."
  },
  {
    name: "Devfolio",
    description: "This site: an IDE-style portfolio with a working terminal, command palette, and live previews.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind"],
    link: "https://pragunbaj.com/",
    highlight: "The syntax highlighter is written from scratch, with no external library."
  }
];`,
	},

	"contact.md": {
		lang: "Markdown",
		icon: ["MD", "text-[#83a8ff]"],
		render: "contact",
		code: `# Let's work together

I'm open to full-stack developer and application security roles.
Based in Ontario, Canada.

| Channel   | Link                               |
|-----------|------------------------------------|
| Email     | pragunbaj99@gmail.com              |
| LinkedIn  | linkedin.com/in/pragun-bajracharya |
| GitHub    | github.com/PragunBajracharya       |
| Portfolio | pragunbaj.com                      |

> Response time: usually within 24 hours.`,
	},

	"package.json": {
		lang: "JSON",
		icon: ["{}", "text-[#9ece6a]"],
		render: "about",
		code: `{
  "name": "pragun-bajracharya",
  "version": "2026.12.0",
  "description": "full-stack developer with a security background",
  "author": "Pragun Bajracharya <pragunbaj99@gmail.com>",
  "license": "MIT",
  "scripts": {
    "build": "ship clean, fast, secure apps",
    "deploy": "iterate, learn, repeat"
  },
  "keywords": ["react", "nextjs", "typescript", "node", "laravel", "security"]
}`,
	},
};

export type TreeNode = { type: "folder"; name: string; children: string[] } | { type: "file"; name: string };

export const TREE: TreeNode[] = [
	{
		type: "folder",
		name: "src",
		children: ["about.json", "skills.js", "experience.ts", "projects.jsx", "contact.md"],
	},
	{ type: "file", name: "README.md" },
	{ type: "file", name: "package.json" },
];
