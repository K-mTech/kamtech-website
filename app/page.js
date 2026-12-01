import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Code2,
  Database,
  Globe2,
  Layers3,
  LockKeyhole,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  FAQAccordion,
  ProjectGallery,
  ReasonIcon,
  Reveal,
  ServiceIcon,
  SiteNavigation,
  ContactForm,
  Brand,
} from "@/components/site-client";
import {
  faqs,
  processSteps,
  reasons,
  services,
  solutions,
  technologyGroups,
} from "@/data/site-content";
import { getWhatsAppUrl, siteConfig } from "@/data/site-config";

const solutionIcons = [Layers3, Globe2, Sparkles, Smartphone];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading${light ? " section-heading--light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function HeroVisual() {
  return (
    <div
      className="hero-visual"
      role="img"
      aria-label="KamTech software workspace illustration"
    >
      <div className="hero-visual__grid" />
      <div className="hero-visual__halo hero-visual__halo--one" />
      <div className="hero-visual__halo hero-visual__halo--two" />
      <div className="hero-orbit hero-orbit--one" />
      <div className="hero-orbit hero-orbit--two" />
      <div className="hero-visual__logo">
        <Image
          src={siteConfig.logo}
          alt="KamTech logo"
          width={184}
          height={184}
          priority
          sizes="184px"
        />
      </div>
      <div className="hero-console">
        <div className="hero-console__top">
          <div className="window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span>kamtech / solutions</span>
          <span className="console-status">
            <i /> BUILDING
          </span>
        </div>
        <div className="hero-console__body">
          <div className="console-code" aria-hidden="true">
            <span>01</span> <b>const</b> solution = <em>businessNeed</em>;
          </div>
          <div className="console-code" aria-hidden="true">
            <span>02</span> solution.<b>design</b> = <em>peopleFirst</em>;
          </div>
          <div className="console-code" aria-hidden="true">
            <span>03</span> solution.<b>deploy</b> = <em>secureAndReady</em>;
          </div>
          <div className="console-progress">
            <span />
          </div>
          <div className="console-footer">
            <span><Check size={13} /> Practical by design</span>
            <span>01 / 03</span>
          </div>
        </div>
      </div>
      <div className="floating-note floating-note--top">
        <span className="floating-note__icon"><Code2 size={17} /></span>
        <span><b>Built for people</b><small>Designed around your work</small></span>
      </div>
      <div className="floating-note floating-note--bottom">
        <span className="floating-note__icon floating-note__icon--green">
          <ShieldCheck size={17} />
        </span>
        <span><b>Secure foundations</b><small>Thoughtful from day one</small></span>
      </div>
      <div className="hero-visual__caption">
        <i /> SOFTWARE <span>/</span> SYSTEMS <span>/</span> DIGITAL
      </div>
    </div>
  );
}

function AboutVisual() {
  return (
    <div
      className="about-visual"
      role="img"
      aria-label="Illustration of connected business systems"
    >
      <div className="about-visual__topline">
        <span>CONNECTED SYSTEMS</span>
        <span><i /> LIVE VIEW</span>
      </div>
      <div className="about-map">
        <div className="map-line map-line--one" />
        <div className="map-line map-line--two" />
        <div className="map-line map-line--three" />
        <div className="map-node map-node--central">
          <Image
            src={siteConfig.logo}
            alt=""
            width={72}
            height={72}
            aria-hidden="true"
            sizes="72px"
          />
        </div>
        <div className="map-node map-node--people"><Layers3 size={19} /></div>
        <div className="map-node map-node--data"><Database size={19} /></div>
        <div className="map-node map-node--secure"><LockKeyhole size={19} /></div>
        <div className="map-node map-node--web"><Globe2 size={19} /></div>
      </div>
      <div className="about-visual__bottom">
        <span>One clear direction</span>
        <span className="about-visual__signal"><i /><i /><i /><i /><i /></span>
      </div>
    </div>
  );
}

