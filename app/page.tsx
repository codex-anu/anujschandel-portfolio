"use client";

import { ArrowDownRight, ArrowRight, ArrowUpRight, Github, Instagram, Linkedin, Mail, Menu, X } from "lucide-react";
import { useState } from "react";

const projects = [
  { n: "01", name: "SRMS", kind: "EDUCATION · WEB APP", desc: "A student result management system for managing records, searching students, and reviewing grade summaries.", tech: ["Python", "Django"], live: "https://srms-delta.vercel.app", repo: "https://github.com/codex-anu/SRMS", color: "violet", glyph: "S" },
  { n: "02", name: "Weather Web App", kind: "DATA · WEB APP", desc: "A weather dashboard with current conditions, a five-day forecast, hourly outlook, air-quality data, and an interactive map.", tech: ["Flask", "Open-Meteo"], live: "https://weatherhub.pythonanywhere.com/", repo: "https://github.com/codex-anu/Weather-Web-App", color: "cyan", glyph: "W" },
];

const skills = ["Python", "JavaScript", "TypeScript", "React", "Next.js", "HTML & CSS", "Tailwind CSS", "Git & GitHub", "AI / ML · learning"];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const moveScene = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    setPointer({ x: ((event.clientX - box.left) / box.width) * 100, y: ((event.clientY - box.top) / box.height) * 100 });
  };

  return <main className="portfolio">
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Anuj Chandel, home">AC<span>®</span></a>
      <button className="menu-button" onClick={() => setMenu(!menu)} aria-label={menu ? "Close navigation" : "Open navigation"}>{menu ? <X/> : <Menu/>}</button>
      <nav className={menu ? "navigation is-open" : "navigation"} aria-label="Main navigation">
        <a href="#work" onClick={() => setMenu(false)}>Selected work <span>01</span></a>
        <a href="#about" onClick={() => setMenu(false)}>About <span>02</span></a>
        <a href="#contact" onClick={() => setMenu(false)}>Contact <span>05</span></a>
      </nav>
      <a className="nav-contact" href="#contact">LET&apos;S TALK <ArrowUpRight size={15}/></a>
    </header>

    <section id="home" className="hero" onPointerMove={moveScene} style={{ "--px": pointer.x, "--py": pointer.y } as React.CSSProperties}>
      <div className="hero-grid" aria-hidden="true"/>
      <div className="hero-kicker"><span className="kicker-label"><span className="live-dot"/> PORTFOLIO / 2026</span> <span className="kicker-right">JAIPUR, INDIA <i>↗</i></span></div>
      <div className="hero-content">
        <div className="hero-copy">
          <p className="micro-label">DESIGNING WITH LOGIC. BUILDING WITH CURIOSITY.</p>
          <h1>ANUJ<br/><span>CHANDEL<span className="title-dot">.</span></span></h1>
          <div className="hero-bottomline"><p className="hero-role">ASPIRING AI ENGINEER</p><p className="hero-intro">I build thoughtful software and explore the possibilities of intelligent technology.</p></div>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={16}/></a><a className="button button-quiet" href="#contact">Contact me <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="orbit-stage" aria-label="Abstract interactive orbital sculpture">
          <div className="scene-glow"/>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
          <div className="planet"><div className="planet-shine"/><div className="planet-cut"/></div>
          <div className="satellite satellite-one"/><div className="satellite satellite-two"/>
          <div className="scene-cross cross-one">✳</div><div className="scene-cross cross-two">✳</div>
          <div className="scene-coordinate">FIG. 01<br/>A STUDY IN<br/>MOTION</div>
          <div className="scene-index">AI / SOFTWARE / SYSTEMS</div>
        </div>
      </div>
      <div className="hero-foot"><span>SCROLL TO EXPLORE <span className="scroll-line"/></span><span>INDEPENDENT DEVELOPER <i>© 2026</i></span></div>
    </section>

    <div className="ticker" aria-label="Portfolio principles"><div className="ticker-track">BUILD WITH INTENTION <b>✳</b> STAY CURIOUS <b>✳</b> MAKE IT USEFUL <b>✳</b> BUILD WITH INTENTION <b>✳</b> STAY CURIOUS <b>✳</b> MAKE IT USEFUL <b>✳</b></div></div>

    <section id="work" className="work section-wrap">
      <div className="section-top"><span className="section-number">01 / SELECTED WORK</span><span className="section-aside">A FEW THINGS MADE ALONG THE WAY</span></div>
      <div className="work-heading"><h2>Curiosity,<br/><em>made tangible.</em></h2><p>Small steps, real interfaces, and practical problems. Each project is a chance to learn by making.</p></div>
      <div className="projects">{projects.map(p => <article className="project" key={p.n}>
        <a className={"project-visual " + p.color} href={p.live} target="_blank" rel="noreferrer" aria-label={"Open " + p.name + " live application"}>
          <div className="project-visual-grid"/><div className="project-orbit po-one"/><div className="project-orbit po-two"/><span className="project-glyph">{p.glyph}</span><span className="project-visual-label">{p.kind}</span><span className="project-open"><ArrowUpRight size={21}/></span>
        </a>
        <div className="project-details"><div><span className="project-number">{p.n} / PROJECT</span><h3>{p.name}</h3></div><p>{p.desc}</p></div>
        <div className="project-footer"><div className="tags">{p.tech.map(t => <span key={t}>{t}</span>)}</div><div className="project-links"><a href={p.repo} target="_blank" rel="noreferrer">SOURCE <Github size={14}/></a><a href={p.live} target="_blank" rel="noreferrer">LIVE SITE <ArrowUpRight size={14}/></a></div></div>
      </article>)}</div>
    </section>

    <section id="about" className="about">
      <div className="section-wrap about-inner"><div className="section-top"><span className="section-number">02 / ABOUT</span><span className="section-aside">LEARNING IN PUBLIC, BUILDING AS I GO</span></div>
        <div className="about-layout"><div className="about-mark" aria-hidden="true"><span>AC</span><i>✳</i><small>ALWAYS IN PROGRESS</small></div><div className="about-copy"><p className="micro-label">A DEVELOPER WITH QUESTIONS</p><h2>Good work begins<br/>with a <em>why.</em></h2><p>I&apos;m Anuj, a computer science student and aspiring AI engineer. I&apos;m interested in how software can make complicated things feel clear, useful, and human.</p><p>Right now, I&apos;m learning by shipping projects, exploring the web stack, and getting closer to the ideas behind AI.</p><div className="education"><span>EDUCATION</span><div><strong>B.Tech · Computer Science Engineering</strong><small>Arya College of Engineering &amp; Technology, Jaipur</small></div><ArrowUpRight size={16}/></div></div></div>
      </div>
    </section>

    <section className="toolkit section-wrap"><div className="section-top"><span className="section-number">03 / TOOLKIT</span><span className="section-aside">TOOLS I&apos;M LEARNING AND USING</span></div><div className="toolkit-layout"><h2>Current<br/><em>coordinates.</em><span>Skills grow with every build.</span></h2><div className="skill-list">{skills.map((s, i) => <div className="skill-row" key={s}><span className="skill-index">0{i + 1}</span><span>{s}</span><span className="skill-symbol">↗</span></div>)}</div></div></section>

    <section className="milestones section-wrap"><div className="section-top"><span className="section-number">04 / THE JOURNEY SO FAR</span><span className="section-aside">MILESTONES IN LEARNING BY BUILDING</span></div><div className="milestone-grid"><article><span>01</span><h3>Computer science</h3><p>B.Tech student at Arya College of Engineering &amp; Technology, Jaipur.</p></article><article><span>02</span><h3>Projects in the wild</h3><p>Published SRMS and Weather Web App projects, built to learn by solving practical problems.</p></article><article><span>03</span><h3>Next up: AI</h3><p>Exploring artificial intelligence and growing toward a career as an AI engineer.</p></article></div></section>

    <section id="contact" className="contact"><div className="section-wrap"><div className="section-top"><span className="section-number">05 / CONTACT</span><span className="section-aside">GOOD THINGS START WITH A CONVERSATION</span></div><div className="contact-main"><div><p className="micro-label">OPEN TO IDEAS, COLLABORATION &amp; CONVERSATION</p><h2>What shall<br/><em>we make?</em></h2></div><a className="contact-arrow" href="mailto:anujschandell@gmail.com" aria-label="Email Anuj"><ArrowUpRight size={35}/></a></div><a className="email-link" href="mailto:anujschandell@gmail.com">anujschandell@gmail.com <ArrowUpRight size={20}/></a><div className="social-links"><a href="https://github.com/codex-anu" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/in/anujschandel/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LINKEDIN <ArrowUpRight size={13}/></a><a href="https://www.instagram.com/anujschandel/" target="_blank" rel="noreferrer"><Instagram size={16}/> INSTAGRAM <ArrowUpRight size={13}/></a></div></div></section>
    <footer className="footer section-wrap"><a className="brand" href="#home">AC<span>®</span></a><span>MADE WITH CURIOSITY<br/>© {new Date().getFullYear()} ANUJ CHANDEL</span><a href="#home">BACK TO TOP ↑</a></footer>
  </main>;
}
