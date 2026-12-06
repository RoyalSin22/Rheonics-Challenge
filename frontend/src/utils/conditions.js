
import { initialFormData } from '../data/rfqOptions'

const intrinsicApprovals = ['EXIA', 'EXJP', 'EXKC']

export const conditionalRules = {
  // Product approvals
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

  // Temperature configuration
  minProcessTemperature: (values) =>
    values.lowerMinTemperature === 'yes-none',

  maxWorkingTemperature: (values) =>
    values.temperature === 'TX',

  // Process connection configuration
  connectionNormSize: (values) =>
    ['X1-CUS', 'X3', 'X4'].includes(
      values.processConnection
    ),

  flangeSpecification: (values) =>
    values.processConnection === 'X2',

  insertionLength: (values) =>
    ['X5', 'X6', 'X8'].includes(
      values.processConnection
    ),

  probeLength: (values) =>
    values.processConnection === 'X7',

  connectionTypeNormSize: (values) =>
    ['X5', 'X6', 'X7', 'X8'].includes(
      values.processConnection
    ),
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
