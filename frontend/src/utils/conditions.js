
import { initialFormData } from '../data/rfqOptions'

const intrinsicApprovals = ['EXIA', 'EXJP', 'EXKC']

export const conditionalRules = {
  hazlocCountry: (values) =>
    values.approval === 'HAZLOC',

  hazlocClassification: (values) =>
    values.approval === 'HAZLOC' &&
    values.hazlocCountry === 'USA',

  installationLocation: (values) =>
    intrinsicApprovals.includes(values.approval),

  docLanguage: (values) =>
    intrinsicApprovals.includes(values.approval),

  dustCertification: (values) =>
    Boolean(values.approval) &&
    values.approval !== 'not required',
}

export function isFieldVisible(name, values) {
  const rule = conditionalRules[name]

  return rule ? rule(values) : true
}

export function clearHiddenValues(values) {
  const next = { ...values }

  for (const name of Object.keys(conditionalRules)) {
    if (!isFieldVisible(name, next)) {
      next[name] = initialFormData[name]
    }
  }

  return next
}
