import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  BatteryCharging,
  CalendarDays,
  CircleDot,
  Command,
  Cpu,
  Fingerprint,
  FolderKanban,
  Layers3,
  Lock,
  Menu,
  MonitorDot,
  Search,
  Wifi,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  contactLinks,
  experiments,
  navItems,
  projects,
  stack,
  type NavItem,
} from "./content";

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

const revealTransition = { duration: 0.48, ease: [0.22, 1, 0.36, 1] };

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeWindow, setActiveWindow] = useState("projects");
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
    mass: 0.25,
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -64]);

  const activeNavLabel = useMemo(
    () => navItems.find((item) => item.id === activeWindow)?.label ?? "Projects",
    [activeWindow],
  );

  const handleNavClick = (item: NavItem) => {
    setActiveWindow(item.id);
    setMobileMenuOpen(false);
    document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#05070d] text-slate-100 selection:bg-teal-300 selection:text-slate-950">
      <motion.div
        aria-hidden="true"
        className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-gradient-to-r from-teal-300 via-sky-300 to-fuchsia-300"
        style={{ scaleX: smoothProgress }}
      />
      <div className="pointer-events-none fixed inset-0 bg-radial-console" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(5,7,13,0.8)_70%)]" />

      <header className="fixed left-0 right-0 top-3 z-40 px-3 sm:top-5 sm:px-6">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-[20px] border border-white/10 bg-slate-950/78 px-3 py-2 shadow-panel backdrop-blur-2xl sm:px-4">
          <a href="#top" className="flex items-center gap-3 rounded-xl px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-teal-300">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-teal-300/30 bg-teal-300/10 text-teal-200 shadow-glow">
              <Command className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold tracking-normal">C OS</span>
              <span className="block text-[11px] text-slate-400">personal command layer</span>
            </span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`rounded-lg px-3 py-2 text-sm transition duration-200 ${
                  activeWindow === item.id
                    ? "bg-white/12 text-white"
                    : "text-slate-400 hover:bg-white/8 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300 sm:flex">
            <Wifi className="h-4 w-4 text-teal-200" />
            <span>online</span>
            <BatteryCharging className="h-4 w-4 text-lime-200" />
            <span>98%</span>
          </div>

          <button
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-200 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-2 grid max-w-7xl gap-1 rounded-[18px] border border-white/10 bg-slate-950/92 p-2 shadow-panel backdrop-blur-2xl lg:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className="rounded-lg px-3 py-3 text-left text-sm text-slate-200 hover:bg-white/10"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </header>

      <main id="top" className="relative z-10">
        <section className="min-h-screen px-4 pb-16 pt-28 sm:px-6 lg:px-8">
          <motion.div
            className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[0.76fr_1.24fr]"
            style={{ y: heroY }}
          >
            <motion.div
              initial={{ opacity: 0.92, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={revealTransition}
              className="flex min-h-[540px] flex-col justify-between rounded-[22px] border border-white/10 bg-slate-950/76 p-5 shadow-panel backdrop-blur-2xl sm:p-7 lg:self-start"
            >
              <div>
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/8 px-3 py-1.5 text-[11px] text-teal-100">
                    <CircleDot className="h-3.5 w-3.5 fill-teal-200 text-teal-200" />
                    Build 07.02 / deploy-ready
                  </div>
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-rose-400" />
                    <span className="h-3 w-3 rounded-full bg-amber-300" />
                    <span className="h-3 w-3 rounded-full bg-teal-300" />
                  </div>
                </div>

                <p className="mb-4 font-mono text-[11px] uppercase text-slate-500">
                  /Users/c-os/showcase
                </p>
                <h1 className="max-w-xl text-5xl font-semibold tracking-normal text-white sm:text-6xl lg:text-[4.35rem] lg:leading-[0.94]">
                  C OS
                </h1>
                <p className="mt-5 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                  A personal operating system for shipping interfaces, systems, experiments, and
                  product stories with a clear signal path.
                </p>
              </div>

              <div className="grid gap-3 border-y border-white/10 py-5 sm:grid-cols-3">
                {[
                  ["focus", "frontend systems"],
                  ["mode", "ship / refine"],
                  ["latency", "24ms target"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div className="font-mono text-[10px] uppercase text-slate-500">{label}</div>
                    <div className="mt-1 text-sm font-medium text-slate-200">{value}</div>
                  </div>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href="#projects"
                  className="group flex items-center justify-between rounded-xl bg-teal-200 px-4 py-4 text-sm font-semibold text-slate-950 transition duration-200 hover:bg-white focus:outline-none focus:ring-2 focus:ring-teal-200"
                >
                  Open workspace
                  <ArrowUpRight className="h-4 w-4 transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#contact"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/6 px-4 py-4 text-sm font-semibold text-slate-100 transition duration-200 hover:bg-white/12 focus:outline-none focus:ring-2 focus:ring-sky-300"
                >
                  Contact console
                  <Fingerprint className="h-4 w-4 text-sky-200" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0.92, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...revealTransition, delay: 0.08 }}
              className="grid min-h-[540px] gap-3 rounded-[22px] border border-white/10 bg-white/[0.04] p-3 shadow-panel backdrop-blur-2xl sm:p-4 lg:grid-cols-[1fr_310px]"
            >
              <div className="overflow-hidden rounded-[18px] border border-white/10 bg-slate-950/82">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <MonitorDot className="h-5 w-5 text-teal-200" />
                    <span className="text-sm font-medium text-white">Workspace: {activeNavLabel}</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
                    <Search className="h-3.5 w-3.5" />
                    Command + K
                  </div>
                </div>

                <div className="grid gap-3 p-3 sm:grid-cols-2 sm:p-4">
                  {projects.map((project, index) => (
                    <motion.article
                      key={project.name}
                      initial={{ opacity: 0.72, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...revealTransition, delay: 0.16 + index * 0.05 }}
                      className={`group rounded-[18px] border border-white/10 bg-white/[0.052] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-teal-300/30 hover:bg-white/[0.075] ${
                        index === 0 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <div className="mb-5 flex items-start justify-between gap-3">
                        <div>
                          <p className="font-mono text-[10px] uppercase text-teal-100">{project.status}</p>
                          <h2 className="mt-2 text-[1.35rem] font-semibold leading-tight text-white">{project.name}</h2>
                        </div>
                        <FolderKanban className="h-5 w-5 text-slate-400 transition group-hover:text-teal-200" />
                      </div>
                      <p className="min-h-16 text-sm leading-6 text-slate-300">{project.description}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-slate-900 px-3 py-1 text-xs text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>

              <aside className="grid gap-4">
                <SystemPanel title="Now Running" icon={<Cpu className="h-4 w-4" />}>
                  <div className="space-y-4">
                    {["Interface Design", "Frontend Systems", "Creative Tools"].map((label, index) => (
                      <div key={label}>
                        <div className="mb-2 flex justify-between text-xs text-slate-400">
                          <span>{label}</span>
                          <span>{86 - index * 9}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-white/8">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${86 - index * 9}%` }}
                            transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                            className="h-full rounded-full bg-gradient-to-r from-teal-300 to-sky-300"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </SystemPanel>

                <SystemPanel title="Dock" icon={<Layers3 className="h-4 w-4" />}>
                  <div className="grid grid-cols-5 gap-2">
                    {navItems.map((item) => (
                      <button
                        key={item.id}
                        aria-label={item.label}
                        onClick={() => handleNavClick(item)}
                        className={`grid aspect-square place-items-center rounded-xl border transition duration-200 ${
                          activeWindow === item.id
                            ? "border-teal-300/40 bg-teal-300/14 text-teal-100"
                            : "border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <span className="text-xs font-semibold">{item.label.slice(0, 2)}</span>
                      </button>
                    ))}
                  </div>
                </SystemPanel>

                <SystemPanel title="Calendar" icon={<CalendarDays className="h-4 w-4" />}>
                  <p className="text-sm leading-6 text-slate-300">
                    Focus block reserved for prototyping, interface review, and release cleanup.
                  </p>
                </SystemPanel>
              </aside>
            </motion.div>
          </motion.div>
        </section>

        <Section id="projects" eyebrow="01 / Projects" title="Selected work with operating context.">
          <div className="grid gap-4 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.article
                key={project.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                transition={{ ...revealTransition, delay: index * 0.05 }}
                className="rounded-[18px] border border-white/10 bg-slate-950/70 p-6 shadow-panel transition duration-200 hover:-translate-y-0.5 hover:border-teal-300/30"
              >
                <p className="font-mono text-[10px] uppercase text-teal-100">{project.status}</p>
                <h3 className="mt-3 text-[1.45rem] font-semibold leading-tight text-white">{project.name}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-300">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 bg-white/[0.07] px-3 py-1 text-xs text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section id="about" eyebrow="02 / About" title="A personal OS for making sharper product surfaces.">
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[18px] border border-white/10 bg-slate-950/70 p-6 shadow-panel">
              <p className="text-base leading-8 text-slate-300 sm:text-lg">
                C OS frames personal work as an operating environment: projects stay visible,
                experiments run as background processes, and every interface earns its place through
                clarity, restraint, and speed.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["12+", "systems shipped"],
                ["5", "active tracks"],
                ["24ms", "interaction target"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-[18px] border border-white/10 bg-white/[0.052] p-6">
                  <div className="text-3xl font-semibold text-white">{value}</div>
                  <div className="mt-2 text-sm text-slate-400">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="stack" eyebrow="03 / Tech Stack" title="A compact stack for expressive interfaces.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stack.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.name}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ ...revealTransition, delay: index * 0.035 }}
                  className="rounded-[18px] border border-white/10 bg-slate-950/70 p-5 transition duration-200 hover:border-sky-300/30 hover:bg-white/[0.07]"
                >
                  <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-sky-300/10 text-sky-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                  <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </Section>

        <Section id="experiments" eyebrow="04 / Experiments" title="Background processes worth keeping alive.">
          <div className="grid gap-4 lg:grid-cols-4">
            {experiments.map((experiment) => {
              const Icon = experiment.icon;
              return (
                <div key={experiment.name} className="rounded-[18px] border border-white/10 bg-white/[0.052] p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-xl bg-fuchsia-300/10 text-fuchsia-100">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-teal-100">{experiment.signal}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{experiment.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{experiment.description}</p>
                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/8">
                    <div className="h-full rounded-full bg-gradient-to-r from-fuchsia-300 to-teal-200" style={{ width: experiment.signal }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        <Section id="contact" eyebrow="05 / Contact" title="Send a clean signal.">
          <div className="grid gap-5 lg:grid-cols-[1fr_0.75fr]">
            <div className="rounded-[18px] border border-white/10 bg-slate-950/75 p-6 shadow-panel">
              <div className="mb-6 flex items-center gap-3 text-sm text-slate-400">
                <Lock className="h-4 w-4 text-lime-200" />
                Clear brief, human response
              </div>
              <p className="max-w-3xl text-xl leading-9 text-white sm:text-2xl sm:leading-10">
                Bring a product surface, internal tool, or fuzzy interface problem. The best
                conversations start with constraints, not buzzwords.
              </p>
            </div>
            <div className="grid gap-3">
              {contactLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.055] p-4 transition duration-200 hover:border-teal-300/30 hover:bg-white/[0.09]"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-teal-300/10 text-teal-100">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm text-slate-400">{link.label}</span>
                        <span className="block truncate text-sm font-medium text-white">{link.value}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-teal-100" />
                  </a>
                );
              })}
            </div>
          </div>
        </Section>
      </main>

      <footer className="relative z-10 px-4 pb-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>C OS / personal showcase system</span>
          <span>Built with Vite, React, TypeScript, Tailwind, and Framer Motion.</span>
        </div>
      </footer>
    </div>
  );
}

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
};

function Section({ id, eyebrow, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-28 px-4 py-12 sm:px-6 lg:px-8 lg:py-[4.5rem]">
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={revealTransition}
          className="mb-7 max-w-3xl"
        >
          <p className="mb-3 font-mono text-[11px] uppercase text-teal-100">{eyebrow}</p>
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[2.85rem]">
            {title}
          </h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function SystemPanel({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-[18px] border border-white/10 bg-slate-950/78 p-4">
      <div className="mb-4 flex items-center justify-between text-sm font-medium text-white">
        <span>{title}</span>
        <span className="text-slate-400">{icon}</span>
      </div>
      {children}
    </div>
  );
}

export default App;
