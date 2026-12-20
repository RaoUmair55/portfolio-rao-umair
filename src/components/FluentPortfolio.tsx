import { usePortfolioMotion } from './usePortfolioMotion'
import { Tech } from './MotionDetails'
import './details.css'
import Sculpture from './Sculpture';
import './studio.css';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowUp,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  Brain,
  Bot,
  Code2,
  Download,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import {
  MotionConfig,
  motion,
  useReducedMotion,
} from 'framer-motion';
import {
  CERTIFICATIONS,
  PORTFOLIO_PROJECTS,
  PROFILE,
  PROJECT_FILTERS,
  RESEARCH_INTERESTS,

  RESEARCH_TRACKS,

  SKILL_GROUPS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';
import { AssistantDrawer } from './tactical/AssistantDrawer';

import Moonlit, { Garden } from './Moonlit'
import './moonlit.css'
import './tide.css'
import './finish.css'

const previews: Record<string, string> = {
  'Google AI Professional Certificate': 'google-ai',
  'Google Cybersecurity Professional Certificate': 'google-cyber',
  'Full Stack Web Development': 'navttc',
  'IT Specialist JavaScript Certification': 'javascript',
}

import { Chapter, Realm } from './Chapters'
import { Sparkles, Briefcase } from 'lucide-react'

type Theme = 'light' | 'dark';
type ProjectFilter = ProjectCategory | 'All';

const skillIcons = {
  'web-development': Code2,
  'artificial-intelligence': Brain,
  cybersecurity: ShieldCheck,
  programming: Layers,
};

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  return window.localStorage.getItem('raoumair-theme') === 'light' ? 'light' : 'dark';
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ProjectCard({
  project,
  index,
  moonlit,
}: {
  moonlit: boolean;
  project: PortfolioProject;
  index: number;
}) {
  const staggerCards = !useReducedMotion() && moonlit;
  const columns = typeof window === 'undefined' ? 3 : window.innerWidth <= 600 ? 1 : window.innerWidth <= 1080 ? 2 : 3;
  const [expanded, setExpanded] = useState(false);
  const detailsId = `project-details-${project.id}`;
  const tone = project.categories[0].toLowerCase().replace(/[^a-z]+/g, '-');

  return (
    <motion.article
      className={`project-card project-card--${tone}`}
      layout
      initial={{ opacity: 0, y: staggerCards ? 46 : 16 }}
      animate={staggerCards ? undefined : { opacity: 1, y: 0 }}
      whileInView={staggerCards ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.08 }}
      transition={staggerCards
        ? { duration: .64, delay: (index % columns) * .16, ease: [.2,.85,.25,1] }
        : { duration: .35, delay: Math.min(index * .035, .14) }}
      aria-labelledby={`project-title-${project.id}`}
    >
      {project.cover ? <div className="cover"><img loading="lazy" src={project.cover} alt={project.alt}/></div> : <ProjectArtwork project={project} />}
      <div className="project-card__content">
        <p className="project-card__category">{project.categoryLabel}</p>
        <h3 id={`project-title-${project.id}`}>{project.title}</h3>
        <p className={`project-card__description${expanded ? ' is-expanded' : ''}`}>
          {project.description}
        </p>
        <ul className="technology-list" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => (
            <Tech key={technology} name={technology} />
          ))}
        </ul>
        <div className="project-card__details" id={detailsId} hidden={!expanded}>
            <p>{project.detail ?? 'Built with '+project.technologies.join(', ')+'. Explore the source code for implementation details.'}</p>
            {project.id==='inspect' && <a className="inline-link" href="/inspectai.pdf">Read technical report <ArrowUpRight size={15}/></a>}
        </div>
        <div className="project-card__actions">
          <button
            type="button"
            className="project-card__details-button" aria-label={`${expanded ? "Hide details" : "Details"} for ${project.title}`}
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded((current) => !current)}
          >
            {expanded ? 'Hide details' : 'Details'}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <a
            className="project-card__source"
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} repository on GitHub`}
          >
            <Github size={16} aria-hidden="true" />
            GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function FluentPortfolio() {
  usePortfolioMotion()
  const [moonlit,setMoonlit]=useState(()=>window.localStorage.getItem('rao-style')==='moonlit')
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.dataset.style=moonlit?'moonlit':'professional'
    document.documentElement.setAttribute('data-theme', moonlit?'dark':theme);
    window.localStorage.setItem('rao-style',moonlit?'moonlit':'professional')
    window.localStorage.setItem('raoumair-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      moonlit ? '#100e23' : theme === 'dark' ? '#090d12' : '#f6f8fa',
    );
  }, [theme,moonlit]);

  const visibleProjects = PORTFOLIO_PROJECTS.filter((project) =>
    activeFilter === 'All' || project.categories.includes(activeFilter),
  );

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
    setFormStatus('Your email app should open with a draft. This website does not send or store the message.');
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-page">
        <a className="skip-link" href="#main-content">Skip to content</a>

        <header className="site-header">
          <div className="site-header__inner">
            <a className="brand" href="#home" aria-label={`${PROFILE.name}, home`}>
              <span className="brand__monogram" aria-hidden="true"><svg viewBox="0 0 42 38" width="40" height="38" fill="currentColor"><path d="M1 33 15 5h9L10 33zm13 0L28 5h9L23 33zm13 0 6-12 7 12z"/></svg></span>
              <span className="brand__name">{PROFILE.shortName}</span>
            </a>

            <nav id="mobile-navigation" className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
              {['Projects','About','Skills','Research','Certifications'].map(label=><a key={label} href={'#'+label.toLowerCase()} onClick={()=>setMenuOpen(false)}>{label}</a>)}
              <a className="mobile-contact" href="#contact" onClick={()=>setMenuOpen(false)}>Contact</a>
            </nav>

            <div className="site-header__actions">
              <button type="button" className="style-switch" onClick={()=>setMoonlit(v=>!v)}
                title={moonlit?'Switch to professional style':'Switch to illustrated night style'}
                aria-label={moonlit?'Switch to Professional':'Switch to Moonlit'}>
                {moonlit?<Briefcase size={16}/>:<Sparkles size={16}/>}
                {moonlit?'Professional':'Moonlit'}
              </button>
              {!moonlit && <button
                type="button"
                className="icon-button theme-toggle"
                onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              >
                {theme === 'light' ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
              </button>}
              <a className="button button--small button--primary header-contact" href="#contact">
                Let’s talk <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="icon-button menu-toggle"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMenuOpen((current) => !current)}
              >
                {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </header>

        <main id="main-content">
          <section className="hero-section page-shell" id="home" aria-labelledby="hero-title">
            <div className="hero-copy">
              <div className="availability"><i/> Open to internships</div>
              <h1 id="hero-title">Rao Umair<br/><em>Ahmed<span>.</span></em></h1>
              <p className="discipline">Deep Learning <b>/</b> Computer Vision <b>/</b> Generative AI</p>
              <p className="hero-description">I build AI tools that spot surface defects, detect generated images and help people investigate security alerts.</p>
              <div className="hero-actions">
                <a className="button button--primary" href="#projects">
                  View projects <ArrowDownRight size={17} aria-hidden="true" />
                </a>
                <a
                  className="button button--secondary"
                  href={PROFILE.resume}
                  download="Rao-Umair-Ahmed-Resume.pdf"
                >
                  Résumé <Download size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="hero-socials" aria-label="Social links">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  <Github size={17} aria-hidden="true" /> GitHub
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={17} aria-hidden="true" /> LinkedIn
                </a>
                <a href={`mailto:${PROFILE.email}`}>
                  <Mail size={17} aria-hidden="true" /> Email
                </a>
              </div>
            </div>
            {moonlit?<Moonlit/>:<Sculpture dark={theme==='dark'} />}
            <div className="coordinates"><span><MapPin size={14}/>{PROFILE.location}</span><span><GraduationCap size={16}/> Air University · CS ’27</span><a href="#projects">Scroll down ↓</a></div>
          </section>

          <section className="projects-section section-wrap" id="projects" aria-labelledby="projects-title">
            <Reveal className="section-intro section-intro--projects">
              {moonlit && <Realm />}
              <div>
                {moonlit && <Chapter index={1} />}
              <h2 id="projects-title">Selected work</h2>
              </div>
              <p>
                Explore the code, datasets and trade-offs behind my computer vision, security and software projects.
              </p>
            </Reveal>
            <div className="project-filters" role="group" aria-label="Filter projects by category">
              {(['All', ...PROJECT_FILTERS] as ProjectFilter[]).map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={activeFilter === filter ? 'is-active' : ''}
                  aria-pressed={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            {visibleProjects.length > 0 ? (
              <motion.div className="project-grid" layout>
                {visibleProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} moonlit={moonlit} />
                ))}
              </motion.div>
            ) : (
              <p className="empty-projects" role="status">No projects in this category yet.</p>
            )}
          </section>

          <section className="about-section section-wrap" id="about" aria-labelledby="about-title">
            <Reveal className="about-copy">
              {moonlit && <Chapter index={2} />}
              <h2 id="about-title">About me</h2>
              <p>
                I study computer science at Air University in Islamabad. I like finding the cases where a model gets things wrong. That’s why I built InspectAI to compare two heatmaps on the same photograph.
              </p>
              <h3>SOC Analyst Intern · Tech Hierarchy</h3>
              <p>In March 2026, I configured Wazuh agents, tested custom detection rules and investigated alerts in a lab environment. That work led me to explore how AI can help analysts search security records.</p>
              <a className="inline-link" href="#contact">Get in touch <ArrowUpRight size={16} aria-hidden="true" /></a>
            </Reveal>
            <Reveal className="academic-card" delay={0.08}>
              <div className="academic-card__top">
                <span className="academic-card__icon"><GraduationCap size={23} aria-hidden="true" /></span>
                <span className="academic-card__label">Academic profile</span>
              </div>
              <h3>{PROFILE.degree}</h3>
              <p>{PROFILE.university}</p>
              <dl className="academic-facts">
                <div><dt>Location</dt><dd>Islamabad, Pakistan</dd></div>
                <div><dt>Expected graduation</dt><dd>{PROFILE.expectedGraduation}</dd></div>
                <div><dt>CGPA</dt><dd>{PROFILE.cgpa} / {PROFILE.cgpaScale}</dd></div>
              </dl>
            </Reveal>
          </section>

          <section className="skills-section section-wrap" id="skills" aria-labelledby="skills-title">
            <Reveal className="section-intro">
              {moonlit && <Realm dojo />}
              <div>
                {moonlit && <Chapter index={3} />}
              <h2 id="skills-title">Technical skills</h2>
              </div>
              <p>
                A growing toolkit for building useful software, exploring intelligent systems,
                and learning how to defend them.
              </p>
            </Reveal>
            <div className="skill-grid">
              {SKILL_GROUPS.map((group, index) => {
                const Icon = skillIcons[group.id as keyof typeof skillIcons];
                return (
                  <Reveal key={group.id} delay={index * 0.055}>
                    <article className={`skill-card skill-card--${group.id}`}>
                      <div className="skill-card__heading">
                        <span className="skill-card__icon"><Icon size={21} aria-hidden="true" /></span>
                        <h3>{group.title}</h3>
                      </div>
                      <p>{group.description}</p>
                      <ul className="skill-tags">
                        {group.technologies.map((technology) => <Tech key={technology} name={technology} />)}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          <section className="research-section section-wrap" id="research" aria-labelledby="research-title">
            <Reveal className="section-intro">
              <div>
                {moonlit && <Chapter index={4} />}
              <h2 id="research-title">Research</h2>
              </div>
              <p>
                My team is testing ways to speed up Stable Diffusion. Our initial study compared five training strategies on 1,000 prompts using a single NVIDIA T4. We’re expanding the test set and model comparisons.
              </p>
            </Reveal>
            <div className="research-layout">
              <div className="research-interests">
                <h3>Areas of interest</h3>
                <ul>
                  {RESEARCH_INTERESTS.map((interest) => <li key={interest}>{interest}</li>)}
                </ul>
              </div>
              <div className="research-tracks">
                <h3>Current focus</h3>
                {RESEARCH_TRACKS.map((track) => (
                  <div className="research-track" key={track.title}>
                    <span>{track.title}</span>
                    <span className="research-status">{track.status}</span>
                  </div>
                ))}
                <p className="research-publications">
                  <a className="inline-link" href="https://github.com/RaoUmair55/beyond-uniform-lcd-sd15">Read the study <ArrowUpRight size={16}/></a>
                  Publications: none listed yet.
                </p>
              </div>
            </div>
          </section>

          <section className="certifications-section section-wrap" id="certifications" aria-labelledby="certifications-title">
            <Reveal className="section-intro">
              <div>
                {moonlit && <Chapter index={5} />}
              <h2 id="certifications-title">Certifications</h2>
              </div>
              <p>Credentials and supporting files are available from their linked records.</p>
            </Reveal>
            <div className="certification-grid">
              {CERTIFICATIONS.map((certificate) => (
                <a
                  className={`certificate-card certificate-card--${certificate.accent}`}
                  href={certificate.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={certificate.title}
                >
                  {previews[certificate.title] ? (
                    <div className="credential-frame">
                      <img loading="lazy" src={`/certificates/${previews[certificate.title]}.jpg`} alt="" />
                    </div>
                  ) : (
                  <div className="certificate-card__visual" aria-hidden="true">
                    <span className="certificate-card__seal"><Award size={25} /></span>
                    <span className="certificate-card__lines"><i /><i /><i /></span>
                    <ArrowUpRight size={17} className="certificate-card__arrow" />
                  </div>
                  )}
                  <span className="certificate-card__issuer">{certificate.issuer}</span>
                  <strong>{certificate.title}</strong>
                  <span className="certificate-card__link">Open credential <ArrowUpRight size={14} aria-hidden="true" /></span>
                </a>
              ))}
            </div>
          </section>

          <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
            {moonlit && <Garden/>}
            <Reveal className="contact-panel">
              <div className="contact-panel__copy">
                <h2 id="contact-title">Let’s connect<span>.</span></h2>
                <p>
                  I’m open to internships and collaborations in deep learning, computer vision and AI for cybersecurity.
                </p>
                <a className="contact-email" href={`mailto:${PROFILE.email}`}>
                  <Mail size={18} aria-hidden="true" /> {PROFILE.email}
                </a>
                <div className="contact-links">
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin size={17} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                    <Github size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <button type="button" onClick={() => setAssistantOpen(true)}>
                    <Bot size={17} aria-hidden="true" /> Ask about my work
                  </button>
                </div>
              </div>
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="contact-form__row">
                  <label>
                    <span>Your name</span>
                    <input name="name" type="text" autoComplete="name" required />
                  </label>
                  <label>
                    <span>Email address</span>
                    <input name="email" type="email" autoComplete="email" required />
                  </label>
                </div>
                <label>
                  <span>Message</span>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Share a role, research topic, or project idea."
                  />
                </label>
                <div className="contact-form__foot">
                  <button className="button button--primary" type="submit">
                    Open email draft <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                  <p role="status" aria-live="polite">
                    {formStatus ?? 'Opens your email app. You review the draft before sending.'}
                  </p>
                </div>
              </form>
            </Reveal>
          </section>
        </main>

        <footer className="site-footer">
          <div className="site-footer__inner">
            <a className="brand footer-brand" href="#home" aria-label={`${PROFILE.name}, back to top`}>
              <span className="brand__monogram" aria-hidden="true"><svg viewBox="0 0 42 38" width="40" height="38" fill="currentColor"><path d="M1 33 15 5h9L10 33zm13 0L28 5h9L23 33zm13 0 6-12 7 12z"/></svg></span>
              <span className="brand__name">{PROFILE.name}</span>
            </a>
                        <nav aria-label="Footer navigation">
              <strong>Explore</strong>
              <a href="#projects">Projects</a>
              <a href="#about">About</a>
              <a href="#research">Research</a>
              <a href="#certifications">Certifications</a>
            </nav>
            <div className="network">
              <strong>Connect</strong>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14}/></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14}/></a>
              <a href={`mailto:${PROFILE.email}`}>Email <ArrowUpRight size={14}/></a>
              <a href={PROFILE.resume} download>Résumé <Download size={14}/></a>
            </div>
            <a className="up" href="#home" aria-label="Back to top"><ArrowUp size={19}/></a>
            <small>© {new Date().getFullYear()} Rao Umair Ahmed</small>
          </div>
        </footer>

        <button
          type="button"
          className="assistant-fab"
          onClick={() => setAssistantOpen(true)}
          aria-label="Ask the portfolio assistant about Rao's work"
        >
          <Bot size={18} aria-hidden="true" />
          <span>Ask about my work</span>
        </button>

        <AssistantDrawer open={assistantOpen} onClose={() => setAssistantOpen(false)} />
      </div>
    </MotionConfig>
  );
}
