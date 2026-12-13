import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Blocks, Cloud, Code2, Eye, Search, ShieldCheck, Workflow } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const videos = {
  hero: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_083515_290e5a10-0b95-41af-a5e2-32b6389baa4d.mp4",
};

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><";
const randomCharacter = () => characters[Math.floor(Math.random() * characters.length)];

function ScrambleIn({ text, delay, triggered }: { text: string; delay: number; triggered: boolean }) {
  const [output, setOutput] = useState("\u00a0");

  useEffect(() => {
    if (!triggered) return;
    let cursor = 0;
    let interval: ReturnType<typeof setInterval> | undefined;
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        const revealed = Math.floor(cursor);
        setOutput([...text].map((char, index) => char === " " ? " " : index < revealed ? char : index < revealed + 3 ? randomCharacter() : " ").join(""));
        cursor += 0.5;
        if (cursor > text.length + 1) { if (interval) clearInterval(interval); setOutput(text); }
      }, 25);
    }, delay);
    return () => { clearTimeout(timeout); if (interval) clearInterval(interval); };
  }, [delay, text, triggered]);

  return <span aria-label={text}>{triggered ? output : "\u00a0"}</span>;
}

function ScrambleText({ text, isHovered, className = "" }: { text: string; isHovered: boolean; className?: string }) {
  const [output, setOutput] = useState(text);
  useEffect(() => {
    if (!isHovered) return;
    let frame = 0;
    const interval = setInterval(() => {
      const revealed = Math.floor(frame / 4);
      setOutput([...text].map((char, index) => char === " " ? " " : index < revealed ? char : randomCharacter()).join(""));
      frame += 1;
      if (revealed >= text.length) { clearInterval(interval); setOutput(text); }
    }, 25);
    return () => clearInterval(interval);
  }, [isHovered, text]);
  return <span className={className}>{isHovered ? output : text}</span>;
}

function SquashHamburger({ open }: { open: boolean }) {
  const transition = { type: "spring" as const, stiffness: 300, damping: 20 };
  return <span className="relative block h-[10px] w-[15px] sm:h-3 sm:w-[18px]" aria-hidden="true"><motion.span className="absolute left-0 top-0 block h-[1.2px] w-full bg-white sm:h-[1.5px]" animate={open ? { rotate: 45, y: 4.4 } : { rotate: 0, y: 0 }} transition={transition} /><motion.span className="absolute left-0 top-1/2 block h-[1.2px] w-full -translate-y-1/2 bg-white sm:h-[1.5px]" animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }} transition={transition} /><motion.span className="absolute bottom-0 left-0 block h-[1.2px] w-full bg-white sm:h-[1.5px]" animate={open ? { rotate: -45, y: -4.4 } : { rotate: 0, y: 0 }} transition={transition} /></span>;
}

function HoverLabel({ children }: { children: string }) {
  const [hovered, setHovered] = useState(false);
  return <span onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}><ScrambleText text={children} isHovered={hovered} /></span>;
}

function DownloadButton() {
  const [hovered, setHovered] = useState(false);
  return <motion.a href="https://golden-desert-2ad.notion.site/244ef8bc0fc080858704e48047818273?pvs=74" target="_blank" rel="noreferrer" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} className="ml-2 flex h-9 shrink-0 items-center rounded-full bg-white px-3.5 text-[12px] text-black sm:h-12 sm:px-6 sm:text-[14px]" whileHover={{ scale: 1.03, backgroundColor: "#e2e2e6" }} whileTap={{ scale: 0.97 }}><ScrambleText text="View Profile" isHovered={hovered} /></motion.a>;
}

