import { BiographyData, ThemeColors, TimelineItem, SkillItem } from './types';

export const INITIAL_BIOGRAPHY_DATA: BiographyData = {
  name: "Dr. Evelyn Vance",
  pronouns: "she/they",
  avatarUrl: "/src/assets/images/default_portrait_1784157278968.jpg",
  role: "Quantum Computing Researcher & Digital Ethicist",
  company: "Institute for Advanced Cybernetics",
  location: "Geneva, Switzerland & Boston, MA",
  tagline: "Exploring the boundary between symbiotic cognitive networks, algorithmic sovereignty, and democratic digital futures.",
  shortBio: "Dr. Evelyn Vance is an interdisciplinary computer scientist, researcher, and public intellectual. Her research lies at the intersection of quantum hardware ethics, decentralized networks, and cybernetic philosophy.",
  extendedBio: "With over a decade of experience across pioneering institutions, Evelyn focuses on ensuring that emerging quantum-computational infrastructure respects human agency. She acts as an advisor to democratic digital taskforces and regularly contributes to journals on algorithmic sovereignty. When not coding or analyzing telemetry, they are often found hiking alpine ridges, playing cello, or experimenting with generative synthesizer patches in their analog audio lab.",
  quoteText: "Technology should not merely act as an extension of our capability, but as a deliberate dialogue with our collective human potential.",
  quoteAuthor: "Evelyn Vance, Systems & Sovereignty (2025)",
  timeline: [
    {
      id: "1",
      year: "2024 – Present",
      title: "Senior Fellow & Research Lead",
      subtitle: "Institute for Advanced Cybernetics",
      description: "Directing the Quantum Safety Initiative. Spearheading international research standards for quantum-algorithmic cryptographic integrity and ethical guardrails in machine intelligence architectures.",
      category: "career"
    },
    {
      id: "2",
      year: "2021 – 2024",
      title: "Lead Architect (Decentralized Systems)",
      subtitle: "DeepSpace Autonomous Lab",
      description: "Architected fault-tolerant satellite-to-ground mesh communication topologies. Designed and deployed telemetry encryption protocols optimized for high-radiation orbital environments.",
      category: "career"
    },
    {
      id: "3",
      year: "2019 – 2021",
      title: "Postdoctoral Researcher",
      subtitle: "MIT Media Lab — Cognitive Interface Group",
      description: "Designed symbiotic human-computer neural-state synchronization loops. Published seminal research on cognitive load offsets in high-stress decision environments.",
      category: "education"
    },
    {
      id: "4",
      year: "2015 – 2019",
      title: "Doctor of Philosophy (Ph.D.) in Cybernetics",
      subtitle: "ETH Zürich",
      description: "Dissertation: 'Symbiotic Cognitive Networks and Algorithmic Sovereignty.' Awarded the ETH Medal for outstanding academic and technological contribution.",
      category: "education"
    },
    {
      id: "5",
      year: "2023",
      title: "Keynote Address: World Digital Assembly",
      subtitle: "Geneva Forum",
      description: "Delivered 'Sovereignty in the Epoch of Quantum Primacy', a lecture advocating for the democratization of high-compute resources and cryptography standards.",
      category: "milestone"
    },
    {
      id: "6",
      year: "2022",
      title: "Released 'Acoustic Harmonics' EP",
      subtitle: "Self-Published Cello & Eurorack Synthesizer",
      description: "An experimental music project exploring mathematical feedback loops, modular synthesis, and live-manipulated acoustic cello.",
      category: "creative"
    }
  ],
  skills: [
    { id: "s1", name: "Quantum Crytography & Algorithmic Safety", proficiency: 94, category: "Core Research" },
    { id: "s2", name: "Cybernetic Philosophy & Digital Ethics", proficiency: 90, category: "Philosophy & Ethics" },
    { id: "s3", name: "Distributed Systems & Telemetry Protocols", proficiency: 95, category: "Core Research" },
    { id: "s4", name: "Human-Computer State Interfaces", proficiency: 86, category: "Core Research" },
    { id: "s5", name: "Generative Systems & Analog Synthesis", proficiency: 80, category: "Creative" }
  ],
  socialLinks: [
    { id: "l1", platform: "github", url: "https://github.com" },
    { id: "l2", platform: "linkedin", url: "https://linkedin.com" },
    { id: "l3", platform: "twitter", url: "https://twitter.com" },
    { id: "l4", platform: "website", url: "https://evelynvance.com" },
    { id: "l5", platform: "email", url: "mailto:evelyn@iac.edu" }
  ],
  email: "books.academy2022@gmail.com"
};

export const THEMES: ThemeColors[] = [
  {
    id: 'bold_typography',
    name: 'Bold Typography (Black & Gold)',
    bg: 'bg-[#050505]',
    cardBg: 'bg-[#0d0d0d]',
    textPrimary: 'text-[#ffffff]',
    textSecondary: 'text-[rgba(255,255,255,0.7)]',
    accent: 'bg-[#D4AF37]',
    accentHover: 'hover:bg-[#E5C158]',
    border: 'border-[rgba(255,255,255,0.15)]',
    accentText: 'text-[#D4AF37]',
    fontHeading: 'font-display font-black uppercase tracking-tighter',
    fontBody: 'font-sans'
  },
  {
    id: 'editorial',
    name: 'Warm Editorial (Serif)',
    bg: 'bg-[#FAF8F5]',
    cardBg: 'bg-[#FCFAF7]',
    textPrimary: 'text-[#1C1917]',
    textSecondary: 'text-[#57534E]',
    accent: 'bg-[#854D0E]', // warm amber-800
    accentHover: 'hover:bg-[#A16207]',
    border: 'border-[#E7E5E4]',
    accentText: 'text-[#854D0E]',
    fontHeading: 'font-serif',
    fontBody: 'font-sans'
  },
  {
    id: 'cosmic',
    name: 'Cosmic Slate (Modern)',
    bg: 'bg-[#0F172A]', // slate-900
    cardBg: 'bg-[#1E293B]', // slate-800
    textPrimary: 'text-[#F8FAFC]', // slate-50
    textSecondary: 'text-[#94A3B8]', // slate-400
    accent: 'bg-[#06B6D4]', // cyan-500
    accentHover: 'hover:bg-[#22D3EE]',
    border: 'border-[#334155]', // slate-700
    accentText: 'text-[#06B6D4]',
    fontHeading: 'font-display',
    fontBody: 'font-sans'
  },
  {
    id: 'nordic',
    name: 'Nordic Clean (Minimal)',
    bg: 'bg-[#F8FAFC]', // slate-50
    cardBg: 'bg-[#FFFFFF]',
    textPrimary: 'text-[#0F172A]', // slate-900
    textSecondary: 'text-[#475569]', // slate-600
    accent: 'bg-[#2563EB]', // blue-600
    accentHover: 'hover:bg-[#1D4ED8]',
    border: 'border-[#E2E8F0]', // slate-200
    accentText: 'text-[#2563EB]',
    fontHeading: 'font-sans font-semibold',
    fontBody: 'font-sans'
  },
  {
    id: 'retro',
    name: 'Terminal Retro (Mono)',
    bg: 'bg-[#0A0A0A]',
    cardBg: 'bg-[#121212]',
    textPrimary: 'text-[#00FF66]', // retro phosphor green
    textSecondary: 'text-[#10B981]',
    accent: 'bg-[#10B981]',
    accentHover: 'hover:bg-[#00FF66]',
    border: 'border-[#1E3A1E]',
    accentText: 'text-[#00FF66]',
    fontHeading: 'font-mono uppercase',
    fontBody: 'font-mono'
  }
];
