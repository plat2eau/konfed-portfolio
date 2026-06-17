import type { ProcessStep as ProcessStepData } from "@/data/site";

type ProcessStepProps = {
  step: ProcessStepData;
  index: number;
};

export function ProcessStep({ step, index }: ProcessStepProps) {
  return (
    <article className="process-step">
      <span>{String(index + 1).padStart(2, "0")}</span>
      <div>
        <h3>{step.title}</h3>
        <p>{step.description}</p>
      </div>
    </article>
  );
}
