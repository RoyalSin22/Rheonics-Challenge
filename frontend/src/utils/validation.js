
import {
  materialOptions,
  approvalOptions,
  hazlocCountryOptions,
  hazlocClassificationOptions,
  dustOptions,
  hygienicOptions,
  sensorFields,
} from '../data/rfqOptions'

import { isFieldVisible } from './conditions'

const stepOneFields = [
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
].map((field) => ({
  ...field,
  required: true,
}))

function validateFields(fields, values) {
  const errors = {}

  for (const field of fields) {
    if (!isFieldVisible(field.name, values)) {
      continue
    }

    const value = values[field.name]
    const isEmpty = !String(value ?? '').trim()

    if (field.required && isEmpty) {
      errors[field.name] = `${field.label} is required.`
      continue
    }

    if (
      !isEmpty &&
      field.options &&
      !field.options.some((option) => option.value === value)
    ) {
      errors[field.name] = 'Please select a valid option.'
    }
  }

  return errors
}

export function validateStep(step, values) {
  switch (step) {
    case 0:
      return validateFields(stepOneFields, values)

    case 1:
      return validateFields(sensorFields, values)

    default:
      return {}
  }
}