function Navbar({ visible }: { visible: boolean }) {
  const [open, setOpen] = useState(false);
  const spring = { type: "spring" as const, stiffness: 350, damping: 28 };
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };
  return <motion.nav aria-label="Primary navigation" className="fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-between px-4 sm:px-6 md:px-8" animate={{ opacity: visible ? 1 : 0 }} initial={{ opacity: 0 }} transition={{ duration: 0.8 }}>
    <div className="hidden items-center gap-2 sm:flex">
      <motion.a href="#top" className={`${open ? "hidden md:flex" : "flex"} h-12 items-center rounded-[14px] bg-white/15 px-5 text-white backdrop-blur-md`} whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,.22)" }} whileTap={{ scale: 0.98 }}><span className="text-[15px] font-bold tracking-tight">WONJE CHA</span></motion.a>
      <motion.div className="flex h-12 items-center overflow-hidden rounded-[14px] bg-white/15 backdrop-blur-md" animate={{ width: open ? 290 : 48 }} transition={spring}><button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)} className={`grid shrink-0 place-items-center ${open ? "ml-1.5 h-9 w-9 rounded-[11px] bg-white/10 hover:bg-white/20" : "h-12 w-12 rounded-[14px]"}`}><SquashHamburger open={open} /></button>{open && <motion.div className="ml-5 flex items-center gap-7 whitespace-nowrap text-[16px] text-white/85" initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }}><button onClick={() => scrollTo("about")}><HoverLabel>About</HoverLabel></button><button onClick={() => scrollTo("projects")}><HoverLabel>Projects</HoverLabel></button></motion.div>}</motion.div>
    </div>
    <div className="flex w-full items-center gap-2 sm:hidden">
      <motion.a href="#top" className="flex h-9 shrink-0 items-center overflow-hidden rounded-[10px] bg-white/15 text-[12px] font-bold backdrop-blur-md" animate={{ width: open ? 0 : 108, paddingLeft: open ? 0 : 14, paddingRight: open ? 0 : 14, opacity: open ? 0 : 1 }} transition={spring}><span>WONJE CHA</span></motion.a>
      <motion.div className="flex h-9 items-center overflow-hidden rounded-[10px] bg-white/15 backdrop-blur-md" animate={{ flexGrow: open ? 1 : 0, width: open ? "100%" : 36 }} transition={spring}><button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)} className="grid h-9 w-9 shrink-0 place-items-center"><SquashHamburger open={open} /></button>{open && <motion.div className="flex flex-1 items-center justify-evenly whitespace-nowrap text-[13px] text-white/85" initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }}><button onClick={() => scrollTo("about")}>About</button><button onClick={() => scrollTo("projects")}>Projects</button></motion.div>}</motion.div>
    </div>
    <DownloadButton />
  </motion.nav>;
}

function Hero({ entranceComplete, onReady }: { entranceComplete: boolean; onReady: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTime = useRef(0);
  const seeking = useRef(false);
  const lastX = useRef<number | null>(null);
  const seek = useCallback(() => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || seeking.current || Math.abs(video.currentTime - targetTime.current) < 0.01) return;
    seeking.current = true;
    video.currentTime = targetTime.current;
  }, []);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const loaded = () => { video.pause(); video.currentTime = 0; targetTime.current = 0; };
    const seeked = () => { seeking.current = false; seek(); };
    video.addEventListener("loadedmetadata", loaded); video.addEventListener("seeked", seeked);
    return () => { video.removeEventListener("loadedmetadata", loaded); video.removeEventListener("seeked", seeked); };
  }, [seek]);
  const scrub = (event: React.MouseEvent<HTMLElement>) => {
    const video = videoRef.current;
    if (!entranceComplete || !video || !Number.isFinite(video.duration)) return;
    if (lastX.current === null) { lastX.current = event.clientX; return; }
    const delta = event.clientX - lastX.current;
    lastX.current = event.clientX;
    targetTime.current = Math.min(video.duration, Math.max(0, targetTime.current + (delta / window.innerWidth) * video.duration * 1.6));
    seek();
  };
  return <section id="top" onMouseMove={scrub} onMouseLeave={() => { lastX.current = null; }} className="relative flex h-screen h-[100dvh] min-h-[620px] flex-col overflow-hidden px-4 pb-8 pt-20 sm:px-6 sm:pb-12 sm:pt-24 md:px-8">
    <video ref={videoRef} onLoadedData={onReady} onError={onReady} aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" src={videos.hero} muted playsInline preload="auto" />
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:24px_24px] opacity-[.05]" />
    <div className="watermark pointer-events-none absolute left-1/2 top-[calc(50%+50px)] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[clamp(120px,30vw,521px)] uppercase tracking-[-4px]">Breakpack</div>
    <Navbar visible={entranceComplete} /><div className="flex-1" />
    <motion.div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between" animate={{ opacity: entranceComplete ? 1 : 0 }} initial={{ opacity: 0 }} transition={{ duration: 1 }}><div className="flex flex-col gap-4"><h1 className="whitespace-nowrap text-[clamp(40px,10vw,100px)] font-normal leading-[.95] tracking-[-.03em] text-white"><ScrambleIn text="Full Stack" delay={200} triggered={entranceComplete} /><br /><ScrambleIn text="Security" delay={500} triggered={entranceComplete} /></h1><motion.p className="max-w-sm text-[13px] leading-relaxed text-white/60 sm:text-[15px]" initial={{ y: 25, opacity: 0 }} animate={entranceComplete ? { y: 0, opacity: 1 } : {}} transition={{ duration: 0.9, delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }}>I&apos;m Cha Won Je, a full-stack developer interested in cloud and security. I build practical web services and the infrastructure that keeps them reliable.</motion.p></div><h1 className="whitespace-nowrap text-left text-[clamp(40px,10vw,100px)] font-normal leading-[.95] tracking-[-.03em] text-white md:text-right"><ScrambleIn text="CHA WON JE" delay={700} triggered={entranceComplete} /></h1></motion.div>
  </section>;
}

