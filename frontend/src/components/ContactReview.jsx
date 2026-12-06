
import TextField from './TextField'
import { contactFields } from '../data/rfqOptions'

export default function ContactReview({
  values,
  errors,
  onChange,
}) {
  return (
    <div className="sensor-options">
      <section className="sensor-group">
        <div className="group-heading">
          <h3>Contact Information</h3>

          <p>
            Provide your contact details to complete
            the quotation configuration.
          </p>
        </div>

        <div className="contact-fields">
          {contactFields.map((field) => (
            <TextField
              key={field.name}
              {...field}
              value={values[field.name]}
              error={errors[field.name]}
              onChange={onChange}
            />
          ))}
        </div>
      </section>

      <section className="sensor-group">
        <div className="group-heading">
          <h3>Review Your Configuration</h3>

          <p>
            Review the configuration summary and
            make sure all selected options match
            your process requirements.
          </p>
        </div>

        <div className="information-notice">
          <p className="notice-title">
            Demonstration only
          </p>

          <p>
            This prototype is part of a technical
            assessment. No quotation request will
            be transmitted, and no email will be sent.
            Please use fictional contact information.
          </p>
        </div>
      </section>
    </div>
  )
}
