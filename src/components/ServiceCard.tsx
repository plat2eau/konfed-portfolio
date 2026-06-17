import type { Service } from "@/data/site";

type ServiceCardProps = {
  service: Service;
  index?: number;
};

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <article className="service-card">
      <div className="card-meta">
        {typeof index === "number" ? (
          <span>{String(index + 1).padStart(2, "0")}</span>
        ) : null}
        <span>{service.group}</span>
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </article>
  );
}
