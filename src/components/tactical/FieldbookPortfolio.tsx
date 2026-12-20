import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Bot,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import {
  ARSENAL_PILLARS,
  CONTACT_LINKS,
  CREDENTIALS_LIST,
  EXPERIENCE_ITEMS,
  FLAGSHIP_PROJECTS,
  type FlagshipProject,
} from '../../data/tacticalData';
import { ProjectSchematic } from './FieldbookSchematics';
import { ArchitectureDrawer } from './ArchitectureDrawer';
import { AssistantDrawer } from './AssistantDrawer';

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'light';
  const savedTheme = window.localStorage.getItem('raoumair-theme');
  return savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light';
}

function fallbackCopy(text: string): void {
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  if (!copied) throw new Error('The browser did not allow copying to the clipboard.');
}

export default function FieldbookPortfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState<FlagshipProject | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState<string | null>(null);
  const featuredProject = FLAGSHIP_PROJECTS[0];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('raoumair-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    metaTheme?.setAttribute('content', theme === 'dark' ? '#0C1430' : '#2456E8');
  }, [theme]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const context = gsap.context(() => {
      gsap.from('.opening-spread .page-animate', {
        y: 18,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
      });

    }, rootRef);

    return () => context.revert();
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard access is unavailable.');
      }
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
    } catch {
      try {
        fallbackCopy(CONTACT_LINKS.email);
      } catch (error) {
        console.error('Unable to copy the contact email.', error);
        setCopyStatus(`Could not copy the address. Email ${CONTACT_LINKS.email} directly.`);
        return;
      }
    }

    setCopyStatus(`Copied ${CONTACT_LINKS.email}`);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyStatus(null), 2600);
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const subject = encodeURIComponent(`[raoumair.me] Inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
    window.location.href = `mailto:${CONTACT_LINKS.email}?subject=${subject}&body=${body}`;
    setFormStatus('Your email app should open with a draft. If it does not, use the direct email address.');
  };

  return (
    <div ref={rootRef} className="fieldbook">
      {copyStatus && (
        <div className="fieldbook-status" role="status" aria-live="polite">
          {copyStatus}
        </div>
      )}

      <header className="fieldbook-nav">
        <div className="fieldbook-shell fieldbook-nav__inner">
          <a className="fieldbook-brand" href="#top" aria-label="Rao Umair Ahmed, back to top">
            <span className="fieldbook-brand__stamp" aria-hidden="true">RU</span>
            <span>Rao Umair Ahmed</span>
          </a>

          <nav className="fieldbook-nav__links" aria-label="Portfolio index">
            <a href="#projects">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="fieldbook-nav__actions">
            <button
              type="button"
              className="fieldbook-nav__assistant"
              onClick={() => setAssistantOpen(true)}
              aria-label="Open portfolio assistant"
            >
              <Bot size={16} aria-hidden="true" />
              Ask
            </button>
            <button
              type="button"
              className="fieldbook-icon-button"
              onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a
              className="fieldbook-resume"
              href={CONTACT_LINKS.resume}
              download="Rao-Umair-Ahmed-Resume.pdf"
            >
              Résumé <Download size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="fieldbook-shell fieldbook-main">
        <div className="book-volume">
        <section className="book-spread opening-spread" aria-labelledby="profile-title">
          <div className="book-page book-page--profile">
            <div className="profile-copy page-animate">
              <h1 id="profile-title">Rao Umair Ahmed</h1>
              <p className="profile-role">AI security, systems &amp; full-stack engineering</p>
              <p className="profile-summary">
                Building real-time computer vision proctoring pipelines, SIEM threat detection
                architectures, and distributed C++ inference systems.
              </p>
              <p className="availability-note">
                <span className="availability-note__mark" aria-hidden="true" />
                Available for entry-level roles and internships · Class of 2027
              </p>
              <div className="fieldbook-actions">
                <a className="fieldbook-button fieldbook-button--primary" href="#contact">
                  Contact me <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a
                  className="fieldbook-button fieldbook-button--secondary"
                  href={CONTACT_LINKS.resume}
                  download="Rao-Umair-Ahmed-Resume.pdf"
                >
                  Download résumé <Download size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <dl className="profile-facts page-animate">
              <div className="profile-facts__row">
                <dt>Education</dt>
                <dd>BS Computer Science · Air University</dd>
              </div>
              <div className="profile-facts__row">
                <dt>Focus</dt>
                <dd>Security · AI · Systems</dd>
              </div>
              <div className="profile-facts__row">
                <dt>Location</dt>
                <dd>Rawalpindi / Islamabad</dd>
              </div>
            </dl>
            <div className="page-running-foot page-animate">
              <span>Profile</span>
              <span>01</span>
            </div>
          </div>

          <article className="book-page book-page--feature" aria-labelledby="featured-title">
            <div className="page-animate">
              <h2 className="feature-page__title" id="featured-title">{featuredProject.title}</h2>
              <p className="feature-page__summary">{featuredProject.summary}</p>
            </div>
            <div className="page-running-head page-animate">
              <span>Featured project</span>
              <span>{featuredProject.code}</span>
            </div>

            <div className="feature-page__visual page-animate">
              <ProjectSchematic projectId={featuredProject.id} />
            </div>

            <div className="feature-page__links page-animate">
              <button
                className="text-link"
                type="button"
                onClick={() => setSelectedProject(featuredProject)}
              >
                Read architecture notes <ArrowRight size={15} aria-hidden="true" />
              </button>
              <a
                className="text-link"
                href={featuredProject.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                Source <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <ol className="feature-index page-animate" aria-label="Project page index">
              {FLAGSHIP_PROJECTS.map((project, index) => (
                <li key={project.id}>
                  <a href={`#project-${project.id}`}>
                    <span className="feature-index__number">0{index + 1}</span>
                    <span className="feature-index__label">{project.domain.split('&')[0].trim()}</span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="page-running-foot page-animate">
              <span>Study 01 · Local inference</span>
              <span>02</span>
            </div>
          </article>
        </section>

        <section className="section-spread" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">Selected work</h2>
            <p>
              Four engineering projects across computer vision, defensive security, acoustic
              research, and systems programming. Open any page for its architecture and trade-offs.
            </p>
          </div>

          <nav className="project-index" aria-label="Jump to a project">
            {FLAGSHIP_PROJECTS.map((project, index) => (
              <a key={project.id} href={`#project-${project.id}`}>
                <span className="project-index__code">{project.code}</span>
                <span className="project-index__title">{project.title}</span>
              </a>
            ))}
          </nav>

          {FLAGSHIP_PROJECTS.map((project, index) => (
            <article
              className={`project-spread ${index % 2 === 1 ? 'project-spread--reverse' : ''}`}
              id={`project-${project.id}`}
              key={project.id}
              aria-labelledby={`project-title-${project.id}`}
            >
              <div className="project-page project-page--visual">
                <div className="folio-running-head">
                  <span>{project.code}</span>
                  <span>{project.domain}</span>
                </div>
                <figure className="project-page__drawing">
                  <ProjectSchematic projectId={project.id} />
                </figure>
                <ul className="project-tech-list" aria-label={`${project.title} technology`}>
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>

              <div className="project-page project-page--copy">
                <h3 id={`project-title-${project.id}`}>{project.title}</h3>
                <p className="project-page__domain">{project.domain}</p>
                <p>{project.summary}</p>
                <p className="field-label">{project.telemetryTag}</p>
                <div className="project-page__actions">
                  <button
                    className="text-link"
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Read architecture notes for ${project.title}`}
                  >
                    Architecture notes <ArrowRight size={15} aria-hidden="true" />
                  </button>
                  <a
                    className="text-link"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} on GitHub`}
                  >
                    GitHub <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  {project.liveUrl && (
                    <a
                      className="text-link"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open supporting details for ${project.title}`}
                    >
                      Supporting details <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
                <div className="folio-running-head project-page__folio">
                  <span>Project record</span>
                  <span>Page {String(index + 3).padStart(2, '0')}</span>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="section-spread" id="experience" aria-labelledby="experience-title">
          <div className="section-heading">
            <h2 id="experience-title">Experience &amp; education</h2>
            <p>Professional practice and academic background, with the original dates and details.</p>
          </div>

          <div className="record-grid">
            <div className="record-column">
              {EXPERIENCE_ITEMS.map((item) => (
                <article className="record-entry" key={item.role}>
                  <div className="record-entry__head">
                    <h3>{item.role}</h3>
                    <span className="record-entry__period">{item.period}</span>
                  </div>
                  <p className="record-entry__organization">{item.organization}</p>
                  <p>{item.summary}</p>
                  <ul className="record-entry__tags">
                    {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </article>
              ))}
            </div>

            <div className="record-column" id="credentials">
              <h3 className="skill-column__heading">Credentials</h3>
              <ul className="credential-list">
                {CREDENTIALS_LIST.map((credential) => (
                  <li key={credential.title}>
                    <a href={credential.href} target="_blank" rel="noreferrer">
                      <strong>{credential.title}</strong>
                      <span>{credential.issuer} · {credential.subtitle}</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section-spread" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <h2 id="skills-title">Working knowledge</h2>
            <p>Tools and methods grouped by the kinds of engineering work they support.</p>
          </div>
          <div className="skills-spread">
            {ARSENAL_PILLARS.map((pillar) => (
              <article className="skill-column" key={pillar.code}>
                <span className="skill-column__code">{pillar.code}</span>
                <h3>{pillar.title}</h3>
                <ul>
                  {pillar.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section-spread contact-spread" id="contact" aria-labelledby="contact-title">
          <div className="contact-page contact-page--intro">
            <div>
              <h2 id="contact-title">Let’s talk about the work.</h2>
              <p>
                Open to entry-level Cybersecurity / SOC, AI Engineering, and Systems Software
                internships or full-time opportunities.
              </p>
              <a className="contact-page__email" href={`mailto:${CONTACT_LINKS.email}`}>
                <Mail size={16} aria-hidden="true" /> {CONTACT_LINKS.email}
              </a>
            </div>

            <div>
              <div className="contact-socials">
                <a href={CONTACT_LINKS.github} target="_blank" rel="noreferrer">
                  <Github size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <a href={CONTACT_LINKS.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <button className="fieldbook-button fieldbook-button--secondary" type="button" onClick={handleCopyEmail}>
                  <Copy size={14} aria-hidden="true" /> Copy email
                </button>
              </div>
              <button
                className="text-link"
                type="button"
                onClick={() => setAssistantOpen(true)}
              >
                Ask about a project <Bot size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="contact-page contact-page--form">
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="contact-form__row">
                <div>
                  <label htmlFor="contact-name">Your name</label>
                  <input id="contact-name" name="name" type="text" autoComplete="name" required />
                </div>
                <div>
                  <label htmlFor="contact-email">Email address</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required />
                </div>
              </div>
              <div>
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Share a role, research topic, or engineering challenge."
                />
              </div>
              <div className="contact-form__foot">
                <button className="fieldbook-button fieldbook-button--primary" type="submit">
                  Open email draft <ArrowUpRight size={15} aria-hidden="true" />
                </button>
                <p className="contact-form__note" aria-live="polite">
                  {formStatus ?? 'This opens your email app; the message is not sent by the website.'}
                </p>
              </div>
            </form>
          </div>
        </section>
        </div>
      </main>

      <footer className="fieldbook-shell fieldbook-footer">
        <p>© {new Date().getFullYear()} Rao Umair Ahmed</p>
        <a href="#top">Back to the first page <ArrowUp size={14} aria-hidden="true" /></a>
      </footer>

      <ArchitectureDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
      <AssistantDrawer open={assistantOpen} onClose={() => setAssistantOpen(false)} />
    </div>
  );
}
