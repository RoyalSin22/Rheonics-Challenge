
import { materialOptions } from '../data/rfqOptions'

export default function FormSummary({ values }) {
  const material = materialOptions.find(
    (option) => option.value === values.material
  )

  return (
    <aside
      className="panel summary-panel"
      aria-labelledby="summary-heading"
    >
      <h2 id="summary-heading">
        Configuration Summary
      </h2>

      <p className="summary-description">
        Review your selected sensor configuration.
      </p>

      <div className="summary-product">
        <p className="summary-product-name">SRV</p>
        <p>Inline Process Viscometer</p>
      </div>

      <dl className="summary-list">
        <div className="summary-item">
          <dt>Sensor Material</dt>
          <dd>
            {material?.label || 'Not selected'}
          </dd>
        </div>

        <div className="summary-item">
          <dt>Product Approvals</dt>
          <dd>
            {values.approval || 'Not selected'}
          </dd>
        </div>

        <div className="summary-item">
          <dt>Sensor Options</dt>
          <dd>Not configured</dd>
        </div>

        <div className="summary-item">
          <dt>Application & Industry</dt>
          <dd>Not selected</dd>
        </div>
      </dl>

      <p className="summary-note">
        Your configuration will be reviewed before
        completing the quotation request.
      </p>
    </aside>
  )
}
