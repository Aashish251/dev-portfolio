import { flushSync } from 'react-dom';
import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Copy,
  BriefcaseBusiness,
  Factory,
  Cable,
  Cloud,
  Server,
  Phone,
  Download,
  GraduationCap,
  Award,
  Mail,
  Menu,
  Sun,
  Moon,
  Network,
  BookOpen,
  SquareTerminal,
  Medal,
  X,
} from 'lucide-react';
import { FaJava, FaGithub, FaLinkedinIn, FaAws } from 'react-icons/fa';
import { SiSpringboot, SiApachekafka, SiPostgresql, SiRedis, SiDocker, SiKubernetes } from 'react-icons/si';
import Lettering from './aurora/Lettering';
import Resume from './aurora/Resume';
import Settings from './aurora/Settings';
import { initialSettings } from './aurora/preferences';
import { ArtworkRoot } from './aurora/artwork';
import SceneImage from './aurora/SceneImage';
import Sky from './aurora/Sky';
import useLandscape from './aurora/useLandscape';
import { landscapes } from './aurora/skyMotion';
import PortfolioTerminal from './aurora/PortfolioTerminal';
import Skills from './aurora/Skills';
import useSwipe from './aurora/useSwipe';
import usePageMotion from './aurora/usePageMotion';
import ProjectArt from './aurora/ProjectArt';
import SystemMap from './aurora/SystemMap';
import { systems } from './aurora/architecture';
import { achievements, certs, experience, projects } from './aurora/content';

const email = 'ashishravidas25@gmail.com';
const github = 'https://github.com/Aashish251';
const linkedin = 'https://linkedin.com/in/aashishravidas';
const resume = '/Aashish_Ravidas_Resume.pdf';
const navigation = [
  ['hero', 'Home'],
  ['about', 'About'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['achievements', 'Recognition'],
  ['contact', 'Contact'],
];
const tools = [
  [FaJava, 'Java'],
  [SiSpringboot, 'Spring Boot'],
  [SiApachekafka, 'Kafka'],
  [SiPostgresql, 'PostgreSQL'],
  [SiRedis, 'Redis'],
  [SiDocker, 'Docker'],
  [SiKubernetes, 'Kubernetes'],
  [FaAws, 'AWS'],
];

function Header({ settings, change }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');
  const header = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    const targets = navigation.map(([id]) => document.getElementById(id));
    let previousWidth = innerWidth;
    let lastActive;
    let offsets = [];
    let bottom;
    let moved = false;
    function update() {
      const y = window.scrollY;
      const index = offsets.findLastIndex((top) => top <= y);
      let next = y >= bottom ? 'contact' : targets[index]?.id || 'hero';
      if (next === 'achievements' && previousWidth > 920) next = 'skills';
      if (moved !== y > 30) {
        moved = y > 30;
        header.current.classList.toggle('moved', moved);
      }
      if (lastActive !== next) {
        setActive(next);
        lastActive = next;
      }
    }
    // Read geometry only after layout changes, including font swaps and open drawers.
    function measure() {
      const marker = Math.max(96, innerHeight * 0.35);
      const y = window.scrollY;
      offsets = targets.map((target) => target.getBoundingClientRect().top + y - marker);
      bottom = document.documentElement.scrollHeight - innerHeight - 3;
      update();
    }
    function close(event) {
      if (event.type === 'resize') {
        const changed = previousWidth !== innerWidth;
        previousWidth = innerWidth;
        measure();
        if (!changed) return;
      }
      if (event.type === 'pointerdown' && header.current.contains(event.target)) return;
      setOpen(false);
    }
    const sizes = new ResizeObserver(measure);
    for (const target of [...targets, document.body]) sizes.observe(target);
    measure();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', close);
    document.addEventListener('pointerdown', close);
    return () => {
      sizes.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', close);
      document.removeEventListener('pointerdown', close);
    };
  }, []);
  return (
    <header className="site-header" ref={header}>
      <nav
        className="wrap nav-inner"
        aria-label="Primary"
        onKeyDown={(e) => {
          if (open && e.key === 'Escape') {
            setOpen(false);
            toggle.current.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <a href="#hero" aria-label="Aashish Ravidas home" className="brand" onClick={() => setOpen(false)}>
          <img src="/ar.svg" width="52" height="36" alt="" />
        </a>
        {active !== 'hero' && (
          <span className="chapter-name" key={active} aria-hidden="true">
            {navigation.find(([id]) => active === id)[1]}
          </span>
        )}
        <button
          ref={toggle}
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="nav-links"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div id="nav-links" className={open ? 'open' : ''}>
          {navigation.map(([id, label], index) => (
            <a
              key={id}
              style={{ '--item': index }}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              <span aria-hidden="true" className="nav-num">
                0{index}
              </span>
              {label}
              <ArrowUpRight aria-hidden="true" size={19} />
            </a>
          ))}
        </div>
        <div className="nav-actions" onClick={() => setOpen(false)}>
          <button
            type="button"
            className="theme-toggle"
            aria-label={settings.light ? 'Switch to dark mode' : 'Switch to light mode'}
            title={settings.light ? 'Dark mode' : 'Light mode'}
            onClick={() => change('light', !settings.light)}
          >
            {settings.light ? <Moon size={19} /> : <Sun size={20} />}
          </button>
          <Settings values={settings} change={change} />
          <a className="button resume" href={resume} download>
            Resume <Download size={16} />
          </a>
        </div>
      </nav>
    </header>
  );
}

const timeFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
});

