
import {
  materialOptions,
  approvalOptions,
  hazlocCountryOptions,
  hazlocClassificationOptions,
  dustOptions,
  hygienicOptions,
} from '../data/rfqOptions'

import { isFieldVisible } from './conditions'

const stepOneFields = [
  ['material', materialOptions, 'Please select a sensor material.'],
  ['approval', approvalOptions, 'Please select an EX approval.'],
  ['hazlocCountry', hazlocCountryOptions, 'Please select a country.'],
  [
    'hazlocClassification',
    hazlocClassificationOptions,
    'Please select a hazardous location classification.',
  ],
  ['installationLocation', null, 'Please enter the installation location.'],
  ['docLanguage', null, 'Please enter the document language.'],
  ['dustCertification', dustOptions, 'Please select an option.'],
  ['hygienicCertification', hygienicOptions, 'Please select an option.'],
]

export function validateStep(step, values) {
  const errors = {}

  if (step === 0) {
    for (const [name, options, message] of stepOneFields) {
      if (!isFieldVisible(name, values)) continue

      const value = values[name]

      if (!String(value ?? '').trim()) {
        errors[name] = message
      } else if (
        options &&
        !options.some((option) => option.value === value)
      ) {
        errors[name] = 'Please select a valid option.'
      }
    }
  }

  return errors
}
