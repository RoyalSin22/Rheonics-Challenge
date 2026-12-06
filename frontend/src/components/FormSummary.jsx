
import {
  materialOptions,
  approvalOptions,
  hazlocCountryOptions,
  hazlocClassificationOptions,
  dustOptions,
  hygienicOptions,
  sensorFields,
  contactFields,
  getOptionLabel,
} from '../data/rfqOptions'

import { isFieldVisible } from '../utils/conditions'

const approvalFields = [
  {
    name: 'material',
    label: 'Sensor Material',
    options: materialOptions,
  },
  {
    name: 'approval',
    label: 'EX Certification',
    options: approvalOptions,
  },
  {
    name: 'hazlocCountry',
    label: 'Hazardous Location Country',
    options: hazlocCountryOptions,
  },
  {
    name: 'hazlocClassification',
    label: 'Hazardous Location Classification',
    options: hazlocClassificationOptions,
  },
  {
    name: 'installationLocation',
    label: 'Installation Location',
  },
  {
    name: 'docLanguage',
    label: 'Document Language',
  },
  {
    name: 'dustCertification',
    label: 'Dust Certification',
    options: dustOptions,
  },
  {
    name: 'hygienicCertification',
    label: 'Hygienic Certification',
    options: hygienicOptions,
  },
]

function SummaryItem({ label, children }) {
  return (
    <div className="summary-item">
      <dt>{label}</dt>
      <dd className="summary-long-text">
        {children}
      </dd>
    </div>
  )
}

function hasValue(value) {
  if (Array.isArray(value)) {
    return value.length > 0
  }

  return String(value ?? '').trim().length > 0
}

function formatValue(field, value) {
  if (!hasValue(value)) {
    return 'Not selected'
  }

  if (field.options) {
    return getOptionLabel(field.options, value)
  }

  return String(value)
}

export default function FormSummary({ values = {} }) {
  const visibleApprovalFields = approvalFields.filter(
    (field) => isFieldVisible(field.name, values)
  )

  const selectedSensorFields = sensorFields.filter(
    (field) =>
      isFieldVisible(field.name, values) &&
      hasValue(values[field.name])
  )

  const selectedContactFields = contactFields.filter(
    (field) => hasValue(values[field.name])
  )

  const industries = Array.isArray(values.industries)
    ? values.industries
    : []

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
        <p className="summary-product-name">
          SRV
        </p>

        <p>Inline Process Viscometer</p>
      </div>

      {/* Material and approvals */}

      <section className="summary-section">
        <h3 className="summary-group-heading">
          Material & Approvals
        </h3>

        <dl className="summary-list">
          {visibleApprovalFields.map((field) => (
            <SummaryItem
              key={field.name}
              label={field.label}
            >
              {formatValue(field, values[field.name])}
            </SummaryItem>
          ))}
        </dl>
      </section>

      {/* Sensor options */}

      <section className="summary-section">
        <h3 className="summary-group-heading">
          Sensor Options
        </h3>

        {selectedSensorFields.length > 0 ? (
          <dl className="summary-list">
            {selectedSensorFields.map((field) => (
              <SummaryItem
                key={field.name}
                label={field.label}
              >
                {formatValue(field, values[field.name])}
              </SummaryItem>
            ))}
          </dl>
        ) : (
          <p className="summary-empty">
            Not configured
          </p>
        )}
      </section>

      {/* Applications and industries */}

      <section className="summary-section">
        <h3 className="summary-group-heading">
          Applications & Industries
        </h3>

        <dl className="summary-list">
          <SummaryItem label="Industries">
            {industries.length > 0 ? (
              <ul className="summary-industry-list">
                {industries.map((industry) => (
                  <li key={industry}>
                    {industry}
                  </li>
                ))}
              </ul>
            ) : (
              'Not selected'
            )}
          </SummaryItem>

          <SummaryItem label="Application">
            {hasValue(values.application)
              ? values.application
              : 'Not specified'}
          </SummaryItem>

          <SummaryItem label="Quantity">
            {hasValue(values.quantity)
              ? values.quantity
              : 'Not specified'}
          </SummaryItem>

          {hasValue(values.comments) && (
            <SummaryItem label="Additional Comments">
              {values.comments}
            </SummaryItem>
          )}
        </dl>
      </section>

      {/* Contact information */}

      <section className="summary-section">
        <h3 className="summary-group-heading">
          Contact Information
        </h3>

        {selectedContactFields.length > 0 ? (
          <dl className="summary-list">
            {selectedContactFields.map((field) => (
              <SummaryItem
                key={field.name}
                label={field.label}
              >
                {values[field.name]}
              </SummaryItem>
            ))}
          </dl>
        ) : (
          <p className="summary-empty">
            Not provided
          </p>
        )}
      </section>

      {/* Disclaimer */}

      <p className="summary-note">
        This configuration is for demonstration purposes
        only and is subject to technical review.
        No actual quotation request will be transmitted.
      </p>
    </aside>
  )
}
