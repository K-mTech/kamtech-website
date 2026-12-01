"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  Database,
  Globe2,
  Layers3,
  LockKeyhole,
  Menu,
  MessageCircle,
  Network,
  Settings2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, projectFilters, projects } from "@/data/site-content";
import { getWhatsAppUrl, siteConfig } from "@/data/site-config";

const serviceIcons = {
  code: Code2,
  web: Globe2,
  mobile: Smartphone,
  systems: Layers3,
  database: Database,
  security: ShieldCheck,
  cloud: Cloud,
  automation: Settings2,
};

const reasonIcons = {
  focus: Sparkles,
  modern: Code2,
  grow: ArrowUpRight,
  secure: LockKeyhole,
  communicate: Network,
  people: Check,
};

export function Brand({ compact = false }) {
  return (
    <Link
      className={`brand${compact ? " brand--compact" : ""}`}
      href="#home"
      aria-label="KamTech home"
    >
      <Image
        className="brand__logo"
        src={siteConfig.logo}
        alt="KamTech logo"
        width={58}
        height={58}
        priority
      />
      <span className="brand__name">
        Kam<span>Tech</span>
      </span>
    </Link>
  );
}

export function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setCompact(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${compact ? " site-header--compact" : ""}`}>
      <div className="container site-header__inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="button button--small header-cta" href="#contact">
          Start a project <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <div className="mobile-nav__inner">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} onClick={closeMenu}>
                  {item.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              ))}
              <Link
                className="button"
                href="#contact"
                onClick={closeMenu}
              >
                Start a project <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ServiceIcon({ name, size = 22 }) {
  const Icon = serviceIcons[name] ?? Code2;
  return <Icon size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function ReasonIcon({ name }) {
  const Icon = reasonIcons[name] ?? Check;
  return <Icon size={21} strokeWidth={1.7} aria-hidden="true" />;
}

function ProjectArtwork({ variant }) {
  return (
    <div className={`project-art project-art--${variant}`} aria-hidden="true">
      <div className="project-art__window">
        <div className="project-art__topbar">
          <span />
          <span />
          <span />
          <i />
        </div>
        <div className="project-art__body">
          <div className="project-art__sidebar">
            <b />
            <b />
            <b />
            <b />
          </div>
          <div className="project-art__content">
            <div className="project-art__heading" />
            <div className="project-art__metric-row">
              <i />
              <i />
              <i />
            </div>
            <div className="project-art__chart">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
      <div className="project-art__orb" />
    </div>
  );
}

export function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const reduceMotion = useReducedMotion();
  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.filter === activeFilter);

  return (
    <>
      <div className="project-filters" aria-label="Filter project concepts">
        {projectFilters.map((filter) => (
          <button
            key={filter}
            className={`filter-chip${activeFilter === filter ? " is-active" : ""}`}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <motion.div layout className="project-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleProjects.map((project) => (
            <motion.article
              className="project-card"
              key={project.title}
              layout
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 10 }}
              transition={{ duration: 0.28 }}
            >
              <ProjectArtwork variant={project.visual} />
              <div className="project-card__content">
                <div className="project-card__meta">
                  <span>{project.category}</span>
                  <span className="concept-label">Concept</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
                <span className="project-card__note">
                  Illustrative concept, not a client delivery
                </span>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

export function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-answer-${index}`;

        return (
          <div className={`faq-item${isOpen ? " is-open" : ""}`} key={item.question}>
            <h3>
              <button
                className="faq-question"
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                <span>{item.question}</span>
                <ChevronDown
                  className="faq-chevron"
                  size={19}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  className="faq-answer"
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                >
                  <p>{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function ContactForm() {
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const delivery = event.nativeEvent.submitter?.value ?? "whatsapp";

    if (!form.reportValidity()) {
      return;
    }

    if (delivery === "email" && !siteConfig.email) {
      setFeedback({
        type: "error",
        message:
          "The official KamTech contact email has not been configured, so this request cannot be sent yet.",
      });
      return;
    }

    if (delivery === "whatsapp" && !siteConfig.whatsapp) {
      setFeedback({
        type: "error",
        message:
          "The official KamTech WhatsApp number has not been configured, so this request cannot be sent yet.",
      });
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const requestDetails = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Company: ${company || "Not provided"}`,
      `Service: ${service}`,
      "",
      message,
    ].join("\n");

    if (delivery === "email") {
      const subject = encodeURIComponent(`Project request from ${name}`);
      const body = encodeURIComponent(requestDetails);
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      setFeedback({
        type: "success",
        message: "Your email app is opening. Review the request and send it to contact KamTech.",
      });
      return;
    }

    window.location.href = getWhatsAppUrl(requestDetails);
    setFeedback({
      type: "success",
      message:
        "WhatsApp is opening with your request. Review it and press Send to contact KamTech.",
    });
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="form-field">
          <span>Full name <b aria-hidden="true">*</b></span>
          <input autoComplete="name" name="name" required />
        </label>
        <label className="form-field">
          <span>Email address <b aria-hidden="true">*</b></span>
          <input
            autoComplete="email"
            name="email"
            required
            type="email"
          />
        </label>
        <label className="form-field">
          <span>Phone <small>Optional</small></span>
          <input autoComplete="tel" name="phone" type="tel" />
        </label>
        <label className="form-field">
          <span>Company <small>Optional</small></span>
          <input autoComplete="organization" name="company" />
        </label>
        <label className="form-field form-field--full">
          <span>What do you need help with? <b aria-hidden="true">*</b></span>
          <select name="service" defaultValue="" required>
            <option disabled value="">
              Choose a service
            </option>
            <option>Web development</option>
            <option>Software development</option>
            <option>Mobile application</option>
            <option>Business system</option>
            <option>Database solution</option>
            <option>Cybersecurity</option>
            <option>Cloud & deployment</option>
            <option>Other</option>
          </select>
        </label>
        <label className="form-field form-field--full">
          <span>Tell us about your project <b aria-hidden="true">*</b></span>
          <textarea
            minLength={12}
            name="message"
            placeholder="A few details about your goals, users or timeline..."
            required
            rows={5}
          />
        </label>
      </div>
      <div className="form-submit-row">
        <button className="button" name="delivery" type="submit" value="whatsapp">
          Send via WhatsApp <MessageCircle size={17} aria-hidden="true" />
        </button>
        <button
          className="button button--quiet"
          name="delivery"
          type="submit"
          value="email"
        >
          Send by email <ArrowRight size={17} aria-hidden="true" />
        </button>
        <span className="form-privacy">
          Review the prepared message and press Send in WhatsApp or your email app.
        </span>
      </div>
      <p
        className={`form-feedback${feedback ? ` form-feedback--${feedback.type}` : ""}`}
        aria-live="polite"
        role={feedback?.type === "error" ? "alert" : "status"}
      >
        {feedback?.message ?? ""}
      </p>
    </form>
  );
}

export function ArrowLink({ href, children, className = "" }) {
  return (
    <Link className={`text-link ${className}`} href={href}>
      {children}
      <ArrowDownRight size={17} aria-hidden="true" />
    </Link>
  );
}