const profileUrl = "https://golden-desert-2ad.notion.site/244ef8bc0fc080858704e48047818273?pvs=74";
const reveal = { initial: { opacity: 0, y: 26 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: 0.75, ease: [0.215, 0.61, 0.355, 1] as [number, number, number, number] } };

function SectionTag({ children }: { children: string }) {
  return <p className="mb-5 text-[11px] uppercase tracking-[.24em] text-fuchsia-300/70">● {children}</p>;
}

function SystemPanel() {
  return <motion.div {...reveal} className="system-panel p-5 sm:p-7">
    <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4"><div><p className="text-[10px] uppercase tracking-[.18em] text-white/35">System Blueprint</p><p className="mt-1 text-sm text-white/80">Full-stack development workspace</p></div><span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[10px] text-emerald-300">● HEALTHY</span></div>
    <div className="grid gap-3 sm:grid-cols-2"><div className="panel-inset sm:col-span-2"><div className="mb-4 flex items-center gap-2 text-xs text-white/50"><Code2 size={14} /> DEVELOPMENT STACK</div><div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{["React", "FastAPI", "Kubernetes", "Docker"].map((item) => <span key={item} className="tech-chip">{item}</span>)}</div></div><div className="panel-inset"><div className="mb-4 flex items-center gap-2 text-xs text-white/50"><ShieldCheck size={14} /> SECURITY PRACTICE</div><div className="space-y-2 text-xs text-white/65"><p className="flow-row"><span>Application</span><span className="text-fuchsia-300">Reviewed</span></p><p className="flow-row"><span>Runtime</span><span className="text-fuchsia-300">Monitored</span></p><p className="flow-row"><span>Delivery</span><span className="text-fuchsia-300">Hardened</span></p></div></div><div className="panel-inset"><div className="mb-4 flex items-center gap-2 text-xs text-white/50"><Workflow size={14} /> DELIVERY FLOW</div><div className="flex items-center gap-2 text-[10px] text-white/55"><span className="node">Build</span><span>→</span><span className="node">Secure</span><span>→</span><span className="node">Deploy</span></div></div></div>
  </motion.div>;
}

function AboutSystemSection() {
  return <section id="about" className="portfolio-section grid-bg"><div className="section-shell grid items-center gap-14 lg:grid-cols-[.8fr_1.2fr]"><motion.div {...reveal}><SectionTag>System Overview</SectionTag><h2 className="section-heading">Products, security, and infrastructure — connected end to end.</h2><p className="section-copy">I&apos;m Cha Won Je, a full-stack developer who builds web products across frontend and backend, applies security thinking throughout development, and continues exploring cloud infrastructure.</p><div className="mt-8 flex flex-wrap gap-3"><a href={profileUrl} target="_blank" rel="noreferrer" className="primary-link">View full profile <ArrowUpRight size={15} /></a><a href="#focus" className="secondary-link">Explore focus</a></div></motion.div><SystemPanel /></div></section>;
}

const expertise = [
  { number: "01", label: "PRODUCT", title: "Full-stack development", text: "Web products built from responsive React interfaces to FastAPI services, with clear data flows and maintainable boundaries.", icon: Code2 },
  { number: "02", label: "SECURITY", title: "Secure development", text: "Security considered across application behavior, runtime exposure, logging, and the way services are delivered and operated.", icon: ShieldCheck },
  { number: "03", label: "INFRASTRUCTURE", title: "Cloud & deployment", text: "Container-based environments and deployment workflows explored with Kubernetes, Docker, observability, and automation.", icon: Cloud },
];

