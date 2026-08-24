import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, CircleCheck, Cloud, Code2, Cpu, Database, Globe2, Layers3, Linkedin, Mail, Menu, MonitorSmartphone, MoveUpRight, Package, Phone, Send, Sparkles, X, Zap } from "lucide-react";

type Service = {
  id: string;
  number: string;
  name: string;
  title: string;
  description: string;
  tags: string[];
  icon: typeof Code2;
};

const services: Service[] = [
  { id: "software", number: "01", name: "Custom software", title: "The right system for the way your business actually works.", description: "Purpose-built software for the messy, valuable parts of your operation. We turn handoffs, spreadsheets, and good ideas into a dependable digital product.", tags: ["Business systems", "Portals", "Workflow tools"], icon: Code2 },
  { id: "web", number: "02", name: "Web apps & SaaS", title: "From first clickable screen to a product people return to.", description: "We shape a clear product experience, then build the secure foundations that let it grow. Your customers get simple; your team gets powerful.", tags: ["MVP builds", "SaaS platforms", "Customer portals"], icon: Globe2 },
  { id: "ai", number: "03", name: "AI automation", title: "Give your team back the hours hidden in repeat work.", description: "Practical automation that fits your existing tools and your team's judgment. No theatre, just faster decisions and less manual work.", tags: ["AI workflows", "Integrations", "Assistants"], icon: Sparkles },
  { id: "mobile", number: "04", name: "Mobile products", title: "Useful, considered experiences in every pocket.", description: "Native-feeling mobile apps that keep your customers and field teams moving, connected, and confident wherever work happens.", tags: ["iOS & Android", "Field tools", "Companion apps"], icon: MonitorSmartphone },
  { id: "cloud", number: "05", name: "Cloud & platforms", title: "A calmer, stronger foundation for what comes next.", description: "Cloud products and infrastructure designed for clarity. We make the technical layer easier to operate, extend, and trust.", tags: ["Cloud products", "APIs", "Data foundations"], icon: Cloud },
];

const projects = [
  { name: "FuelSys Pro", type: "Operations platform", accent: "fuel", description: "A unified operations system for the fuel industry, bringing fleet, stock, sales, and team visibility into one focused workspace.", detail: "The kind of complex business environment that benefits from one source of truth — clear enough to use every day, robust enough to grow with the operation.", tags: ["Operations", "Dashboard", "Workflow"] },
  { name: "Signal Desk", type: "Customer intelligence", accent: "signal", description: "A focused workspace concept for teams that need to spot customer patterns early and act with confidence.", detail: "Designed around signal over noise: a considered interface for turning scattered customer conversations into the next useful action.", tags: ["Web app", "Insights", "Product design"] },
  { name: "Orbit Field", type: "Mobile companion", accent: "orbit", description: "A mobile-first product direction for distributed teams who need the right information while work is in motion.", detail: "A dependable mobile layer that keeps decisions close to the people making them, with just enough structure to stay out of the way.", tags: ["Mobile", "Field teams", "Cloud"] },
];

const processSteps = [
  { no: "01", title: "Make it clear", copy: "We listen for the real problem, map the moving parts, and give your idea a sharp shape everyone can see." },
  { no: "02", title: "Make it tangible", copy: "You get a working prototype early — something to click, challenge, and get excited about before the heavy lifting." },
  { no: "03", title: "Make it real", copy: "We build the foundations with care: accessible interfaces, reliable systems, and a product your team can own." },
  { no: "04", title: "Make it matter", copy: "After launch, we stay close to the signals and keep improving the parts that move your business forward." },
];

const technologies = ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS", "OpenAI", "React Native"];
const testimonials = [
  { quote: "The best technology partner is the one who can hold the complexity and still make the next step feel obvious.", name: "A product principle", role: "Cosmic Solutions" },
  { quote: "A good build is not just code shipped. It is a team with more clarity and a business with more room to move.", name: "How we work", role: "Cosmic Solutions" },
];

