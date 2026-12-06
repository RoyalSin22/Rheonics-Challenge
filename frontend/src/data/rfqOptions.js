
export const materialOptions = [
  { value: 'SS', label: 'Stainless steel 316L (1.4435)' },
  { value: 'C22', label: 'Hastelloy C22 (2.4602)' },
]

export const approvalOptions = [
  { value: 'not required', label: 'Not required' },
  { value: 'EXIA', label: 'ATEX/IECEx' },
  { value: 'EXJP', label: 'Japanese Intrinsically Safe JPEX' },
  { value: 'EXKC', label: 'Korean Intrinsically Safe KCs' },
  { value: 'HAZLOC', label: 'cULus HazLoc' },
]

export const hazlocCountryOptions = [
  { value: 'USA', label: 'USA' },
  { value: 'EXHC', label: 'Canada' },
]

export const hazlocClassificationOptions = [
  { value: 'EXHZ', label: 'Zones' },
  { value: 'EXHD', label: 'Divisions' },
]

export const dustOptions = [
  { value: 'no', label: 'No' },
  { value: 'yes', label: 'Yes' },
]

export const hygienicOptions = [
  { value: 'none', label: 'Not required' },
  { value: 'HSEG', label: 'EHEDG Certificate' },
  { value: 'HS3A', label: '3-A Certificate' },
  {
    value: 'HSNC',
    label: 'Food-grade surface roughness and design requirement without hygienic certification',
  },
]

export const initialFormData = {
  material: 'SS',
  approval: 'not required',
  hazlocCountry: '',
  hazlocClassification: '',
  installationLocation: '',
  docLanguage: '',
  dustCertification: 'no',
  hygienicCertification: 'none',
}

export function getOptionLabel(options, value) {
  return options.find((option) => option.value === value)?.label
    || 'Not selected'
}