function FocusSection() {
  return <section id="focus" className="portfolio-section"><div className="section-shell grid gap-14 lg:grid-cols-[.75fr_1.25fr]"><motion.div {...reveal} className="lg:sticky lg:top-28 lg:self-start"><SectionTag>What I Build</SectionTag><h2 className="section-heading">Build clearly. Secure deliberately.</h2><p className="section-copy">My work connects product development, security, and deployment. I focus on systems that are useful to people, understandable to teams, and dependable in operation.</p></motion.div><div className="space-y-3">{expertise.map(({ number, label, title, text, icon: Icon }, index) => <motion.article key={title} {...reveal} transition={{ ...reveal.transition, delay: index * 0.08 }} className="system-panel group p-5 sm:p-7"><div className="grid gap-5 sm:grid-cols-[64px_1fr_auto]"><span className="text-xs text-white/25">{number}</span><div><p className="mb-2 text-[10px] tracking-[.18em] text-fuchsia-300/65">{label}</p><h3 className="text-xl tracking-[-.03em] sm:text-2xl">{title}</h3><p className="mt-3 max-w-xl text-sm leading-7 text-white/45">{text}</p></div><div className="grid h-11 w-11 place-items-center rounded-xl border border-fuchsia-300/15 bg-fuchsia-400/5 text-fuchsia-200 transition group-hover:bg-fuchsia-400/10"><Icon size={18} /></div></div></motion.article>)}</div></div></section>;
}

const skillGroups = [
  ["Frontend", ["React", "JavaScript"]],
  ["Backend", ["FastAPI", "Python", "Java", "C"]],
  ["Cloud & Infra", ["Kubernetes", "Docker", "Linux", "Kafka", "CI/CD"]],
  ["Security", ["MITRE ATT&CK", "XSS", "Cryptography", "Runtime Security", "SBOM"]],
  ["Tools", ["Git", "Grafana", "ELK"]],
] as const;
function MetricsStrip() {
  return <section id="metrics" className="px-4 py-5 sm:px-6 md:px-8"><div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#100918]/85">{skillGroups.map(([group, skills], index) => <motion.div key={group} {...reveal} transition={{ ...reveal.transition, delay: index * 0.04 }} className="grid gap-3 border-b border-white/10 px-4 py-3 last:border-b-0 sm:grid-cols-[150px_1fr] sm:items-center sm:px-5"><p className="text-[10px] uppercase tracking-[.16em] text-fuchsia-300/60">{group}</p><div className="flex flex-wrap gap-1.5">{skills.map((skill) => <span key={skill} className="rounded-md border border-white/10 bg-white/[.025] px-2.5 py-1 text-[10px] text-white/55 sm:text-[11px]">{skill}</span>)}</div></motion.div>)}</div></section>;
}

const layers = [
  ["01", "Product interface", "Responsive experiences that turn technical workflows into clear user actions."],
  ["02", "Application & API", "Backend services with explicit data flows, validation, and maintainable boundaries."],
  ["03", "Security practice", "Security checks applied throughout implementation, delivery, and operation."],
  ["04", "Cloud & runtime", "Containerized services that can be deployed, observed, and improved."],
];
function LayersSection() {
  return <section className="portfolio-section grid-bg"><div className="section-shell"><motion.div {...reveal} className="mb-12 grid gap-7 lg:grid-cols-2"><div><SectionTag>One Engineering System</SectionTag><h2 className="section-heading">Different layers. Shared responsibility.</h2></div><p className="section-copy lg:pt-9">A dependable product is shaped by its interface, backend, security, and runtime together. Each layer should make the next one easier to understand.</p></motion.div><div className="grid gap-3 lg:grid-cols-[.55fr_1.45fr]"><div className="space-y-2">{layers.map(([number, title], index) => <motion.div key={title} {...reveal} transition={{ ...reveal.transition, delay: index * 0.05 }} className={`flex items-center justify-between rounded-xl border p-4 ${index === 0 ? "border-fuchsia-300/35 bg-fuchsia-400/10" : "border-white/8 bg-white/[.025]"}`}><span className="text-sm text-white/75">{title}</span><span className="text-[10px] text-white/25">{number}</span></motion.div>)}</div><motion.div {...reveal} className="system-panel flex min-h-[390px] flex-col justify-between p-6 sm:p-8"><div><div className="mb-8 flex items-center justify-between"><span className="text-[10px] tracking-[.2em] text-fuchsia-300/70">ACTIVE LAYER · 01 / 04</span><Code2 size={20} className="text-fuchsia-200" /></div><h3 className="text-3xl tracking-[-.04em] sm:text-4xl">Product interface</h3><p className="mt-5 max-w-xl text-sm leading-7 text-white/45">Frontend experiences designed around real workflows, clear information hierarchy, responsive behavior, and a clean connection to backend services.</p></div><div className="grid gap-2 sm:grid-cols-3">{["Responsive UI", "Clear workflows", "Service integration"].map((item) => <div key={item} className="panel-inset text-xs text-white/60">{item}</div>)}</div></motion.div></div></div></section>;
}

