import type { Project } from "@/data/site";

type ProjectCardProps = {
  project: Project;
  index?: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card__visual" aria-hidden="true">
        {typeof index === "number" ? String(index + 1).padStart(2, "0") : ""}
      </div>
      <div className="project-card__body">
        <div className="card-meta">
          <span>{project.category}</span>
          <span>{project.industry}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </article>
  );
}
