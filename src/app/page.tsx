import Image from "next/image";
import Link from "next/link";
import { proofItems } from "@/data/site";

export default function HomePage() {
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
              <span aria-hidden="true">Arrow</span>
            </Link>
            <Link className="showreel-link" href="/work">
              Watch Showreel
              <span aria-hidden="true">Play</span>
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
    </main>
  );
}
