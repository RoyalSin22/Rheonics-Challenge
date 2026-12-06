
export default function Confirmation({
  values,
  onReset,
  onEdit,
}) {
  return (
    <section
      className="panel confirmation-panel"
      aria-labelledby="confirmation-heading"
    >
      <div
        className="confirmation-icon"
        aria-hidden="true"
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m5 12 4 4L19 6" />
        </svg>
      </div>

      <div className="confirmation-heading">
        <h2
          id="confirmation-heading"
          tabIndex={-1}
          ref={(element) => element?.focus()}
        >
          Configuration Complete
        </h2>

        <p>
          Thank you, {values.firstName}.
          Your SRV quotation configuration is ready.
        </p>
      </div>

      <div className="confirmation-details">
        <dl>
          <div>
            <dt>Product</dt>
            <dd>SRV Inline Process Viscometer</dd>
          </div>

          <div>
            <dt>Company</dt>
            <dd>{values.company}</dd>
          </div>

          <div>
            <dt>Quantity</dt>
            <dd>{values.quantity}</dd>
          </div>
        </dl>
      </div>

      <div className="information-notice">
        <p className="notice-title">
          Demonstration completed
        </p>

        <p>
          Your configuration has been validated locally.
          No quotation request has been sent to Rheonics.
          No email has been generated.
        </p>
      </div>

      <div className="confirmation-actions">
        <button
          type="button"
          className="button button-secondary"
          onClick={onEdit}
        >
          Edit Configuration
        </button>

        <button
          type="button"
          className="button button-primary"
          onClick={onReset}
        >
          Start New Configuration
        </button>
      </div>
    </section>
  )
}
