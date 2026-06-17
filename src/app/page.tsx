import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { LinkButton } from "@/components/LinkButton";
import { projects, proofItems, services } from "@/data/site";

const serviceIcons = [
  "lucide:camera",
  "lucide:scissors",
  "lucide:audio-waveform",
  "lucide:image",
  "lucide:clapperboard",
  "lucide:smartphone"
];

const workVisualClasses = [
  "work-card--wide",
  "work-card--detail",
  "work-card--studio"
];

const credibilityCards = [
  {
    text:
      "Production quality is treated as a baseline, from planning and capture through final delivery.",
    name: "Brand Partner",
    role: "Campaign content review",
    icon: "lucide:user-round"
  },
  {
    text:
      "Every edit is shaped around pace, clarity, platform fit, and the way people actually watch.",
    name: "Creative Partner",
    role: "Post-production collaboration",
    icon: "lucide:badge-check"
  },
  {
    text:
      "Projects stay organized through brief, review, refinements, exports, and handoff.",
    name: "Content Team",
    role: "Multi-platform delivery",
    icon: "lucide:users-round"
  }
];

export default function HomePage() {
  const featuredServices = services.slice(0, 6);
  const featuredProjects = projects.slice(0, 3);

  return (
    <main className="home-page">
      <section className="home-hero page-container" aria-labelledby="home-hero-title">
        <div className="home-hero__copy">
          <p className="section-kicker">
            <span aria-hidden="true" />
            Media production & post-production
          </p>

          <h1 id="home-hero-title">
            <span>Premium media</span>
            <span className="desktop-line">for brands, creators,</span>
            <span className="desktop-line">and artists.</span>
            <span className="mobile-line">for brands,</span>
            <span className="mobile-line">creators, and</span>
            <span className="mobile-line">artists.</span>
          </h1>

          <p className="home-hero__lede">
            We create, edit, and deliver platform-ready video, audio, photo,
            reels, and social content.
          </p>

          <div className="home-hero__actions">
            <Link className="button button--dark button--square" href="/contact">
              Start a Project
              <Icon icon="lucide:arrow-right" aria-hidden="true" />
            </Link>
            <Link className="showreel-link" href="/work">
              Watch Showreel
              <Icon icon="lucide:play" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="showreel-card" aria-label="Konfed Media showreel preview">
          <Image
            src="/assets/images/home-hero-production.png"
            alt="Cinema camera and post-production timeline in a dark studio"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 52vw"
          />
          <div className="showreel-card__shade" />
          <button className="showreel-card__play" type="button" aria-label="Play showreel">
            <span aria-hidden="true">&#9654;</span>
          </button>
          <div className="showreel-card__meta" aria-hidden="true">
            <span>Showreel / 2026</span>
            <span>Video <b>&bull;</b> Audio <b>&bull;</b> Photo <b>&bull;</b> Social</span>
          </div>
        </div>
      </section>

      <section className="home-proof" aria-label="Konfed Media strengths">
        <div className="home-proof__inner page-container">
          {proofItems.map((item, index) => (
            <article key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-services" aria-labelledby="home-services-title">
        <div className="home-services__inner page-container">
          <header className="home-section-heading home-section-heading--center">
            <p className="section-kicker">
              <span aria-hidden="true" />
              What We Create
            </p>
            <h2 id="home-services-title">
              Media production and post-production for digital-first brands.
            </h2>
          </header>

          <div className="home-services__grid">
            {featuredServices.map((service, index) => (
              <article className="home-service-card" key={service.title}>
                <Icon
                  className="service-icon"
                  icon={serviceIcons[index]}
                  aria-hidden="true"
                />
                <div className="home-service-card__body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                <Link
                  className="home-card-link"
                  href="/services"
                  aria-label={`Learn more about ${service.title}`}
                >
                  <span>Learn More</span>
                  <Icon icon="lucide:arrow-right" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <LinkButton
            className="home-services__cta"
            href="/services"
            tone="outline"
            withArrow
          >
            Explore All Services
          </LinkButton>
        </div>
      </section>

      <section className="home-work" aria-labelledby="home-work-title">
        <div className="home-work__inner page-container">
          <header className="home-section-heading home-section-heading--center home-section-heading--dark">
            <p className="section-kicker">
              <span aria-hidden="true" />
              Selected Work
            </p>
            <h2 id="home-work-title">A curated look at recent projects.</h2>
          </header>

          <div className="home-work__rail">
            {featuredProjects.map((project, index) => (
              <Link
                className={`home-work-card ${workVisualClasses[index]}`}
                href="/work"
                key={project.title}
              >
                <Image
                  src="/assets/images/home-hero-production.png"
                  alt=""
                  fill
                  sizes="(max-width: 760px) 78vw, 30vw"
                />
                <span className="home-work-card__shade" aria-hidden="true" />
                <span className="home-work-card__content">
                  <span>
                    <span className="home-work-card__title">{project.title}</span>
                    <span className="home-work-card__meta">{project.category}</span>
                  </span>
                  <Icon
                    className="home-work-card__arrow"
                    icon="lucide:arrow-right"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>

          <div className="home-work__dots" aria-hidden="true">
            {featuredProjects.map((project, index) => (
              <span
                className={index === 0 ? "is-active" : ""}
                key={project.title}
              />
            ))}
          </div>

          <LinkButton
            className="home-work__cta"
            href="/work"
            tone="outline"
            withArrow
          >
            View All Work
          </LinkButton>
        </div>
      </section>

      <section className="home-credibility" aria-labelledby="home-credibility-title">
        <div className="home-credibility__inner page-container">
          <header className="home-credibility__intro">
            <p className="home-credibility__kicker">Kind Words</p>
            <h2 id="home-credibility-title">
              Real results.
              <br />
              Real relationships.
            </h2>
          </header>

          <div className="home-credibility__cards">
            {credibilityCards.map((item) => (
              <article className="home-credibility-card" key={item.text}>
                <Icon
                  className="home-credibility-card__quote"
                  icon="mingcute:quote-left-fill"
                  aria-hidden="true"
                />
                <p>{item.text}</p>
                <div className="home-credibility-card__meta">
                  <span className="home-credibility-card__avatar" aria-hidden="true">
                    <Icon icon={item.icon} />
                  </span>
                  <span>
                    <strong>{item.name}</strong>
                    <small>{item.role}</small>
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="home-credibility__dots" aria-hidden="true">
            {credibilityCards.map((item, index) => (
              <span
                className={index === 0 ? "is-active" : ""}
                key={item.text}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="home-final-cta" aria-labelledby="home-final-cta-title">
        <div className="home-final-cta__inner page-container">
          <div>
            <p className="home-final-cta__kicker">
              Ready to create something great?
            </p>
            <h2 id="home-final-cta-title">
              Let&apos;s bring your vision to life.
            </h2>
            <p>
              Tell us about your project and we&apos;ll get back to you within 24 hours.
            </p>
          </div>

          <Link className="home-final-cta__button" href="/contact">
            Start a Project
            <Icon icon="lucide:arrow-right" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
