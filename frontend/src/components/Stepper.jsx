
export default function Stepper({ steps, currentStep }) {
  return (
    <nav className="stepper" aria-label="Form progress">
      <ol className="stepper-list">
        {steps.map((step, index) => {
          const isActive = index === currentStep
          const isCompleted = index < currentStep

          const status = isActive
            ? 'active'
            : isCompleted
              ? 'completed'
              : 'pending'

          return (
            <li
              key={step.id}
              className={`step ${status}`}
              aria-current={isActive ? 'step' : undefined}
            >
              <span className="step-number">
                {isCompleted ? '✓' : index + 1}
              </span>

              <span className="step-label">
                {step.label}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
