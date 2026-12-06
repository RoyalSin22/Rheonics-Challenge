
import RadioField from './RadioField'
import TextField from './TextField'

import { sensorFields } from '../data/rfqOptions'
import {
  conditionalRules,
  isFieldVisible,
} from '../utils/conditions'

const groups = [
  {
    title: 'Measurement & Calibration',
    description: 'Define the viscosity measurement requirements.',
    fields: [
      'viscosityRange',
      'calibration',
    ],
  },
  {
    title: 'Operating Conditions',
    description: 'Specify the process temperature and pressure.',
    fields: [
      'lowerMinTemperature',
      'minProcessTemperature',
      'temperature',
      'maxWorkingTemperature',
      'pressure',
    ],
  },
  {
    title: 'Process Connection',
    description: 'Select the appropriate sensor probe configuration.',
    fields: [
      'processConnection',
      'connectionNormSize',
      'flangeSpecification',
      'insertionLength',
      'probeLength',
      'connectionTypeNormSize',
    ],
  },
  {
    title: 'Sensor Electronics',
    description: 'Choose the electronics housing configuration.',
    fields: [
      'electronics',
    ],
  },
]

export default function SensorOptions({
  values,
  errors,
  onChange,
}) {
  function renderField(field) {
    const props = {
      name: field.name,
      label: field.label,
      description: field.description,
      value: values[field.name],
      error: errors[field.name],
      required: field.required,
      onChange,
    }

    const component = field.type === 'text'
      ? (
        <TextField
          {...props}
          placeholder={field.placeholder}
        />
      )
      : (
        <RadioField
          {...props}
          options={field.options}
        />
      )

    return (
      <div
        key={field.name}
        className={
          conditionalRules[field.name]
            ? 'conditional-fields'
            : 'sensor-field'
        }
      >
        {component}
      </div>
    )
  }

  return (
    <div className="sensor-options">
      {groups.map((group) => (
        <section
          key={group.title}
          className="sensor-group"
        >
          <div className="group-heading">
            <h3>{group.title}</h3>
            <p>{group.description}</p>
          </div>

          {group.fields
            .map((name) =>
              sensorFields.find(
                (field) => field.name === name
              )
            )
            .filter((field) =>
              field && isFieldVisible(field.name, values)
            )
            .map(renderField)}
        </section>
      ))}
    </div>
  )
}
