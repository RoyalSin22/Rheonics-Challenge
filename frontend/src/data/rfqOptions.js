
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
  // Material and approvals
  material: 'SS',
  approval: 'not required',
  hazlocCountry: '',
  hazlocClassification: '',
  installationLocation: '',
  docLanguage: '',
  dustCertification: 'no',
  hygienicCertification: 'none',

  // Sensor options
  viscosityRange: '',
  calibration: '',
  lowerMinTemperature: 'no-none',
  minProcessTemperature: '',
  temperature: '',
  maxWorkingTemperature: '',
  pressure: '',
  processConnection: '',
  connectionNormSize: '',
  flangeSpecification: '',
  insertionLength: '',
  probeLength: '',
  connectionTypeNormSize: '',
  electronics: '',
    // Applications and industries
  industries: [],
  application: '',
  quantity: '1',
  comments: '',
    // Contact information
  firstName: '',
  lastName: '',
  company: '',
  email: '',
  phone: '',
  country: '',
}


export function getOptionLabel(options, value) {
  return options.find((option) => option.value === value)?.label
    || 'Not selected'
}


export const sensorFields = [
  {
    name: 'viscosityRange',
    label: 'Viscosity Range',
    description: 'Select one. Note: 1 cP = 1 mPa·s.',
    required: true,
    options: [
      { value: 'V1', label: 'V1 — 3 to 3,000 mPa·s: Standard viscosity range' },
      { value: 'V2', label: 'V2 — 3 to 50,000 cP: Extended viscosity range' },
      { value: 'V3', label: 'V3 — 0.5 to 3,000 cP: Extended lower viscosity range' },
      { value: 'V4', label: 'V4 — >50,000 cP' },
    ],
  },
  {
    name: 'calibration',
    label: 'Calibration',
    required: true,
    options: [
      {
        value: 'VCAL1',
        label: 'VCAL1 — Standard calibration accuracy',
      },
      {
        value: 'VCAL2',
        label: 'VCAL2 — Extended calibration',
        description: 'Up to ±1% of reading or ±0.1 mPa·s, whichever is greater.',
      },
    ],
  },
  {
    name: 'lowerMinTemperature',
    label: 'Do you require a lower minimum operating temperature?',
    description: 'The standard minimum temperature is −20°C (−4°F).',
    required: false,
    options: [
      {
        value: 'no-none',
        label: 'No, the standard minimum temperature is sufficient',
      },
      {
        value: 'yes-none',
        label: 'Yes, I need a lower minimum temperature',
      },
    ],
  },
  {
    name: 'minProcessTemperature',
    label: 'Minimum Process Temperature',
    required: true,
    options: [
      { value: 'ULT', label: 'ULT — −200°C (−328°F)' },
      { value: 'LT7', label: 'LT7 — −70°C (−94°F)' },
      { value: 'LT4', label: 'LT4 — −40°C (−40°F)' },
    ],
  },
  {
    name: 'temperature',
    label: 'Maximum Operating Temperature',
    required: true,
    options: [
      { value: 'T1', label: 'T1 — 125°C (250°F)' },
      { value: 'T2', label: 'T2 — 150°C (300°F)' },
      { value: 'T3', label: 'T3 — 175°C (350°F)' },
      { value: 'T4', label: 'T4 — 250°C (480°F)' },
      { value: 'T5', label: 'T5 — 285°C (545°F)' },
      { value: 'TX', label: 'TX — >285°C: Custom temperature rating' },
    ],
  },
  {
    name: 'maxWorkingTemperature',
    label: 'Specify the maximum working temperature',
    type: 'text',
    placeholder: 'Temperature and unit',
    required: true,
  },
  {
    name: 'pressure',
    label: 'Pressure',
    description: 'Pressure ratings as listed in the original RFQ.',
    required: true,
    options: [
      { value: 'P1', label: 'P1 — 15 bar (200 psi)' },
      { value: 'P2', label: 'P2 — 70 bar (1,000 psi)' },
      { value: 'P3', label: 'P3 — 200 bar (3,000 psi)' },
      { value: 'P4', label: 'P4 — 350 bar (5,000 psi)' },
      { value: 'P5', label: 'P5 — 500 bar (7,500 psi)' },
      {
        value: 'P6',
        label: 'P6 — 750 bar (10,000 psi)',
        description: 'Needs SR-HP.',
      },
      {
        value: 'P7',
        label: 'P7 — 1,000 bar (15,000 psi)',
        description: 'Needs SR-HP.',
      },
      {
        value: 'P8',
        label: 'P8 — 1,500 bar (20,000 psi)',
        description: 'Needs SR-HP.',
      },
    ],
  },
  {
    name: 'processConnection',
    label: 'Process Connection',
    required: true,
    options: [
      { value: 'X1-34N', label: 'X1 — 3/4" NPT threaded probe' },
      { value: 'X1-12G', label: 'X1 — G 1/2" BSPP threaded probe' },
      {
        value: 'X1-CUS',
        label: 'X1 — Custom thread',
        description: 'Limited variants. Specify the details below.',
      },
      { value: 'X2', label: 'X2 — Probe with Flange' },
      { value: 'X3', label: 'X3 — Probe with Tri-Clamp' },
      { value: 'X4', label: 'X4 — Flush probe' },
      { value: 'X5', label: 'X5 — Long insertion probe (FPC)' },
      { value: 'X6', label: 'X6 — Slimline probe (SLP)' },
      { value: 'X7', label: 'X7 — Reactor probe (RP)' },
      { value: 'X8', label: 'X8 — Teletube probe (TT)' },
    ],
  },
  {
    name: 'connectionNormSize',
    label: 'Specify norm and size',
    type: 'text',
    required: true,
  },
  {
    name: 'flangeSpecification',
    label: 'Specify pressure rating, norm and size',
    type: 'text',
    placeholder: 'Flange specification',
    required: true,
  },
  {
    name: 'insertionLength',
    label: 'Insertion Length',
    description: 'Specify the unit if other than mm.',
    type: 'text',
    required: true,
  },
  {
    name: 'probeLength',
    label: 'Total Probe Length',
    required: true,
    options: [
      { value: 'RP150', label: 'RP150 — 150 mm' },
      { value: 'RP250', label: 'RP250 — 250 mm' },
      { value: 'RP350', label: 'RP350 — 350 mm' },
      { value: 'RP450', label: 'RP450 — 450 mm' },
    ],
  },
  {
    name: 'connectionTypeNormSize',
    label: 'Process connection type, norm and size',
    type: 'text',
    required: true,
  },
  {
    name: 'electronics',
    label: 'Electronics',
    required: true,
    options: [
      {
        value: 'E1',
        label: 'E1 — SME-TRD',
        description: 'Transmitter housing with display.',
      },
      {
        value: 'E2',
        label: 'E2 — SME-TR',
        description: 'Transmitter housing with solid cover.',
      },
      {
        value: 'E3',
        label: 'E3 — SME-DRM',
        description: 'DIN-rail mount housing.',
      },
      {
        value: 'E4',
        label: 'E4 — SME-BOX',
        description: 'Desktop electronics with 10.4" touchscreen.',
      },
    ],
  },
]


