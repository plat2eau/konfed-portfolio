type RoutePlaceholderProps = {
  eyebrow: string;
  title: string;
};

export function RoutePlaceholder({ eyebrow, title }: RoutePlaceholderProps) {
  return (
    <main className="route-shell page-container">
      <section className="route-placeholder" aria-label={`${title} page`}>
        <p className="route-placeholder__eyebrow">{eyebrow}</p>
        <h1 className="route-placeholder__title">{title}</h1>
      </section>
    </main>
  );
}
