
import RadioField from './RadioField'
import { materialOptions } from '../data/rfqOptions'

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
        description="Select the material for the sensor probe."
        options={materialOptions}
        value={values.material}
        onChange={onChange}
        error={errors.material}
        required
      />

      <div className="section-divider" />

      <fieldset className="field-group">
        <legend className="field-label">
          Product Approvals
        </legend>

        <p className="field-description">
          Product approval options will be available
          in the next implementation stage.
        </p>
      </fieldset>
    </div>
  )
}
