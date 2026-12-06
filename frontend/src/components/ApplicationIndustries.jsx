
import CheckboxField from './CheckboxField'
import TextAreaField from './TextAreaField'
import TextField from './TextField'

import { applicationFields } from '../data/rfqOptions'

export default function ApplicationIndustries({
  values,
  errors,
  onChange,
}) {
  function getFieldProps(name) {
    const field = applicationFields.find(
      (item) => item.name === name
    )

    return {
      ...field,
      value: values[name],
      error: errors[name],
      onChange,
    }
  }

  return (
    <div className="sensor-options">
      <section className="sensor-group">
        <div className="group-heading">
          <h3>Applications & Industries</h3>

          <p>
            Tell us where and how the SRV sensor
            will be used.
          </p>
        </div>

        <CheckboxField
          {...getFieldProps('industries')}
        />

        <TextAreaField
          {...getFieldProps('application')}
          placeholder="Describe your process and measurement requirements."
        />
      </section>

      <section className="sensor-group">
        <div className="group-heading">
          <h3>Ordering Information</h3>

          <p>
            Specify the quantity and any additional
            quotation requirements.
          </p>
        </div>

        <TextField
          {...getFieldProps('quantity')}
          step={1}
        />

        <TextAreaField
          {...getFieldProps('comments')}
          placeholder="Enter any additional requirements (optional)."
          rows={4}
        />
      </section>
    </div>
  )
}