const projects = [
  { year: "2025—2026", title: "Kubernetes Runtime SBOM Solution", role: "PM · Core · Backend · Infra", text: "Built runtime security visibility for Kubernetes by collecting workload events, connecting them to SBOM data, and detecting anomalous behavior.", tags: ["Kubernetes", "SBOM", "Runtime Security"] },
  { year: "2025", title: "Cloud Workload Protection Platform", role: "Frontend · Infra", text: "Designed the security dashboard for a CWPP, organizing workload risk and importing Grafana views for operational monitoring.", tags: ["CWPP", "Grafana", "Cloud Security"] },
  { year: "2025", title: "Wargame Deployment Infrastructure", role: "Solo · Backend · Frontend · Core", text: "Created a shared platform that generates deployment configuration and standardizes how security challenges are delivered to a Kubernetes cluster.", tags: ["Kubernetes", "Automation", "Full Stack"] },
];

function ProjectsSection() {
  return <section id="projects" className="portfolio-section"><div className="section-shell"><motion.div {...reveal} className="mb-12 grid gap-7 lg:grid-cols-2"><div><SectionTag>Recent Projects</SectionTag><h2 className="section-heading">Recent work, built across the stack.</h2></div><p className="section-copy lg:pt-9">Recent projects combining full-stack development, security engineering, and container-based infrastructure.</p></motion.div><div className="grid gap-3 md:grid-cols-3">{projects.map(({ year, title, role, text, tags }, index) => <motion.article key={title} {...reveal} transition={{ ...reveal.transition, delay: index * 0.07 }} className="system-panel flex min-h-[330px] flex-col p-6 sm:p-7"><div className="flex items-center justify-between text-[10px] uppercase tracking-[.16em]"><span className="text-fuchsia-300/65">0{index + 1}</span><span className="text-white/25">{year}</span></div><h3 className="mt-12 max-w-lg text-xl leading-tight tracking-[-.035em] sm:text-2xl">{title}</h3><p className="mt-3 text-[10px] uppercase tracking-[.14em] text-white/30">{role}</p><p className="mt-5 text-sm leading-7 text-white/45">{text}</p><div className="mt-auto flex flex-wrap gap-2 pt-8">{tags.map((tag) => <span key={tag} className="tech-chip">{tag}</span>)}</div></motion.article>)}</div><motion.div {...reveal} className="mt-8"><a href={profileUrl} target="_blank" rel="noreferrer" className="secondary-link">View all projects <ArrowUpRight size={14} /></a></motion.div></div></section>;
}

const audiences = [["Product", "Turn a technical need into a clear, useful web experience."], ["Security", "Consider risk and failure paths throughout the development process."], ["Operations", "Make services easier to deploy, observe, maintain, and improve."]];
function DisciplineSection() {
  return <section className="portfolio-section"><div className="section-shell"><motion.div {...reveal} className="mb-12 max-w-3xl"><SectionTag>How I Work</SectionTag><h2 className="section-heading">Different problems. Same discipline.</h2><p className="section-copy">The context changes. The standard for clarity, ownership, and production readiness does not.</p></motion.div><div className="grid gap-3 md:grid-cols-3">{audiences.map(([title, text], index) => <motion.article key={title} {...reveal} transition={{ ...reveal.transition, delay: index * 0.08 }} className="system-panel min-h-[250px] p-6"><span className="text-xs text-fuchsia-300/60">0{index + 1}</span><h3 className="mt-16 text-2xl tracking-[-.03em]">{title}</h3><p className="mt-4 text-sm leading-7 text-white/40">{text}</p></motion.article>)}</div></div></section>;
}