function Footer() {
  const socials = Object.entries(siteConfig.social).filter(([, url]) => Boolean(url));

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>Building software and digital solutions for a smarter future.</p>
            {socials.length > 0 && (
              <div className="social-links" aria-label="Social media">
                {socials.map(([network, url]) => (
                  <a
                    href={url}
                    key={network}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`KamTech on ${network}`}
                  >
                    {network}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="footer-column">
            <h2>Company</h2>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <a href="#technology">Technologies</a>
            <a href="#process">Our process</a>
            <a href="#faq">FAQ</a>
          </div>
          <div className="footer-column footer-column--contact">
            <h2>Contact</h2>
            {siteConfig.email ? (
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            ) : (
              <span>Official contact details coming soon</span>
            )}
            {siteConfig.phone && <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>}
            {siteConfig.whatsapp && (
              <a
                href={getWhatsAppUrl()}
                rel="noopener noreferrer"
                target="_blank"
              >
                WhatsApp: {siteConfig.whatsapp}
              </a>
            )}
            {siteConfig.address && <span>{siteConfig.address}</span>}
            <a className="footer-project-link" href="#contact">
              Discuss a project <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {siteConfig.copyrightYear} KamTech. All rights reserved.</span>
          <span className="footer-bottom__note">Technology • Software • Innovation</span>
          <a href="#home">Back to top <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  const siteUrl =
    siteConfig.url || process.env.RENDER_EXTERNAL_URL || "";
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    description: siteConfig.description,
    ...(siteUrl ? { url: siteUrl } : {}),
    ...(siteUrl
      ? { logo: new URL(siteConfig.logo, siteUrl).toString() }
      : {}),
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteNavigation />
      <main id="main-content">
        <section className="hero section-dark" id="home">
          <div className="hero-background" aria-hidden="true">
            <div className="hero-background__glow" />
            <div className="hero-background__grid" />
          </div>
          <div className="container hero__layout">
            <div className="hero-copy">
              <Reveal>
                <span className="hero-kicker">
                  <i /> SOFTWARE <span>•</span> TECHNOLOGY <span>•</span> INNOVATION
                </span>
                <h1>
                  We build digital solutions that move{" "}
                  <span>businesses forward.</span>
                </h1>
                <p className="hero-description">
                  KamTech develops modern software, websites, business systems and
                  digital solutions that help organizations work smarter, grow
                  faster and operate securely.
                </p>
                <div className="hero-actions">
                  <a className="button" href="#contact">
                    Start a project <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                  <a className="button button--quiet" href="#services">
                    Explore our services <ArrowRight size={17} aria-hidden="true" />
                  </a>
                </div>
                <div className="hero-proof">
                  <span><Check size={14} /> Practical solutions</span>
                  <span><Check size={14} /> Built around your needs</span>
                  <span><Check size={14} /> Clear delivery process</span>
                </div>
              </Reveal>
            </div>
            <Reveal className="hero-visual-wrap" delay={0.12}>
              <HeroVisual />
            </Reveal>
          </div>
          <div className="container hero-bottom">
            <span>Technology for the way you work.</span>
            <a href="#about" aria-label="Scroll to About KamTech">
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <span>01 — 07</span>
          </div>
        </section>

        <section className="brand-strip" aria-label="KamTech focus areas">
          <div className="container brand-strip__inner">
            <span>Purposeful technology</span>
            <i />
            <span>Business systems</span>
            <i />
            <span>Secure foundations</span>
            <i />
            <span>Thoughtful delivery</span>
          </div>
        </section>

        <section className="section section-about" id="about">
          <div className="container about-layout">
            <Reveal>
              <AboutVisual />
            </Reveal>
            <Reveal className="about-copy" delay={0.1}>
              <span className="eyebrow">01 / ABOUT KAMTECH</span>
              <h2>Technology built around your business.</h2>
              <p className="lead">
                Great technology starts with understanding what people need to
                get done.
              </p>
              <p>
                KamTech focuses on practical digital solutions for organizations,
                businesses and individuals. From a focused website to a connected
                business system, the work begins with your goals and the people
                who will use it.
              </p>
              <p>
                Software, data, security and deployment come together in a
                considered process—so your solution is useful today and ready to
                improve tomorrow.
              </p>
              <div className="about-points">
                <span><Check size={15} /> Clear requirements</span>
                <span><Check size={15} /> Useful by design</span>
                <span><Check size={15} /> Ready to evolve</span>
              </div>
              <a className="text-link" href="#process">
                Learn more about KamTech <ArrowRight size={16} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </section>

        <section className="section section-services section-soft" id="services">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="02 / SERVICES"
                title="What we build"
                description="Technology that makes everyday work clearer, simpler and more effective."
              />
            </Reveal>
            <div className="service-grid">
              {services.map((service, index) => (
                <Reveal key={service.number} delay={(index % 4) * 0.045}>
                  <article className="service-card">
                    <div className="service-card__top">
                      <span className="service-card__icon">
                        <ServiceIcon name={service.icon} />
                      </span>
                      <span className="service-card__number">{service.number}</span>
                    </div>
                    <span className="service-card__tag">{service.tag}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a href="#contact" aria-label={`Discuss ${service.title}`}>
                      Explore service <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="services-note">
              <span>Have a specific challenge in mind?</span>
              <a href="#contact">Let’s talk it through <ArrowRight size={15} /></a>
            </div>
          </div>
        </section>

        <section className="section section-solutions" id="solutions">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="03 / SOLUTIONS"
                title="Useful technology for different needs."
                description="Every organization is different. We shape solutions around the people, processes and outcomes that matter to you."
              />
            </Reveal>
            <div className="solution-grid">
              {solutions.map((solution, index) => {
                const Icon = solutionIcons[index];
                return (
                  <Reveal key={solution.index} delay={index * 0.06}>
                    <article className="solution-card">
                      <div className="solution-card__top">
                        <span className="solution-card__letter">{solution.index}</span>
                        <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                      </div>
                      <h3>{solution.title}</h3>
                      <p>{solution.description}</p>
                      <ul>
                        {solution.items.map((item) => (
                          <li key={item}><Check size={14} /> {item}</li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section section-projects section-dark" id="projects">
          <div className="section-dark__glow" aria-hidden="true" />
          <div className="container projects-container">
            <Reveal>
              <SectionHeading
                eyebrow="04 / PROJECT CONCEPTS"
                title="Selected project concepts."
                description="A preview of the kinds of digital experiences KamTech can shape. These are illustrative concepts, not completed client work."
                light
              />
            </Reveal>
            <ProjectGallery />
            <p className="projects-disclaimer">
              Project examples are demonstrative concepts. Verified client projects
              will be added with permission.
            </p>
          </div>
        </section>

        <section className="section section-showcase" id="technology-video">
          <div className="container showcase-layout">
            <Reveal>
              <div
                className="showcase-preview"
                role="img"
                aria-label="Illustrative animated view of a connected software system"
              >
                <div className="showcase-preview__grid" />
                <div className="showcase-preview__toolbar">
                  <span><i /><i /><i /></span>
                  <span>PRODUCT / SYSTEM OVERVIEW</span>
                  <span>01 — 04</span>
                </div>
                <div className="showcase-flow">
                  <div className="showcase-flow__node showcase-flow__node--source">
                    <Layers3 size={20} />
                    <span>BUSINESS NEED</span>
                  </div>
                  <div className="showcase-flow__line"><i /></div>
                  <div className="showcase-flow__node showcase-flow__node--core">
                    <Image
                      src={siteConfig.logo}
                      alt=""
                      width={68}
                      height={68}
                      sizes="68px"
                    />
                    <span>CONNECTED SYSTEM</span>
                  </div>
                  <div className="showcase-flow__line"><i /></div>
                  <div className="showcase-flow__node showcase-flow__node--result">
                    <Check size={20} />
                    <span>USEFUL OUTCOME</span>
                  </div>
                </div>
                <div className="showcase-preview__footer">
                  <span><i /> DESIGNED WITH PURPOSE</span>
                  <span>KamTech / Digital solutions</span>
                </div>
                <span className="showcase-badge"><i /> SYSTEM FLOW</span>
              </div>
            </Reveal>
            <Reveal className="showcase-copy" delay={0.1}>
              <span className="eyebrow">A CLEARER VIEW OF WHAT’S POSSIBLE</span>
              <h2>Technology should make the next step easier.</h2>
              <p>
                A good system connects the people, information and processes
                behind your work. KamTech starts with the real-world need, then
                shapes a digital solution around it.
              </p>
              <a className="text-link" href="#process">
                See how we work <ArrowRight size={16} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </section>

        <section className="section section-technology" id="technology">
          <div className="container technology-layout">
            <Reveal className="technology-copy">
              <span className="eyebrow">05 / TECHNOLOGY</span>
              <h2>The right tools for the job.</h2>
              <p>
                A thoughtful technology choice supports the product, the people
                who maintain it and the outcomes it needs to deliver.
              </p>
              <a className="text-link" href="#contact">
                Talk about your project <ArrowRight size={16} aria-hidden="true" />
              </a>
              <div className="technology-note">
                <Sparkles size={16} aria-hidden="true" />
                <span>Technology choices are made to fit each project.</span>
              </div>
            </Reveal>
            <Reveal className="technology-stack" delay={0.12}>
              <div className="technology-stack__header">
                <div>
                  <span>THE TOOLKIT</span>
                  <h3>Built with purpose.</h3>
                </div>
                <div className="stack-mark" aria-hidden="true"><Code2 size={20} /></div>
              </div>
              <div className="technology-groups">
                {technologyGroups.map((group, index) => (
                  <div className="technology-group" key={group.title}>
                    <div className="technology-group__heading">
                      <span>0{index + 1}</span>
                      <div>
                        <h4>{group.title}</h4>
                        <p>{group.detail}</p>
                      </div>
                    </div>
                    <div className="tag-list">
                      {group.items.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="technology-stack__footer">
                <span><i /> OPEN TO THE RIGHT APPROACH</span>
                <span>KamTech / Toolkit</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section section-why section-soft" id="why-kamtech">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="06 / WHY KAMTECH"
                title="A thoughtful partner for your next step."
                description="Strong digital work is more than code. It takes clear priorities, useful design and a reliable path from idea to release."
              />
            </Reveal>
            <div className="reason-grid">
              {reasons.map((reason, index) => (
                <Reveal key={reason.title} delay={(index % 3) * 0.055}>
                  <article className="reason-card">
                    <span className="reason-card__icon">
                      <ReasonIcon name={reason.icon} />
                    </span>
                    <h3>{reason.title}</h3>
                    <p>{reason.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-process" id="process">
          <div className="container">
            <Reveal>
              <SectionHeading
                eyebrow="07 / OUR PROCESS"
                title="From first conversation to launch."
                description="A clear, collaborative process helps turn a complex idea into useful software."
              />
            </Reveal>
            <div className="process-grid">
              {processSteps.map((step, index) => (
                <Reveal key={step.number} delay={(index % 4) * 0.045}>
                  <article className="process-step">
                    <div className="process-step__marker">
                      <span>{step.number}</span>
                      {index < processSteps.length - 1 && <i />}
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-statistics section-dark" id="milestones">
          <div className="container statistics-layout">
            <Reveal className="statistics-copy">
              <span className="eyebrow">IN GOOD COMPANY</span>
              <h2>Real work. Real outcomes. Verified together.</h2>
              <p>
                KamTech will share measurable milestones here as they are
                confirmed. We don’t publish unverified numbers.
              </p>
            </Reveal>
            <div className="statistics-grid">
              {siteConfig.statistics.map((statistic, index) => (
                <Reveal key={statistic.label} delay={index * 0.05}>
                  <div className="statistic-card">
                    <strong>{statistic.value}</strong>
                    <span>{statistic.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-testimonials" id="testimonials">
          <div className="container testimonial-layout">
            <Reveal>
              <span className="eyebrow">CLIENT PERSPECTIVES</span>
              <h2>Trust is earned through the work.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="testimonial-placeholder">
                <span className="testimonial-placeholder__icon"><Sparkles size={19} /></span>
                <div>
                  <strong>Thoughtful feedback belongs to real clients.</strong>
                  <p>
                    Approved testimonials will appear here when they are
                    available. No client names or quotes are invented.
                  </p>
                </div>
                <ChevronRight className="testimonial-placeholder__arrow" size={20} />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section section-faq section-soft" id="faq">
          <div className="container faq-layout">
            <Reveal className="faq-intro">
              <span className="eyebrow">ANSWERS, UP FRONT</span>
              <h2>Questions worth asking.</h2>
              <p>
                A few helpful details about how KamTech approaches software and
                digital projects.
              </p>
              <a className="text-link" href="#contact">
                Ask us something else <ArrowRight size={16} aria-hidden="true" />
              </a>
            </Reveal>
            <Reveal className="faq-content" delay={0.08}>
              <FAQAccordion items={faqs} />
            </Reveal>
          </div>
        </section>

        <section className="section section-contact section-dark" id="contact">
          <div className="contact-glow" aria-hidden="true" />
          <div className="container contact-layout">
            <Reveal className="contact-copy">
              <span className="eyebrow">LET’S TALK</span>
              <h2>Let’s build something great.</h2>
              <p>
                Have a software idea, business problem or digital project? Talk
                to KamTech about turning it into a practical technology solution.
              </p>
              <div className="contact-points">
                <div>
                  <span className="contact-point-icon"><ArrowRight size={16} /></span>
                  <span><b>Start with the problem</b><small>Tell us what you want to improve.</small></span>
                </div>
                <div>
                  <span className="contact-point-icon"><Check size={16} /></span>
                  <span><b>Get a clear next step</b><small>Discuss scope, priorities and fit.</small></span>
                </div>
              </div>
              <div className="contact-detail">
                {siteConfig.email ? (
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                ) : (
                  <span>Official contact email will be added when confirmed.</span>
                )}
                {siteConfig.whatsapp && (
                  <a
                    href={getWhatsAppUrl()}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    WhatsApp: {siteConfig.whatsapp}
                  </a>
                )}
              </div>
            </Reveal>
            <Reveal className="contact-form-wrap" delay={0.1}>
              <div className="contact-form-heading">
                <span>PROJECT ENQUIRY</span>
                <span><i /> STEP 01 / 01</span>
              </div>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
      />
    </>
  );
}