function Reveal({ children, className = "", delay = "" }: { children: ReactNode; className?: string; delay?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? "visible" : ""} ${delay} ${className}`}>{children}</div>;
}

function Logo() {
  return <a href="#top" className="footer-brand" data-testid="link-logo"><span className="footer-mark" aria-hidden="true" />cosmic solutions</a>;
}

function ProductDemo() {
  const bars = [43, 63, 54, 76, 68, 91, 72, 98, 82];
  return (
    <div className="demo-stage" data-testid="demo-product-stage">
      <div className="demo-window">
        <div className="demo-topbar"><div className="window-dots"><i /><i /><i /></div><span className="mono-font text-[8px] text-slate-400">fuelsyspro / overview</span><span className="flex items-center gap-1 text-[9px] font-bold text-emerald-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live</span></div>
        <div className="demo-content">
          <aside className="demo-sidebar"><strong>FuelSys Pro</strong><div className="demo-side-item active"><Layers3 size={11} /> Overview</div><div className="demo-side-item"><Package size={11} /> Inventory</div><div className="demo-side-item"><Database size={11} /> Sales</div><div className="demo-side-item"><Cpu size={11} /> Fleet</div><div className="demo-side-item"><Zap size={11} /> Automations</div></aside>
          <main className="demo-main"><h3>Good morning, team.</h3><p>Here is what is moving across your operation today.</p><div className="demo-kpis"><div className="demo-kpi"><span>Stock on hand</span><b>84,260 L</b><small>+8.4%</small></div><div className="demo-kpi"><span>Open deliveries</span><b>18</b><small>3 due soon</small></div><div className="demo-kpi"><span>Fleet status</span><b>92%</b><small>Healthy</small></div></div><div className="demo-chart"><div className="chart-head"><b>Volume movement</b><span>Last 9 weeks</span></div><div className="chart-bars">{bars.map((height, index) => <i key={index} className="chart-bar" style={{ height: `${height}%`, animationDelay: `${index * 70}ms` }} />)}</div></div><div className="demo-bottom"><div className="mini-panel"><h4>Recent activity</h4><div className="mini-row"><span>Station 04 refill</span><b>Complete</b></div><div className="mini-row"><span>PO-2408 approved</span><b>Today</b></div><div className="mini-row"><span>Truck LK-08</span><b>On route</b></div></div><div className="mini-panel"><h4>Operational health</h4><div className="health-ring" /><div className="mini-caption">All systems in rhythm</div></div></div></main>
        </div>
      </div>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [selected, setSelected] = useState<string[]>(["Custom software"]);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const toggleService = (name: string) => setSelected((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name]);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setError("Please add your name, email, and a little about the idea.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setStatus("error");
      setError("That email address needs a quick check.");
      return;
    }
    setStatus("success");
    setError("");
  };
  if (status === "success") {
    return <div className="contact-form" data-testid="status-contact-success"><CircleCheck size={30} className="mb-5 text-emerald-600" /><h3>We have your first signal.</h3><p className="form-subtitle mt-3">Thanks, {form.name.split(" ")[0]}. This is a frontend preview for now, but your enquiry is ready for the future API seam. We will use <b>{form.email}</b> to continue the conversation.</p><button type="button" className="button-dark mt-4" onClick={() => { setStatus("idle"); setForm({ name: "", email: "", company: "", message: "" }); }} data-testid="button-send-another">Send another enquiry <ArrowRight size={15} /></button></div>;
  }
  return <form className="contact-form" onSubmit={submit} noValidate data-testid="form-consultation"><h3>Bring us the messy version.</h3><p className="form-subtitle">Tell us what is on your mind. We will help you find the useful shape inside it.</p>{status === "error" && <div className="form-status error" role="alert" data-testid="status-contact-error"><X size={15} />{error}</div>}<div className="form-grid"><div className="field"><label htmlFor="name">Your name</label><input id="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="A real person" data-testid="input-contact-name" /></div><div className="field"><label htmlFor="email">Work email</label><input id="email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@company.com" data-testid="input-contact-email" /></div><div className="field"><label htmlFor="company">Company <span className="text-slate-400">(optional)</span></label><input id="company" value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} placeholder="Where the idea lives" data-testid="input-contact-company" /></div><div className="field"><label htmlFor="message">The idea</label><input id="message" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="What are you trying to make?" data-testid="input-contact-message" /></div></div><div className="service-select-label">What should we explore?</div><div className="service-pills">{services.slice(0, 5).map((service) => <button type="button" key={service.id} onClick={() => toggleService(service.name)} className={`service-pill ${selected.includes(service.name) ? "selected" : ""}`} data-testid={`button-service-${service.id}`}>{selected.includes(service.name) && <Check size={11} className="inline mr-1" />}{service.name}</button>)}</div><div className="form-bottom"><span className="form-note">Usually replies within one working day.<br />No hard sell. Just a useful first conversation.</span><button type="submit" className="button-dark" data-testid="button-submit-consultation">Start the conversation <Send size={14} /></button></div></form>;
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [serviceIndex, setServiceIndex] = useState(0);
  const [projectIndex, setProjectIndex] = useState(0);
  const activeService = services[serviceIndex];
  const activeProject = projects[projectIndex];
  const ActiveServiceIcon = activeService.icon;

  const goTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="cosmic-page" id="top">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#fbf8ef]/90 backdrop-blur-md">
        <div className="site-container flex h-[72px] items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation"><a href="#services" className="nav-link" data-testid="link-nav-services">What we build</a><a href="#work" className="nav-link" data-testid="link-nav-work">Selected work</a><a href="#process" className="nav-link" data-testid="link-nav-process">How we work</a></nav>
          <div className="hidden md:block"><button type="button" className="button-dark !min-h-[40px] !px-4 text-[11px]" onClick={() => goTo("contact")} data-testid="button-nav-contact">Start a conversation <ArrowUpRight size={14} /></button></div>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-slate-300 md:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close menu" : "Open menu"} data-testid="button-mobile-menu">{mobileOpen ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
        {mobileOpen && <nav className="site-container grid gap-1 pb-4 md:hidden" aria-label="Mobile navigation"><button onClick={() => goTo("services")} className="rounded-lg px-3 py-3 text-left text-sm font-bold" data-testid="link-mobile-services">What we build</button><button onClick={() => goTo("work")} className="rounded-lg px-3 py-3 text-left text-sm font-bold" data-testid="link-mobile-work">Selected work</button><button onClick={() => goTo("process")} className="rounded-lg px-3 py-3 text-left text-sm font-bold" data-testid="link-mobile-process">How we work</button><button onClick={() => goTo("contact")} className="button-primary mt-2" data-testid="button-mobile-contact">Start a conversation <ArrowUpRight size={15} /></button></nav>}
      </header>

      <section className="site-container hero-grid min-h-[calc(100dvh-72px)] py-16 lg:py-20" aria-labelledby="hero-title">
        <div><Reveal><div className="eyebrow">Digital partners for ambitious ideas</div><h1 id="hero-title" className="hero-title display-font mt-7">Complex idea.<br /><em>Clear product.</em><br />Real momentum.</h1><p className="mt-8 max-w-[510px] text-[15px] leading-7 text-slate-600">Cosmic Solutions turns the way your business thinks into software your team can use, your customers can love, and your next chapter can grow on.</p><div className="mt-9 flex flex-wrap items-center gap-5"><button type="button" className="button-primary" onClick={() => goTo("contact")} data-testid="button-hero-consultation">Talk through your idea <ArrowDownRight size={16} /></button><a href="#work" className="inline-flex items-center gap-2 text-[12px] font-extrabold text-slate-700 hover:text-[#2454e7]" data-testid="link-hero-work">See the work <ArrowRight size={15} /></a></div><div className="mt-14 flex items-center gap-3"><div className="flex -space-x-2"><span className="avatar border-2 border-[#fbf8ef] bg-[#f46c5e]">CS</span><span className="avatar border-2 border-[#fbf8ef] bg-[#2454e7]">LK</span><span className="avatar border-2 border-[#fbf8ef] bg-[#6ed7bc] text-slate-800">01</span></div><p className="text-[11px] leading-4 text-slate-500">Built in Sri Lanka.<br /><b className="text-slate-700">Ready for global collaboration.</b></p></div></Reveal></div>
        <Reveal delay="delay-2"><ProductDemo /></Reveal>
      </section>

      <section id="services" className="site-container section-pad" aria-labelledby="services-title"><div className="section-head"><div><Reveal><div className="eyebrow">Capabilities</div><h2 id="services-title" className="section-title display-font">One partner.<br /><span className="text-[#f46c5e]">Many ways</span> forward.</h2></Reveal></div><Reveal delay="delay-1"><p className="section-copy">You do not need another vendor to hand a brief to. You need a thinking partner who can move between the big picture and the last detail.</p></Reveal></div><div className="service-layout"><Reveal className="service-list" delay="delay-1">{services.map((service, index) => { const Icon = service.icon; return <button type="button" key={service.id} className={`service-row ${serviceIndex === index ? "selected" : ""}`} onClick={() => setServiceIndex(index)} data-testid={`button-service-tab-${service.id}`}><span className="service-index">{service.number}</span><span className="flex items-center gap-3"><Icon size={17} strokeWidth={1.8} /><span className="service-name">{service.name}</span></span><ArrowRight className="service-arrow" size={17} /></button>; })}</Reveal><Reveal delay="delay-2"><div className="service-detail" data-testid="panel-service-detail"><span className="detail-mark"><ActiveServiceIcon size={21} /></span><h3 className="display-font">{activeService.title}</h3><p>{activeService.description}</p><div className="service-tags">{activeService.tags.map((tag) => <span key={tag} className="service-tag">{tag}</span>)}</div></div></Reveal></div></section>

      <section id="work" className="case-section section-pad" aria-labelledby="work-title"><div className="site-container case-wrap"><Reveal><div className="case-intro"><div><div className="eyebrow">Selected work</div><h2 id="work-title" className="case-title display-font">A closer look at <mark>{activeProject.name}</mark>.</h2></div><div className="case-switcher"><button type="button" className={projectIndex === 0 ? "active" : ""} onClick={() => setProjectIndex((projectIndex + projects.length - 1) % projects.length)} aria-label="Previous project" data-testid="button-project-previous"><ChevronLeft size={17} /></button><button type="button" className={projectIndex === projects.length - 1 ? "active" : ""} onClick={() => setProjectIndex((projectIndex + 1) % projects.length)} aria-label="Next project" data-testid="button-project-next"><ChevronRight size={17} /></button></div></div></Reveal><div className="case-board"><Reveal delay="delay-1"><div className="case-note"><div className="mono-font text-[10px] uppercase tracking-[.12em] text-[#ffd342]">{activeProject.type}</div><p>{activeProject.description}</p><p className="mt-4 text-[13px] !leading-6 !text-[#b8c6f2]">{activeProject.detail}</p><dl><div><dt>Focus</dt><dd>{activeProject.tags[0]}</dd></div><div><dt>Role</dt><dd>Product partner</dd></div></dl><button type="button" className="button-primary mt-9 !min-h-[41px] !px-4 text-[11px]" onClick={() => goTo("contact")} data-testid="button-project-discuss">Discuss a similar build <ArrowUpRight size={14} /></button></div></Reveal><Reveal delay="delay-2"><div className={`fuel-screen ${activeProject.accent !== "fuel" ? "opacity-90" : ""}`} data-testid="card-project-preview"><div className="fuel-screen-top"><span><b>cosmic / product preview</b></span><span className="flex items-center gap-1">Built for clarity <i className="signal-dot ml-1" aria-hidden="true" /></span></div><div className="fuel-screen-body"><aside className="fuel-screen-side"><span>Overview</span><span>Workflows</span><span>Reports</span><span>Team</span></aside><div className="fuel-dashboard"><div className="fuel-dashboard-head"><h3>{activeProject.name}</h3><small>Monday, 08:42</small></div><div className="fuel-metric-grid"><div className="fuel-metric"><span>ACTIVE WORKFLOWS</span><b>24</b></div><div className="fuel-metric"><span>IN PROGRESS</span><b>08</b></div><div className="fuel-metric"><span>TEAM PULSE</span><b>Good</b></div></div><div className="fuel-graph"><span className="fuel-graph-label">Signal over time</span><svg className="fuel-line" viewBox="0 0 500 90" preserveAspectRatio="none" aria-label="Product trend visual"><path d={projectIndex === 0 ? "M0 74 C65 68 78 76 120 52 S188 65 220 42 S280 62 325 36 S390 51 440 24 S475 35 500 15" : projectIndex === 1 ? "M0 65 C50 24 88 84 135 49 S211 17 250 60 S327 81 365 41 S432 27 500 21" : "M0 74 C52 70 76 53 120 60 S183 70 220 34 S290 48 335 41 S397 64 438 21 S477 38 500 15"} /><circle cx="440" cy={projectIndex === 1 ? 27 : 24} r="5" /></svg></div><div className="fuel-footer"><div className="fuel-footer-panel"><h4>Delivery rhythm</h4><div className="fuel-progress"><i /></div></div><div className="fuel-footer-panel"><h4>Open requests</h4><div className="fuel-progress orange"><i /></div></div></div></div></div></div></Reveal></div></div></section>

      <section id="process" className="site-container section-pad" aria-labelledby="process-title"><Reveal><div className="eyebrow">The way we work</div><h2 id="process-title" className="section-title display-font">Less fog.<br />More <span className="text-[#2454e7]">forward.</span></h2></Reveal><div className="process-grid mt-14">{processSteps.map((step, index) => <Reveal key={step.no} delay={`delay-${Math.min(index + 1, 3)}`} className="process-item"><span className="process-no">{step.no}</span><h3>{step.title}</h3><p>{step.copy}</p></Reveal>)}</div></section>

      <div className="tech-band" aria-label="Technology toolkit"><div className="tech-track">{technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div>

      <section className="site-container section-pad" aria-labelledby="principles-title"><div className="testimonial-layout"><Reveal><div className="eyebrow">A better build relationship</div><h2 id="principles-title" className="section-title display-font">Good software feels like a weight <span className="text-[#f46c5e]">lifted.</span></h2><p className="section-copy mt-6">We make the complicated parts legible — to the people using the product and the people making decisions around it.</p></Reveal><Reveal delay="delay-2"><div className="quote-card" data-testid="card-featured-quote"><div className="quote-mark">“</div><blockquote>{testimonials[0].quote}</blockquote><div className="quote-person"><span className="avatar">{testimonials[0].name.slice(0, 2)}</span><div>{testimonials[0].name}<span>{testimonials[0].role}</span></div></div></div></Reveal></div><div className="testimonial-list mt-16">{testimonials.slice(1).map((item) => <Reveal key={item.name} className="testimonial-row"><p>“{item.quote}”</p><b>{item.name}</b><small>{item.role}</small></Reveal>)}</div></section>

      <section id="contact" className="contact-section section-pad" aria-labelledby="contact-title"><div className="site-container contact-grid"><Reveal><div className="eyebrow">Make the next move</div><h2 id="contact-title" className="contact-title display-font">Your idea is already <i>somewhere.</i></h2><p className="contact-copy">Let’s find it, give it shape, and decide what it needs to become. Start with a conversation — not a sales deck.</p><div className="contact-details"><a href="mailto:cosmicsolution.lk@gmail.com" data-testid="link-email"><Mail size={15} /> cosmicsolution.lk@gmail.com</a><a href="tel:+94706696269" data-testid="link-phone"><Phone size={15} /> +94 706 696 269</a><a href="https://cosmicsolution.lk" target="_blank" rel="noreferrer" data-testid="link-website"><Globe2 size={15} /> cosmicsolution.lk <MoveUpRight size={12} /></a></div></Reveal><Reveal delay="delay-2"><ContactForm /></Reveal></div></section>

      <footer className="footer"><div className="site-container footer-inner"><Logo /><p>© 2025 Cosmic Solutions. Built from a clearer idea.</p><div className="footer-links"><a href="#services" data-testid="link-footer-services">Capabilities</a><a href="#work" data-testid="link-footer-work">Work</a><a href="https://www.linkedin.com" target="_blank" rel="noreferrer" data-testid="link-footer-linkedin"><Linkedin size={13} /></a></div></div></footer>
    </main>
  );
}

export default App;
