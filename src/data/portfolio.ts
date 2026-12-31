export type NavItem = {
  label: string;
  href: string;
  id: string;
};

export type WorkItem = {
  index: string;
  title: string;
  url: string;
  domain: string;
  image: string;
  alt: string;
  description: string;
  width: number;
  height: number;
};

export type TimelineClip = {
  id: string;
  track: "Work" | "Study";
  shortTitle: string;
  title: string;
  subtitle: string;
  period: string;
  dateTimeStart: string;
  dateTimeEnd?: string;
  description: string;
  leftPct: number;
  widthPct: number;
  current?: boolean;
};

export const SITE_URL = "https://ck0x.me";
export const SITE_UPDATED_AT = "2026-12-31";

export const PROFILE = {
  name: "Chintan Kukadiya",
  givenName: "Chintan",
  familyName: "Kukadiya",
  handle: "ck0xDev",
  monogram: "CK",
  logo: "/images/CK_Logo_Black.png",
  role: "Web Developer, Designer & Video Editor",
  city: "Surat",
  region: "Gujarat",
  country: "India",
  countryCode: "IN",
  location: "Surat, Gujarat",
  locationFull: "Surat, Gujarat, India",
  email: "work@ck0x.me",
  studioUrl: "https://studio-plexus.ck0x.me/",
  ollamaUrl: "https://ollama.com/ck0x",
  huggingFaceUrl: "https://huggingface.co/ck0x",
  twitterHandle: "@ck0xdev",
  socials: [
    { label: "GitHub", href: "https://github.com/ck0xdev" },
    { label: "Hugging Face", href: "https://huggingface.co/ck0x" },
    { label: "Ollama", href: "https://ollama.com/ck0x" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ck0xdev/" },
    { label: "X", href: "https://x.com/ck0xdev" },
  ],
} as const;

export const ROLES = ["Web Developer", "Web Designer", "Video Editor"] as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Work", href: "#work", id: "work" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const WORK_ITEMS: WorkItem[] = [
  {
    index: "01",
    title: "Studio Plexus",
    url: "https://studio-plexus.ck0x.me/",
    domain: "studio-plexus.ck0x.me",
    image: "/images/Studio_plexus.png",
    alt: "Studio Plexus website homepage screenshot",
    description:
      "Web venture being built by Chintan Kukadiya (ck0xDev) and team.",
    width: 1917,
    height: 923,
  },
  {
    index: "02",
    title: "Socio Theory Lab",
    url: "https://www.sociotheorylab.com/in",
    domain: "sociotheorylab.com",
    image: "/images/socio_theory_lab.png",
    alt: "Socio Theory Lab website screenshot",
    description:
      "Live web project showcased in Chintan Kukadiya's selected portfolio.",
    width: 1917,
    height: 923,
  },
  {
    index: "03",
    title: "Antaraa The Retreat",
    url: "https://www.antaraatheretreat.com/",
    domain: "antaraatheretreat.com",
    image: "/images/antaraa.png",
    alt: "Antaraa The Retreat website screenshot",
    description:
      "Live hospitality web project showcased in Chintan Kukadiya's selected portfolio.",
    width: 1917,
    height: 915,
  },
];

export const FOOTER_WORK_LINKS = [
  { label: "Studio Plexus", href: "https://studio-plexus.ck0x.me/" },
  { label: "Socio Theory Lab", href: "https://www.sociotheorylab.com/in" },
  { label: "Antaraa The Retreat", href: "https://www.antaraatheretreat.com/" },
  { label: "CPU Language Models", href: "https://ollama.com/ck0x" },
] as const;

export const TIMELINE_CLIPS: TimelineClip[] = [
  {
    id: "studio-x",
    track: "Work",
    shortTitle: "Studio X",
    title: "Studio X",
    subtitle: "Wedding Video Editor",
    period: "Currently Working",
    dateTimeStart: "2026",
    description:
      "Working as a wedding video editor in Surat, shaping visual stories through thoughtful pacing, clean edits, and attention to detail. Balancing this role alongside freelance web development, design, and building Studio Plexus.",
    leftPct: 79,
    widthPct: 19,
    current: true,
  },
  {
    id: "sughosh",
    track: "Work",
    shortTitle: "Sughosh Technolab",
    title: "Sughosh Technolab",
    subtitle: "Frontend Developer Intern",
    period: "Dec 2025 – May 2026",
    dateTimeStart: "2025-12",
    dateTimeEnd: "2026-05",
    description:
      "Completed a six-month internship developing responsive web pages with HTML, CSS, and JavaScript. Collaborated on UI implementation and bug fixing, practiced team workflows with Git and GitHub, and focused on improving responsiveness and user experience.",
    leftPct: 55,
    widthPct: 22,
  },
  {
    id: "harikrushna",
    track: "Study",
    shortTitle: "Harikrushna Vidhyalaya",
    title: "Harikrushna Vidhyalaya",
    subtitle: "Higher Secondary Education",
    period: "2022 – 2023",
    dateTimeStart: "2022",
    dateTimeEnd: "2023",
    description:
      "Completed Higher Secondary Education at Harikrushna Vidhyalaya in Surat, Gujarat. Built the academic grounding that led straight into computer applications and creative digital work.",
    leftPct: 2,
    widthPct: 22,
  },
  {
    id: "vnsgu",
    track: "Study",
    shortTitle: "VNSGU · BCA",
    title: "Veer Narmad South Gujarat University (VNSGU)",
    subtitle: "Bachelor of Computer Applications (BCA) · CGPA 6.56/10",
    period: "2023 – 2026",
    dateTimeStart: "2023",
    dateTimeEnd: "2026",
    description:
      "Earned a Bachelor of Computer Applications (BCA) from Veer Narmad South Gujarat University with a final CGPA of 6.56/10. Developed a strong practical foundation in web development, software fundamentals, and problem-solving from the ground up.",
    leftPct: 26,
    widthPct: 52,
  },
];

export const RULER_YEARS = [
  "2022",
  "2023",
  "2024",
  "2025",
  "2026",
  "Now",
] as const;
