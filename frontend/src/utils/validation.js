
import {
  materialOptions,
  approvalOptions,
  hazlocCountryOptions,
  hazlocClassificationOptions,
  dustOptions,
  hygienicOptions,
  sensorFields,
  applicationFields,
  contactFields,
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

    const isEmpty = Array.isArray(value)
      ? value.length === 0
      : !String(value ?? '').trim()

    if (field.required && isEmpty) {
      errors[field.name] = `${field.label} is required.`
      continue
    }

    if (isEmpty) continue

if (field.type === 'email') {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(value.trim())) {
    errors[field.name] = 'Please enter a valid email address.'
    continue
  }
}

if (field.type === 'tel') {
  const phonePattern = /^\+?[\d\s().-]+$/
  const digits = value.replace(/\D/g, '')

  if (
    !phonePattern.test(value.trim()) ||
    digits.length < 7 ||
    digits.length > 15
  ) {
    errors[field.name] = 'Please enter a valid phone number.'
    continue
  }
}

    if (field.type === 'checkbox') {
      const valid = Array.isArray(value) &&
        value.every((item) =>
          field.options.some(
            (option) => option.value === item
          )
        )

      if (!valid) {
        errors[field.name] = 'Please select valid options.'
      }

      continue
    }

    if (
      field.options &&
      !field.options.some(
        (option) => option.value === value
      )
    ) {
      errors[field.name] = 'Please select a valid option.'
      continue
    }

    if (field.type === 'number') {
      const number = Number(value)

      if (
        !Number.isInteger(number) ||
        number < field.min ||
        number > field.max
      ) {
        errors[field.name] =
          `Enter a whole number from ${field.min} to ${field.max}.`
      }
    }

    if (
      field.maxLength &&
      typeof value === 'string' &&
      value.length > field.maxLength
    ) {
      errors[field.name] =
        `Maximum ${field.maxLength} characters allowed.`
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

    case 2:
      return validateFields(applicationFields, values)

    case 3:
      return validateFields(contactFields, values)

    default:
      return {}
  }
}

export function validateForm(values) {
  return [0, 1, 2, 3].map((step) => ({
    step,
    errors: validateStep(step, values),
  }))
}


