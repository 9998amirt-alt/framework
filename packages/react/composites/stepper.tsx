export interface StepItem {
  readonly key: string;
  readonly label: string;
}

export interface StepperProps {
  readonly label: string;
  readonly steps: readonly StepItem[];
  readonly current: string;
}

/** Progress through a form: done, now, and later, each one numbered. */
export function Stepper({ label, steps, current }: StepperProps) {
  const index = steps.findIndex((step) => step.key === current);

  return (
    <ol className="stepper" aria-label={label}>
      {steps.map((step, position) => (
        <li
          key={step.key}
          className="step"
          data-state={position < index ? 'done' : position === index ? 'current' : 'todo'}
          aria-current={position === index ? 'step' : undefined}
        >
          <span className="step-dot" aria-hidden="true">
            {position < index ? '✓' : position + 1}
          </span>
          <span>{step.label}</span>
        </li>
      ))}
    </ol>
  );
}
