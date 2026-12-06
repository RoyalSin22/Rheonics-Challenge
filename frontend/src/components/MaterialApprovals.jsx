
import RadioField from './RadioField'
import TextField from './TextField'

import {
  materialOptions,
  approvalOptions,
  hazlocCountryOptions,
  hazlocClassificationOptions,
  dustOptions,
  hygienicOptions,
} from '../data/rfqOptions'

import { isFieldVisible } from '../utils/conditions'

export default function MaterialApprovals({
  values,
  errors,
  onChange,
}) {
  return (
    <div className="form-section">
      <RadioField
        name="material"
        label="Sensor Material"
        description="Select the sensor probe wetted part."
        options={materialOptions}
        value={values.material}
        onChange={onChange}
        error={errors.material}
        required
      />

      <div className="section-divider" />

      <section className="approval-section">
        <h3>Product Approvals</h3>

        <RadioField
          name="approval"
          label="EX-certified sensor required"
          options={approvalOptions}
          value={values.approval}
          onChange={onChange}
          error={errors.approval}
          required
        />

        {values.approval !== 'not required' &&
          values.approval && (
            <div className="conditional-fields">

              {isFieldVisible('hazlocCountry', values) && (
                <RadioField
                  name="hazlocCountry"
                  label="Select hazardous location country"
                  options={hazlocCountryOptions}
                  value={values.hazlocCountry}
                  onChange={onChange}
                  error={errors.hazlocCountry}
                  required
                />
              )}

              {isFieldVisible('hazlocClassification', values) && (
                <RadioField
                  name="hazlocClassification"
                  label="Select hazardous location classification"
                  options={hazlocClassificationOptions}
                  value={values.hazlocClassification}
                  onChange={onChange}
                  error={errors.hazlocClassification}
                  required
                />
              )}

              {isFieldVisible('installationLocation', values) && (
                <TextField
                  name="installationLocation"
                  label="Installation Geo Location"
                  value={values.installationLocation}
                  onChange={onChange}
                  error={errors.installationLocation}
                  placeholder="City, country"
                  required
                />
              )}

              {isFieldVisible('docLanguage', values) && (
                <TextField
                  name="docLanguage"
                  label="Declaration of Compliance and Safety Information"
                  description="Please specify your preferred document language."
                  value={values.docLanguage}
                  onChange={onChange}
                  error={errors.docLanguage}
                  placeholder="e.g. English"
                  required
                />
              )}

              {isFieldVisible('dustCertification', values) && (
                <RadioField
                  name="dustCertification"
                  label="Do you need Dust certification?"
                  options={dustOptions}
                  value={values.dustCertification}
                  onChange={onChange}
                  error={errors.dustCertification}
                  required
                />
              )}

            </div>
          )}
      </section>

      <div className="section-divider" />

      <RadioField
        name="hygienicCertification"
        label="Do you need a Hygienic Certification?"
        description="HS probe variant."
        options={hygienicOptions}
        value={values.hygienicCertification}
        onChange={onChange}
        error={errors.hygienicCertification}
        required
      />
    </div>
  )
}
