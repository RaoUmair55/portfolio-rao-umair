import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  Check,
  Copy,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Send,
  ShieldCheck,
  Sun,
  Terminal,
} from 'lucide-react';
import {
  ARSENAL_PILLARS,
  CONTACT_LINKS,
  CREDENTIALS_LIST,
  EXPERIENCE_ITEMS,
  FLAGSHIP_PROJECTS,
  type FlagshipProject,
} from '../../data/tacticalData';
import { ProjectSchematic } from './ProjectSchematics';
import { ArchitectureDrawer } from './ArchitectureDrawer';
import { AssistantDrawer } from './AssistantDrawer';

gsap.registerPlugin(ScrollTrigger);

const TARGET_ROLE_TEXT = 'AI SECURITY • SYSTEMS • FULL-STACK ENGINEER';
const DECODE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/•';

export default function TacticalPortfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const roleBadgeRef = useRef<HTMLSpanElement>(null);
  const bentoGridRef = useRef<HTMLDivElement>(null);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('raoumair-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  const [bentoHovering, setBentoHovering] = useState(false);
  const [selectedProject, setSelectedProject] = useState<FlagshipProject | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSent, setFormSent] = useState(false);

  // Sync theme attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('raoumair-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0A0A0C' : '#FAFAFA');
    }
  }, [theme]);

  // Choreographed GSAP Motion Architecture (wrapped in gsap.context with prefers-reduced-motion support)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      if (roleBadgeRef.current) roleBadgeRef.current.textContent = TARGET_ROLE_TEXT;
      return;
    }

    const ctx = gsap.context(() => {
      // Signature Interaction 2: Hero Stagger (y: 20 -> 0, opacity: 0 -> 1, power3.out, 0.08s stagger)
      gsap.from('.hero-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Subtle 0.6s character-decode animation on the role badge
      if (roleBadgeRef.current) {
        const state = { progress: 0 };
        gsap.to(state, {
          progress: 1,
          duration: 0.6,
          ease: 'none',
          onUpdate: () => {
            if (!roleBadgeRef.current) return;
            const resolvedCount = Math.floor(state.progress * TARGET_ROLE_TEXT.length);
            let out = '';
            for (let i = 0; i < TARGET_ROLE_TEXT.length; i++) {
              if (i < resolvedCount || TARGET_ROLE_TEXT[i] === ' ') {
                out += TARGET_ROLE_TEXT[i];
              } else {
                out += DECODE_CHARS[(i * 7 + Math.floor(state.progress * 31)) % DECODE_CHARS.length];
              }
            }
            roleBadgeRef.current.textContent = out;
          },
          onComplete: () => {
            if (roleBadgeRef.current) roleBadgeRef.current.textContent = TARGET_ROLE_TEXT;
          },
        });
      }

      // Signature Interaction 3: Scroll-Triggered Stagger for Project Cards (once: true)
      gsap.from('.bento-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.bento-grid-container',
          start: 'top 84%',
          once: true,
        },
      });

      // Scroll-Triggered Stagger for Experience, Credentials & Arsenal Rows (once: true)
      gsap.from('.timeline-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#experience',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.arsenal-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#stack',
          start: 'top 84%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Signature Interaction 1: Specular Glass Spotlight across the Bento project grid
  const handleBentoMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const grid = bentoGridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll<HTMLElement>('.spotlight-card');
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = CONTACT_LINKS.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get('name') ?? '');
    const email = String(form.get('email') ?? '');
    const message = String(form.get('message') ?? '');
    const subject = encodeURIComponent(`[raoumair.me] Inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
    window.location.href = `mailto:${CONTACT_LINKS.email}?subject=${subject}&body=${body}`;
    setFormSent(true);
  };

  return (
    <div ref={rootRef} className="relative min-h-screen">
      {/* Subtle Ambient Electric Indigo & Emerald Overhead Glow (Low-opacity, never loud) */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] z-0"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 0%, rgba(99, 102, 241, 0.08) 0%, rgba(16, 185, 129, 0.03) 45%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Copied Email Toast */}
      {copiedEmail && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full tactical-surface border border-[var(--accent-emerald)]/40 flex items-center gap-2 font-mono-tech text-xs text-[var(--accent-emerald)] shadow-lg"
        >
          <Check size={14} />
          <span>Copied {CONTACT_LINKS.email} to clipboard!</span>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════
          [FLOATING GLASS NAVBAR]
      ═══════════════════════════════════════════════════════════════════ */}
      <header className="fixed top-4 inset-x-0 z-40 px-4 flex justify-center pointer-events-none">
        <div className="pointer-events-auto w-full max-w-3xl rounded-full px-4 sm:px-5 h-12 tactical-surface border border-white/10 backdrop-blur-md flex items-center justify-between gap-3">
          <a
            href="#top"
            className="font-mono-tech text-xs sm:text-sm font-semibold tracking-tight text-[var(--text-primary)] flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--accent-emerald)]" />
            <span>RaoUmair.me</span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden sm:flex items-center gap-5 text-xs font-medium text-[var(--text-secondary)]"
          >
            <a href="#work" className="hover:text-[var(--text-primary)] transition-colors">
              Work
            </a>
            <a href="#experience" className="hover:text-[var(--text-primary)] transition-colors">
              Experience
            </a>
            <a href="#stack" className="hover:text-[var(--text-primary)] transition-colors">
              Stack
            </a>
            <a href="#contact" className="hover:text-[var(--text-primary)] transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="w-8 h-8 rounded-full border border-[var(--border-glass)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-top-highlight)] transition-colors"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            <a
              href={CONTACT_LINKS.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-canvas)] font-mono-tech text-[11px] font-semibold tracking-wider uppercase hover:opacity-90 transition-opacity"
            >
              <span>Resume</span>
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* ═══════════════════════════════════════════════════════════════════
            [HERO SECTION — ASYMMETRIC EDITORIAL SPLIT (65% / 35%)]
        ═══════════════════════════════════════════════════════════════════ */}
        <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column (65% -> 8/12 cols on lg) */}
            <div className="lg:col-span-8 space-y-6">
              {/* Live Telemetry Pill */}
              <div className="hero-reveal inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full tactical-surface">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  AVAILABLE FOR ENTRY-LEVEL ROLES &amp; INTERNSHIPS • CLASS OF 2027
                </span>
              </div>

              {/* Monospace Decode Role Badge */}
              <div className="hero-reveal">
                <span
                  ref={roleBadgeRef}
                  className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent-emerald)] block"
                >
                  {TARGET_ROLE_TEXT}
                </span>
              </div>

              {/* Headline */}
              <h1 className="hero-reveal text-4xl sm:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.06] m-0">
                Rao Umair Ahmed
              </h1>

              {/* Value Proposition */}
              <p className="hero-reveal text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed m-0">
                AI Security, Systems &amp; Full-Stack Engineer building real-time computer vision
                proctoring pipelines, SIEM threat detection architectures, and distributed C++
                inference engines.
              </p>

              {/* Action Bar */}
              <div className="hero-reveal flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent-emerald)] text-[#0A0A0C] text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <span>Explore Selected Work</span>
                  <ArrowRight size={15} />
                </a>

                <a
                  href={CONTACT_LINKS.resume}
                  download="Rao-Umair-Ahmed-Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg tactical-surface text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-top-highlight)] transition-colors"
                >
                  <Download size={15} className="text-[var(--text-secondary)]" />
                  <span>Download CV</span>
                </a>

                <div className="flex items-center gap-2 sm:ml-1">
                  <a
                    href={CONTACT_LINKS.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub Profile"
                    className="p-2.5 rounded-lg tactical-surface text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href={CONTACT_LINKS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn Profile"
                    className="p-2.5 rounded-lg tactical-surface text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    <Linkedin size={16} />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg tactical-surface font-mono-tech text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={13} className="text-[var(--accent-emerald)]" />
                        <span className="text-[var(--accent-emerald)]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>{CONTACT_LINKS.email}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column (35% -> 4/12 cols on lg): Live System Telemetry Card */}
            <div className="hero-reveal lg:col-span-4">
              <div className="tactical-surface rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-[var(--border-glass)] pb-3.5">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                    <Terminal size={13} className="text-[var(--accent-emerald)]" />
                    <span>LIVE SYSTEM TELEMETRY</span>
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--accent-emerald)]/10 text-[var(--accent-emerald)]">
                    NOMINAL
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin size={15} className="text-[var(--text-muted)] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Location
                      </div>
                      <div className="text-sm font-medium text-[var(--text-primary)]">
                        Rawalpindi / Islamabad, PK
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <GraduationCap size={15} className="text-[var(--text-muted)] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Academic Standing
                      </div>
                      <div className="text-sm font-medium text-[var(--text-primary)]">
                        BSCS 7th Sem • Air University
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck size={15} className="text-[var(--text-muted)] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        Core Domains
                      </div>
                      <div className="text-sm font-medium text-[var(--text-primary)]">
                        SOC / PenTest • Deep Learning • Full-Stack
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--border-glass)]">
                  <button
                    type="button"
                    onClick={() => setAssistantOpen(true)}
                    className="w-full py-2.5 px-4 rounded-lg border border-[var(--border-glass)] hover:border-[var(--accent-emerald)]/50 bg-white/[0.02] hover:bg-[var(--accent-emerald)]/10 flex items-center justify-between text-xs font-mono-tech uppercase tracking-wider text-[var(--text-primary)] transition-all"
                  >
                    <span className="flex items-center gap-2">
                      <Bot size={14} className="text-[var(--accent-emerald)]" />
                      <span>Launch AI Portfolio Assistant</span>
                    </span>
                    <ArrowUpRight size={14} className="text-[var(--text-secondary)]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            [SELECTED WORK — ASYMMETRIC BENTO GRID]
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="work" className="py-20 border-t border-[var(--border-glass)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent-emerald)] block mb-2">
                01 // SELECTED WORK
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] m-0">
                Flagship Systems &amp; Research
              </h2>
            </div>
            <p className="text-sm text-[var(--text-secondary)] max-w-md m-0">
              Four core engineering builds across real-time computer vision, SIEM threat detection,
              acoustic forensics, and distributed C++ systems.
            </p>
          </div>

          <div
            ref={bentoGridRef}
            onMouseMove={handleBentoMouseMove}
            onMouseEnter={() => setBentoHovering(true)}
            onMouseLeave={() => setBentoHovering(false)}
            className={`bento-grid-container grid grid-cols-1 lg:grid-cols-3 gap-6 ${
              bentoHovering ? 'bento-grid-active' : ''
            }`}
          >
            {FLAGSHIP_PROJECTS.map((project) => (
              <article
                key={project.id}
                className={`bento-reveal spotlight-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 ${
                  project.span === 'wide' ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div className="space-y-5 relative z-10">
                  {/* Top Metadata Bar */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      {project.code}
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-emerald)]">
                      {project.telemetryTag}
                    </span>
                  </div>

                  {/* Custom Technical Schematic Header */}
                  <ProjectSchematic projectId={project.id} />

                  {/* Title & Summary */}
                  <div>
                    <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                      {project.summary}
                    </p>
                  </div>
                </div>

                {/* Stack Pills + Inspect Architecture Trigger */}
                <div className="space-y-4 pt-2 relative z-10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded border border-[var(--border-glass)] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[var(--border-glass)] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[var(--text-primary)] hover:text-[var(--accent-emerald)] transition-colors"
                    >
                      <span>Inspect Architecture</span>
                      <ArrowRight size={14} />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} repository on GitHub`}
                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <Github size={16} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            [EXPERIENCE & VERIFIED CREDENTIALS — STRUCTURED SWISS TIMELINE]
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="experience" className="py-20 border-t border-[var(--border-glass)]">
          <div className="mb-12">
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent-emerald)] block mb-2">
              02 // EXPERIENCE &amp; CREDENTIALS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] m-0">
              Background &amp; Verification
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Experience & Education Timeline */}
            <div className="lg:col-span-7 space-y-5">
              {EXPERIENCE_ITEMS.map((item) => (
                <div
                  key={item.role}
                  className="timeline-reveal tactical-surface rounded-2xl p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-emerald)]">
                      {item.period}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {item.organization}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] m-0">
                    {item.role}
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                    {item.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded border border-[var(--border-glass)] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Verified Credentials Glass Badges */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-3.5 content-start">
              {CREDENTIALS_LIST.map((cred) => (
                <a
                  key={cred.title}
                  href={cred.href}
                  target="_blank"
                  rel="noreferrer"
                  className="timeline-reveal tactical-surface rounded-xl p-4 flex items-center justify-between gap-4 hover:border-[var(--accent-emerald)]/40 transition-colors group"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg border border-[var(--border-glass)] flex items-center justify-center text-[var(--accent-emerald)] shrink-0">
                      <Award size={16} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-emerald)] transition-colors">
                        {cred.title}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                        {cred.subtitle}
                      </div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)] mt-1">
                        {cred.issuer}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-[var(--text-muted)] group-hover:text-[var(--accent-emerald)] shrink-0 transition-colors"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            [TECHNICAL ARSENAL — 3-PILLAR BENTO MATRIX]
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="stack" className="py-20 border-t border-[var(--border-glass)]">
          <div className="mb-12">
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent-emerald)] block mb-2">
              03 // TECHNICAL ARSENAL
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] m-0">
              Engineering Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARSENAL_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="arsenal-reveal tactical-surface rounded-2xl p-6 flex flex-col justify-between gap-6"
              >
                <div>
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent-emerald)] block mb-2">
                    {pillar.code}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--text-primary)] mb-5">
                    {pillar.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {pillar.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono-tech text-xs px-3 py-1.5 rounded-md border border-[var(--border-glass)] text-[var(--text-primary)] bg-white/[0.02]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            [MINIMALIST FOOTER & DIRECT CONTACT]
        ═══════════════════════════════════════════════════════════════════ */}
        <section id="contact" className="py-20 border-t border-[var(--border-glass)]">
          <div className="tactical-surface rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent-emerald)] block mb-3">
                  04 // DIRECT CONTACT
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug mb-4">
                  Interested in building resilient, intelligent systems together?
                </h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                  Open to entry-level Cybersecurity / SOC, AI Engineering, and Systems Software
                  internships or full-time opportunities.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full sm:w-auto inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg border border-[var(--border-glass)] hover:border-[var(--accent-emerald)]/50 font-mono-tech text-xs text-[var(--text-primary)] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Mail size={14} className="text-[var(--accent-emerald)]" />
                    <span>{CONTACT_LINKS.email}</span>
                  </span>
                  {copiedEmail ? (
                    <span className="text-[var(--accent-emerald)]">Copied!</span>
                  ) : (
                    <Copy size={13} className="text-[var(--text-muted)]" />
                  )}
                </button>

                <div className="flex items-center gap-4 pt-1 font-mono-tech text-xs text-[var(--text-secondary)]">
                  <a
                    href={CONTACT_LINKS.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
                  >
                    <Github size={14} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={CONTACT_LINKS.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
                  >
                    <Linkedin size={14} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Compact Contact Form */}
            <form onSubmit={handleContactSubmit} className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-glass)] bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-emerald)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-glass)] bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-emerald)]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share role details, research topic, or engineering challenge..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-glass)] bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-emerald)] resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent-emerald)] text-[#0A0A0C] text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <Send size={14} />
                  <span>Send Message</span>
                </button>
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {formSent
                    ? 'Draft opened in your email client.'
                    : 'Direct mailto dispatch • raoumair554@gmail.com'}
                </span>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-[var(--border-glass)] py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-xs text-[var(--text-muted)]">
          <span>© {new Date().getFullYear()} Rao Umair Ahmed • raoumair.me</span>
          <span>Tactical Systems &amp; Quiet Precision</span>
        </div>
      </footer>

      {/* Slide-Over Project Architecture Drawer */}
      <ArchitectureDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Slide-Over RAG Portfolio Assistant Drawer (closed by default) */}
      <AssistantDrawer
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
      />
    </div>
  );
}
