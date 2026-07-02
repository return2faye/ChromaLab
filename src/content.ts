import {
  Atom,
  Braces,
  Cpu,
  DatabaseZap,
  FlaskConical,
  Github,
  Globe2,
  Mail,
  Palette,
  Radar,
  Rocket,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  id: string;
  label: string;
};

export type Project = {
  name: string;
  status: string;
  description: string;
  tags: string[];
};

export type StackItem = {
  name: string;
  detail: string;
  icon: LucideIcon;
};

export type Experiment = {
  name: string;
  signal: string;
  description: string;
  icon: LucideIcon;
};

export type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
};

export const navItems: NavItem[] = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "stack", label: "Tech Stack" },
  { id: "experiments", label: "Experiments" },
  { id: "contact", label: "Contact" },
];

export const projects: Project[] = [
  {
    name: "Signal Deck",
    status: "Live system",
    description:
      "A compact command center for launch signals, decision pressure, and release readiness.",
    tags: ["React", "Analytics", "Motion"],
  },
  {
    name: "Nebula Notes",
    status: "Private beta",
    description:
      "A spatial notebook that turns rough research into linked clusters, briefs, and next actions.",
    tags: ["TypeScript", "Canvas", "AI UX"],
  },
  {
    name: "Launchline",
    status: "Prototype",
    description:
      "A launch timeline with risk telemetry, owner handoffs, and narrative snapshots.",
    tags: ["SaaS", "Dashboards", "Systems"],
  },
];

export const stack: StackItem[] = [
  { name: "React", detail: "Windowed UI primitives", icon: Atom },
  { name: "TypeScript", detail: "Typed product logic", icon: Braces },
  { name: "Tailwind", detail: "Interface tokens", icon: Palette },
  { name: "Framer Motion", detail: "Quiet state changes", icon: Sparkles },
  { name: "Vite", detail: "Fast local loops", icon: Rocket },
  { name: "Data Design", detail: "Signal-rich panels", icon: DatabaseZap },
];

export const experiments: Experiment[] = [
  {
    name: "Ambient Command Palette",
    signal: "74%",
    description: "Launcher patterns that surface intent before navigation becomes necessary.",
    icon: TerminalSquare,
  },
  {
    name: "Interface Telemetry",
    signal: "91%",
    description: "Small readouts that expose system health without stealing attention.",
    icon: Radar,
  },
  {
    name: "Trust Surfaces",
    signal: "68%",
    description: "Permission and privacy states for irreversible actions and sensitive data.",
    icon: ShieldCheck,
  },
  {
    name: "Creative Automation",
    signal: "83%",
    description: "Utilities that compress repeatable design and engineering rituals.",
    icon: FlaskConical,
  },
];

export const contactLinks: ContactLink[] = [
  { label: "Email", value: "hello@c-os.dev", href: "mailto:hello@c-os.dev", icon: Mail },
  { label: "GitHub", value: "github.com/c-os", href: "https://github.com", icon: Github },
  { label: "Web", value: "c-os.dev", href: "https://vercel.com", icon: Globe2 },
  { label: "Console", value: "open to collaborations", href: "#projects", icon: Cpu },
];