const process = [{ icon: Search, title: "Understand", text: "Map users, goals, and constraints." }, { icon: Blocks, title: "Design", text: "Shape flows and system boundaries." }, { icon: Code2, title: "Build", text: "Connect frontend and backend." }, { icon: ShieldCheck, title: "Secure", text: "Reduce attack and failure paths." }, { icon: Eye, title: "Operate", text: "Deploy, observe, and improve." }];
function ProcessSection() {
  return <section className="portfolio-section grid-bg"><div className="section-shell"><motion.div {...reveal} className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between"><div><SectionTag>Delivery Path</SectionTag><h2 className="section-heading">No black box. Clear stages.</h2></div><p className="max-w-md text-sm leading-7 text-white/40">Every stage leaves the system more understandable than it was before.</p></motion.div><div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">{process.map(({ icon: Icon, title, text }, index) => <motion.article key={title} {...reveal} transition={{ ...reveal.transition, delay: index * 0.06 }} className="system-panel p-5"><div className="flex items-center justify-between"><Icon size={17} className="text-fuchsia-200" /><span className="text-[10px] text-white/20">0{index + 1}</span></div><h3 className="mt-12 text-lg">{title}</h3><p className="mt-3 text-xs leading-6 text-white/35">{text}</p></motion.article>)}</div></div></section>;
}

function ContactSection() {
  return <><section className="px-4 py-20 sm:px-6 md:px-8"><motion.div {...reveal} className="contact-panel mx-auto max-w-7xl p-7 sm:p-10"><div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]"><div><SectionTag>Full Profile</SectionTag><h2 className="max-w-3xl text-[clamp(2rem,6vw,4.6rem)] leading-[.98] tracking-[-.055em]">See the experience behind the system.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-white/45">Detailed background, activities, and technical experience are organized in the Notion portfolio.</p></div><a href={profileUrl} target="_blank" rel="noreferrer" className="primary-link h-12">View full profile <ArrowUpRight size={16} /></a></div></motion.div></section><footer className="border-t border-white/8 px-6 py-10 md:px-8"><div className="mx-auto flex max-w-7xl flex-col gap-5 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between"><span>WONJE CHA · FULL-STACK DEVELOPER</span><span>Full Stack · Security · Cloud</span><span>© 2026 Cha Won Je</span></div></footer></>;
}

export default function Home() {
  const [mediaReady, setMediaReady] = useState(false);
  const [introPlayed, setIntroPlayed] = useState(false);
  const [entered, setEntered] = useState(false);
  const reducedMotion = useReducedMotion();
  const onReady = useCallback(() => setMediaReady(true), []);
  const dismissing = mediaReady && introPlayed;

  useEffect(() => {
    const minimum = setTimeout(() => setIntroPlayed(true), reducedMotion ? 0 : 1800);
    // A slow or unavailable video must not block access to the portfolio.
    const fallback = setTimeout(onReady, 8000);
    return () => { clearTimeout(minimum); clearTimeout(fallback); };
  }, [onReady, reducedMotion]);

  useEffect(() => {
    if (entered) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [entered]);

  return <>
    {!entered && <div className="intro-screen" role="status" aria-label="Loading portfolio">
      <motion.div initial={{ opacity: 1, filter: "blur(0px)" }}
        animate={dismissing ? { opacity: 0, filter: reducedMotion ? "blur(0px)" : "blur(22px)" } : { opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: reducedMotion ? 0 : 0.9, ease: "easeInOut" }}
        onAnimationComplete={() => { if (dismissing) setEntered(true); }}>
        <span className="intro-word" data-text="breakpack" aria-hidden="true">breakpack</span>
      </motion.div>
    </div>}
    <main className="bg-[#060308] text-white" style={{ fontFamily: '"Space Mono", monospace', visibility: entered ? "visible" : "hidden" }} aria-hidden={!entered}><img src="https://png.pngtree.com/png-vector/20241010/ourmid/pngtree-cute-ghost-character-illustration-on-transparent-background-png-image_14031718.png" alt="" style={{ position: "fixed", bottom: "24px", left: "24px", width: "36px", zIndex: 50, pointerEvents: "none" }} /><Hero entranceComplete={entered} onReady={onReady} /><AboutSystemSection /><FocusSection /><MetricsStrip /><LayersSection /><ProjectsSection /><DisciplineSection /><ProcessSection /><ContactSection /></main></>;
}
