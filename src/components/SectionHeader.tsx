type SectionHeaderProps = {
  kicker?: string;
  title: string;
  description?: string;
};

export function SectionHeader({
  kicker,
  title,
  description
}: SectionHeaderProps) {
  return (
    <header className="section-header">
      {kicker ? (
        <p className="section-kicker">
          <span aria-hidden="true" />
          {kicker}
        </p>
      ) : null}
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </header>
  );
}