function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="city">
      <MapPin size={15} /> Mumbai, India <time>{timeFormat.format(now)} IST</time>
    </span>
  );
}

function Hero({ settings, sky }) {
  const { scene, cycle } = sky;
  const swipe = useSwipe(cycle);
  const landscape = landscapes[scene];
  return (
    <>
      <section id="hero" aria-labelledby="hero-title" {...swipe}>
        <Sky sky={sky} settings={settings} />
        <div className="wrap hero-inner">
          <div className="intro">
            <p className="available">
              <i />
              Open to backend and platform roles
            </p>
            <h1 id="hero-title" aria-label="Aashish Ravidas">
              <Lettering>Aashish</Lettering> <Lettering signature>Ravidas.</Lettering>
            </h1>
            <p className="role">
              <Code2 aria-hidden="true" /> Technical Lead at {experience[0].employer}
            </p>
            <p className="summary">
              I use Java and Spring Boot to keep factory and business systems in sync across four production
              lines.
            </p>
            <div className="actions">
              <a className="button primary" href="#projects">
                View Projects <ArrowUpRight size={19} />
              </a>
              <a className="button" href="#contact">
                <Mail size={18} /> Get in Touch
              </a>
            </div>
          </div>
          <div className="scene-bar">
            <div className="socials">
              <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub />
              </a>
              <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="#terminal" aria-label="Portfolio terminal" title="Portfolio terminal">
                <SquareTerminal size={21} />
              </a>
              <LocalTime />
            </div>
            <a className="scroll-hint" href="#about">
              <span />
              Scroll to explore
            </a>
            <div
              className="scene-controls"
              role="group"
              aria-label="Choose landscape"
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') cycle(-1);
                if (e.key === 'ArrowRight') cycle(1);
              }}
            >
              <div className="scene-meter" aria-live="polite" aria-atomic="true">
                <span className="visually-hidden">
                  {settings.light ? landscape.dayName : landscape.name}, scene{' '}
                </span>
                <b key={scene}>0{scene + 1}</b>
                <i style={{ '--step': scene }} />
                <span className="visually-hidden"> of </span>03
              </div>
              <button aria-label="Previous scene" title="Previous scene" onClick={() => cycle(-1)}>
                <ArrowLeft />
              </button>
              <button aria-label="Next scene" title="Next scene" onClick={() => cycle(1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>
      <div className="tool-strip" data-low-power={settings.perf}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="wrap" aria-hidden={copy === 1}>
            {tools.map(([icon, name]) => {
              const Icon = icon;
              return (
                <li key={name}>
                  <Icon aria-hidden="true" />
                  {name}
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </>
  );
}

function Heading({ number, label, children, accent }) {
  return (
    <div className="section-heading" data-reveal="">
      <p className="kicker">
        <span>{number}</span>
        {label}
      </p>
      <h2 aria-label={children + ' ' + accent}>
        {children} <Lettering>{accent}</Lettering>
      </h2>
    </div>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="observatory" aria-hidden="true">
        <SceneImage name="observatory" width={1672} height={941} />
        <span className="signal-light" />
      </div>
      <div className="wrap">
        <div className="about-layout">
          <div>
            <Heading number="01" label="About me" accent="API.">
              Behind the
            </Heading>
            <div className="about-copy" data-reveal="-1">
              <p>
                I studied electronics and now build the software that connects factory equipment to
                manufacturing execution systems (MES). At <a href="#experience">HCLTech</a>, I trace data from
                machine sensors to production reports to verify its accuracy.
              </p>
              <p>
                At Danfoss, a work-order API timed out when requests overlapped. I replaced a recursive lookup
                with breadth-first search, cutting response time by{' '}
                <a
                  href="#experience-integration"
                  aria-label="80% reduction in API response time, see the integration work"
                >
                  80%
                </a>{' '}
                and eliminating those timeouts.
              </p>
              <div className="education">
                <GraduationCap size={25} />
                <div>
                  <b>MNIT Jaipur</b> <span>2019 – 2023</span>
                  <br />
                  B.Tech in Electronics and Communication Engineering
                </div>
              </div>
            </div>
          </div>
          <div id="terminal">
            <div data-reveal="1">
              <PortfolioTerminal email={email} github={github} linkedin={linkedin} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Project({ system, index, choose }) {
  const project = projects.find((item) => item.title === system.name);
  return (
    <article className={'project ' + system.icon} id={system.id} data-reveal={index ? 1 : -1}>
      <div className="project-front" id={'project-' + project.num}>
        <ProjectArt system={system} />
        <div className="project-copy">
          <p className="eyebrow">
            <span>0{index + 1}</span> {system.category}
          </p>
          <h3>{system.name}</h3>
          <p>{system.summary}</p>
          <ul className="tags">
            {project.tags.slice(0, 5).map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <div className="project-metrics">
            <div>
              <strong>{system.outcome}</strong>
              {system.benchmark}
            </div>
            <div>
              <strong>{system.secondaryOutcome}</strong>
              {system.secondaryBenchmark}
            </div>
          </div>
          <div className="project-actions">
            <a className="explore-link" href="#systems" onClick={() => choose(index)}>
              <Network size={17} /> See the flow
            </a>
            <a className="text-link" href={project.gh} target="_blank" rel="noreferrer">
              <FaGithub />
              {project.gh === github ? 'GitHub profile' : 'View repository'}
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
      <details>
        <summary>
          Design decisions
          <ChevronDown size={18} />
        </summary>
        <dl>
          {system.decisions.map(([title, body], i) => (
            <div key={title}>
              <dt>
                <span>0{i + 1}</span>
                {title}
              </dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
      </details>
    </article>
  );
}

function Projects() {
  const [trace, setTrace] = useState({ view: 0, visit: 0 });
  function choose(view) {
    setTrace((last) => ({ view, visit: last.visit + 1 }));
  }
  return (
    <section className="section wrap" id="projects">
      <Heading number="02" label="Portfolio" accent="highlights.">
        Project
      </Heading>
      <div className="case-grid">
        {systems.map((system, i) => (
          <Project key={system.id} system={system} index={i} choose={choose} />
        ))}
      </div>
      <div id="systems" data-reveal="">
        <SystemMap key={trace.visit} initialView={trace.view} />
      </div>
    </section>
  );
}

const experienceIcons = { integration: Server, 'cm-mes': Factory, equipment: Cable, solventum: Cloud };

function Experience() {
  const [job] = experience;
  return (
    <section id="experience" className="section wrap">
      <Heading number="03" label="Experience" accent="HCLTech.">
        My work at
      </Heading>
      <div className="experience-layout">
        <div className="employer" data-reveal="-1">
          <p className="period">
            <span />
            {job.date}
          </p>
          <div className="factory-scene" aria-hidden="true">
            <img
              alt=""
              src="/scenes/mes-integration.webp"
              srcSet="/scenes/mobile/mes-integration.webp 640w, /scenes/mes-integration.webp 1120w"
              sizes="(max-width: 760px) min(88vw, 540px), (max-width: 920px) 48vw, min(32vw, 505px)"
              width={1120}
              height={747}
              loading="lazy"
              decoding="async"
            />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="job-caption">
            <h3>{job.employer}</h3>
            <p>
              <BriefcaseBusiness size={17} />
              {job.role}
            </p>
            <p>
              <MapPin size={17} />
              {job.location}
            </p>
          </div>
        </div>
        <div className="clients">
          {job.areas.map((area) => {
            const Icon = experienceIcons[area.id];
            return (
              <article key={area.id} id={'experience-' + area.id} data-reveal="1">
                <span className="station" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3 id={area.id === 'integration' ? 'experience-danfoss' : undefined}>{area.name}</h3>
                <ul>
                  {area.bullets.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <ul className="tags">
                  {area.techs.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Recognition() {
  const paper = achievements.find((item) => item.n === 'IEEE');
  return (
    <section id="achievements" className="section wrap">
      <Heading number="05" label="Recognition" accent="research.">
        Coding &amp;
      </Heading>
      <div className="honors">
        {achievements.slice(0, 3).map((item) => (
          <article key={item.n} data-reveal="">
            <div className="trophy">
              <svg viewBox="0 0 200 86" aria-hidden="true">
                {[false, true].map((side) => (
                  <g key={String(side)} transform={side ? 'translate(200) scale(-1 1)' : undefined}>
                    <path d="M52 82Q10 62 19 12" stroke="currentColor" fill="none" />
                    {Array.from({ length: 7 }, (_, j) => (
                      <g
                        key={j}
                        transform={
                          'translate(' +
                          (18 - j * 0.86 + j * j * 0.79) +
                          ' ' +
                          (19 + j * 9.6) +
                          ') rotate(' +
                          -j * 9 +
                          ')'
                        }
                      >
                        <path d="M0 1Q-9 -5 -7 -15Q-1 -12 0 1 M0 1Q1 -11 9 -13Q9 -4 0 1" />
                      </g>
                    ))}
                  </g>
                ))}
              </svg>
              <strong>{item.n}</strong>
            </div>
            <p>{item.t}</p>
          </article>
        ))}
      </div>
      <div className="credentials">
        <article data-reveal="-1">
          <p className="eyebrow">
            <BookOpen />
            Published research
          </p>
          <h3>IEEE · 14th ICCCNT, 2023</h3>
          <p>{paper.title}</p>
        </article>
        <article data-reveal="1">
          <p className="eyebrow">
            <Medal />
            Certifications
          </p>
          <ul>
            {certs.map((cert) => (
              <li key={cert}>
                <Award size={18} />
                {cert}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(''), 3200);
    return () => clearTimeout(timer);
  }, [status]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Email copied');
    } catch {
      setStatus('Select the address above to copy it.');
    }
  }
  return (
    <section id="contact" className="section">
      <div className="beacon" aria-hidden="true">
        <SceneImage name="beacon" width={1672} height={941} />
        <div className="halo">
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="wrap">
        <Heading number="06" label="Get in touch" accent="talk.">
          Let’s
        </Heading>
        <div data-reveal="">
          <p className="contact-intro">
            Hiring for a backend or platform engineering role? Email me about your team and the systems you’re
            building.
          </p>
          <div className="address">
            <a href={'mailto:' + email}>
              <Mail size={18} />
              {email}
            </a>
            <button onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
              {status === 'Email copied' ? <Check size={18} /> : <Copy size={18} />}
            </button>
            <p role="status">{status}</p>
          </div>
          <div className="links">
            <a href={github} target="_blank" rel="noreferrer">
              <FaGithub />
              GitHub
              <ArrowUpRight />
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer">
              <FaLinkedinIn />
              LinkedIn
              <ArrowUpRight />
            </a>
            <a href="tel:+917715077104">
              <Phone />
              Call me
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Section artwork inherits palette and timing through CSS variables.
const Chapters = memo(function Chapters({ lowPower }) {
  return (
    <div className="chapters" data-low-power={lowPower}>
      <About />
      <Projects />
      <Experience />
      <section className="section wrap" id="skills">
        <Heading number="04" label="Technical skills" accent="practice.">
          Skills in
        </Heading>
        <Skills />
      </section>
      <Recognition />
      <Contact />
    </div>
  );
});
const PrintResume = memo(Resume);

export default function App() {
  const [settings, setSettings] = useState(initialSettings);
  const artwork = settings.light ? '/scenes/day/' : '/scenes/';
  const sky = useLandscape(artwork);
  const { scene } = sky;
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      const { rm } = initialSettings();
      setSettings((old) => ({ ...old, rm }));
    };
    media.addEventListener('change', syncMotion);
    return () => media.removeEventListener('change', syncMotion);
  }, []);
  const quiet = settings.rm || !settings.speed;
  usePageMotion(quiet, settings.perf);
  function change(key, value) {
    const apply = () => setSettings((old) => ({ ...old, [key]: value }));
    if (
      key === 'light' &&
      document.startViewTransition &&
      !quiet &&
      !settings.perf &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const origin = document.querySelector('.theme-toggle').getBoundingClientRect();
      const { style } = document.documentElement;
      style.setProperty('--phase-x', origin.left + origin.width / 2 + 'px');
      style.setProperty('--phase-y', origin.top + origin.height / 2 + 'px');
      document.startViewTransition(() => flushSync(apply));
    } else apply();
    try {
      localStorage.setItem('ar_' + key, typeof value === 'boolean' ? Number(value) : value);
    } catch {
      /* Preferences still work in memory if storage is blocked. */
    }
  }
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('light', settings.light);
    document.querySelector('meta[name="theme-color"]').content = settings.light ? '#faf9ff' : '#070610';
    document.documentElement.classList.toggle('reduced', quiet);
  }, [settings.light, quiet]);
  return (
    <>
      <div
        data-low-power={settings.perf}
        className={'portfolio ' + landscapes[scene].id + (quiet ? ' paused' : '')}
        style={{
          '--parallax': settings.motion,
          '--tint': landscapes[scene].tint,
          '--shine': landscapes[scene].light,
          '--pace': 1 / (settings.speed || 1) + 's',
        }}
      >
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header settings={settings} change={change} />
        <main id="main" tabIndex="-1">
          <Hero settings={settings} sky={sky} />
          <ArtworkRoot.Provider value={artwork}>
            <Chapters lowPower={settings.perf} />
          </ArtworkRoot.Provider>
        </main>
        <footer className="wrap">
          <span>© {new Date().getFullYear()} Aashish Ravidas</span>
          <a className="text-link" href="#hero">
            Back to top <ArrowUp size={16} />
          </a>
        </footer>
      </div>
      <PrintResume />
    </>
  );
}
