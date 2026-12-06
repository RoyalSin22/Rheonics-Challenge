
import {
  materialOptions,
  approvalOptions,
  hazlocCountryOptions,
  hazlocClassificationOptions,
  dustOptions,
  hygienicOptions,
  getOptionLabel,
  sensorFields,
} from '../data/rfqOptions'

import { isFieldVisible } from '../utils/conditions'

const approvalFields = [
  ['material', 'Sensor Material', materialOptions],
  ['approval', 'EX Certification', approvalOptions],
  ['hazlocCountry', 'Hazardous Location Country', hazlocCountryOptions],
  [
    'hazlocClassification',
    'Hazardous Location Classification',
    hazlocClassificationOptions,
  ],
  ['installationLocation', 'Installation Location'],
  ['docLanguage', 'Document Language'],
  ['dustCertification', 'Dust Certification', dustOptions],
  ['hygienicCertification', 'Hygienic Certification', hygienicOptions],
]

export default function FormSummary({ values }) {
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
        {approvalFields
          .filter(([name]) => isFieldVisible(name, values))
          .map(([name, label, options]) => (
            <div className="summary-item" key={name}>
              <dt>{label}</dt>

              <dd>
                {options
                  ? getOptionLabel(options, values[name])
                  : values[name] || 'Not specified'}
              </dd>
            </div>
          ))}


<div className="summary-group-heading">
  Sensor Options
</div>

{sensorFields
  .filter((field) =>
    isFieldVisible(field.name, values)
  )
  .filter((field) =>
    String(values[field.name] ?? '').trim()
  )
  .map((field) => (
    <div
      className="summary-item"
      key={field.name}
    >
      <dt>{field.label}</dt>

      <dd>
        {field.options
          ? getOptionLabel(
              field.options,
              values[field.name]
            )
          : values[field.name]}
      </dd>
    </div>
  ))}

{!sensorFields.some(
  (field) =>
    field.required &&
    isFieldVisible(field.name, values) &&
    values[field.name]
) && (
  <div className="summary-item">
    <dd>Not configured</dd>
  </div>
)}


        
<div className="summary-group-heading">
  Applications & Industries
</div>

<div className="summary-item">
  <dt>Industries</dt>

  <dd>
    {values.industries.length > 0
      ? (
        <ul className="summary-industry-list">
          {values.industries.map((industry) => (
            <li key={industry}>
              {industry}
            </li>
          ))}
        </ul>
      )
      : 'Not selected'}
  </dd>
</div>

<div className="summary-item">
  <dt>Application</dt>
  <dd className="summary-long-text">
    {values.application.trim() || 'Not specified'}
  </dd>
</div>

<div className="summary-item">
  <dt>Quantity</dt>
  <dd>
    {values.quantity || 'Not specified'}
  </dd>
</div>

{values.comments.trim() && (
  <div className="summary-item">
    <dt>Additional Comments</dt>

    <dd className="summary-long-text">
      {values.comments}
    </dd>
  </div>
)}

      </dl>

      <p className="summary-note">
        Your configuration will be reviewed before
        completing the quotation request.
      </p>
    </aside>
  )
}