export const industryOptions = [
  'Printing and Coating',
  'Industrial Mixing And Grinding',
  'Food And Beverages',
  'Energy And Hydrocarbons',
  'Petrochemicals',
  'Chemical',
  'Automotive',
  'Paper And Packaging',
  'Life Sciences And Medical',
  'Pumping And Pipeline',
  'Marine',
  'Mining, Minerals And Metals',
  'Others',
].map((label) => ({
  value: label,
  label,
}))

export const applicationFields = [
  {
    name: 'industries',
    label: 'Industries',
    description: 'Select all industries where you are looking to use the sensor.',
    type: 'checkbox',
    options: industryOptions,
    required: true,
  },
  {
    name: 'application',
    label: 'Application',
    description: 'Provide a brief introduction to your process.',
    type: 'textarea',
    maxLength: 2000,
    required: true,
  },
  {
    name: 'quantity',
    label: 'Quantity required',
    description: 'Please enter a number from 1 to 1000.',
    type: 'number',
    min: 1,
    max: 1000,
    required: true,
  },
  {
    name: 'comments',
    label: 'Additional comments / message',
    description: 'Any other requirements specific to the quote.',
    type: 'textarea',
    maxLength: 2000,
    required: false,
  },
]

export const contactFields = [
  {
    name: 'firstName',
    label: 'First Name',
    type: 'text',
    autoComplete: 'given-name',
    maxLength: 80,
    required: true,
  },
  {
    name: 'lastName',
    label: 'Last Name',
    type: 'text',
    autoComplete: 'family-name',
    maxLength: 80,
    required: true,
  },
  {
    name: 'company',
    label: 'Company',
    type: 'text',
    autoComplete: 'organization',
    maxLength: 150,
    required: true,
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    autoComplete: 'email',
    maxLength: 254,
    required: true,
  },
  {
    name: 'phone',
    label: 'Phone Number',
    type: 'tel',
    autoComplete: 'tel',
    maxLength: 30,
    required: false,
  },
  {
    name: 'country',
    label: 'Country',
    type: 'text',
    autoComplete: 'country-name',
    maxLength: 100,
    required: true,
  },
]
