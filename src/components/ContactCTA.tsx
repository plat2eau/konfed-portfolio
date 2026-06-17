import { LinkButton } from "@/components/LinkButton";

type ContactCTAProps = {
  title?: string;
  description?: string;
};

export function ContactCTA({
  title = "Ready to make the content feel premium?",
  description = "Bring the brief, raw footage, or campaign idea. Konfed Media can help shape it into platform-ready work."
}: ContactCTAProps) {
  return (
    <section className="contact-cta" aria-label="Start a project">
      <div>
        <p className="section-kicker">
          <span aria-hidden="true" />
          Start a project
        </p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <LinkButton href="/contact" tone="light" withArrow>
        Start a Project
      </LinkButton>
    </section>
  );
}
