# Rheonics SRV — Request for Quotation Frontend

## 1. Project Overview

This project implements a responsive Request for Quotation (RFQ) frontend for the Rheonics SRV inline process viscometer as part of the Junior Web Developer Technical Challenge.

The objective is to improve the quotation configuration experience by organizing technical information into a structured, accessible, and user-friendly interface.

The application is a functional frontend prototype rather than a direct reproduction of the original Rheonics website.

### Main Features

- Four-step configuration workflow.
- Sensor material and product approval selection.
- Technical sensor configuration.
- Conditional fields based on user selections.
- Multiple industry selection.
- Application and ordering information.
- Contact information and validation.
- Real-time configuration summary.
- Simulated submission confirmation.
- Configuration editing and reset.
- Responsive desktop, tablet, and mobile layouts.

## 2. Technology Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.3.1 | Component-based user interface |
| Vite | 8.4.1 | Development and production build |
| JavaScript | ES Modules | Application logic |
| CSS | Native CSS | Responsive layout and styling |
| ESLint | 10.16.0 | Static code analysis |
| Fontsource Inter | 5.3.0 | Local typography |
| npm | — | Dependency management |

Dependency versions are recorded in `package-lock.json` to support reproducible installations.

## 3. Setup Instructions

### Prerequisites

- Node.js 22.13 or later within the Node.js 22 release line, or Node.js 24 LTS.
- npm.
- A modern web browser.

### Installation

Clone the repository:

```bash
git clone https://github.com/RoyalSin22/Rheonics-Challenge.git
```

Navigate to the frontend directory:

```bash
cd Rheonics-Challenge/frontend
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local address displayed in the terminal, typically:

http://localhost:5173/

### Production Build

```bash
npm run build
```

Preview the compiled application:

```bash
npm run preview
```

The preview server typically runs at:

http://localhost:4173/

### Code Quality

```bash
npm run lint
```

### Environment Variables

No environment variables, API keys, database credentials, or backend services are required.

## 4. Original Form Analysis

The original Rheonics SRV quotation form presents multiple technical configuration options covering sensor materials, certifications, measurement requirements, operating conditions, process connections, electronics, applications, and contact information.

The main improvement opportunities identified during the initial analysis were:

- The amount of technical information presented within a single configuration process.
- The need to organize related configuration options.
- The visibility of dependent technical fields.
- The ability to review selections before completing a quotation configuration.
- The presentation of validation feedback.

The prototype addresses these opportunities through progressive navigation, related field grouping, conditional rendering, and a persistent configuration summary.

Reference form:

https://rheonics.com/request-for-quotation/srv/

## 5. Implementation Decisions

### 5.1. Technology Selection

React was selected because the quotation process requires reusable interface components, dynamic rendering, conditional fields, and shared application state.

Vite provides a lightweight development environment and production build process.

Native CSS was selected instead of an external styling framework to maintain direct control over responsive behavior, branding, and component styling.

No additional state management library was necessary for the current application scope.

### 5.2. Project Architecture

```text
frontend/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   │   └── rfqOptions.js
│   ├── utils/
│   │   ├── conditions.js
│   │   └── validation.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── eslint.config.js
├── vite.config.js
└── README.md
```

| Module | Responsibility |
|---|---|
| `App.jsx` | Application state, navigation, validation flow, and submission |
| `components/` | Reusable interface and form components |
| `rfqOptions.js` | Configuration options, field definitions, and initial values |
| `conditions.js` | Conditional visibility and dependent field resets |
| `validation.js` | Field, step, and complete form validation |
| `index.css` | Global styles and design variables |
| `App.css` | Component styling and responsive layouts |

### 5.3. State Management

React's `useState` hook manages the current step, configuration values, validation errors, and submission status.

Form components receive their values and update functions through props.

Configuration data is maintained when users navigate between steps. The configuration summary is derived from the current application state rather than maintained as a separate copy.

### 5.4. User Experience

The configuration workflow is divided into four steps:

1. Material & Approvals.
2. Sensor Options.
3. Applications & Industries.
4. Contact & Review.

A progress indicator communicates the current stage of the configuration.

The summary updates as users modify their selections. On desktop, it is displayed beside the form; on smaller screens, it is displayed below the form.

### 5.5. Branding

| Property | Value |
|---|---|
| Typography | Inter |
| Primary color | `#005487` |
| Accent color | `#37AAE1` |
| Text color | `#3D3D3D` |
| White | `#FFFFFF` |
| Black | `#000000` |

Complementary surface, border, success, and error colors support interface hierarchy and functional feedback.

### 5.6. Accessibility

The implementation includes:

- Semantic HTML.
- Native radio buttons and checkboxes.
- Associated input labels.
- Fieldset and legend elements.
- Visible keyboard focus indicators.
- Required-field indicators.
- Accessible validation messages.
- Current-step identification.
- Focus management for invalid fields.
- Reduced-motion preferences.

These measures provide basic accessibility support and do not constitute a formal accessibility certification.

## 6. Implemented Scope

| Configuration Area | Implemented Features |
|---|---|
| Sensor Material | Stainless steel 316L and Hastelloy C22 |
| Product Approvals | EX certification, hazardous location, dust certification, and hygienic certification |
| Measurement | Viscosity range and calibration |
| Operating Conditions | Minimum temperature, maximum temperature, and pressure |
| Process Connection | Standard and custom probe connections with dependent specifications |
| Electronics | Electronics housing selection |
| Applications & Industries | Thirteen industry options, application description, quantity, and additional comments |
| Contact Information | Name, company, email, optional phone number, and country |
| Configuration Review | Dynamic summary and simulated confirmation |

## 7. Conditional Logic

Conditional behavior is centralized in `src/utils/conditions.js`.

The same visibility rules are used by the form interface, validation functions, and configuration summary.

### Implemented Rules

| ID | Trigger | Dependent Field |
|---|---|---|
| CR-01 | Approval = `HAZLOC` | Hazardous Location Country |
| CR-02 | Approval = `HAZLOC` and Country = `USA` | Hazardous Location Classification |
| CR-03 | Approval = `EXIA`, `EXJP`, or `EXKC` | Installation Location |
| CR-04 | Approval = `EXIA`, `EXJP`, or `EXKC` | Declaration of Compliance Language |
| CR-05 | EX approval selected other than Not Required | Dust Certification |
| CR-06 | Lower Minimum Temperature = Yes | Minimum Process Temperature |
| CR-07 | Maximum Temperature = `TX` | Maximum Working Temperature |
| CR-08 | Connection = `X1-CUS`, `X3`, or `X4` | Connection Norm and Size |
| CR-09 | Connection = `X2` | Flange Specification |
| CR-10 | Connection = `X5`, `X6`, or `X8` | Insertion Length |
| CR-11 | Connection = `X7` | Total Probe Length |
| CR-12 | Connection = `X5`, `X6`, `X7`, or `X8` | Connection Type, Norm and Size |

When a dependent field becomes hidden, its value is reset to its initial state. Hidden fields are excluded from validation and the displayed configuration summary.

The table describes the rules implemented in this prototype, based on the previously extracted reference configuration. It should not be interpreted as a complete engineering compatibility specification.

## 8. Validation and Submission

The application implements:

- Required-field validation.
- Validation against available selection options.
- Multiple-selection validation.
- Conditional-field validation.
- Basic email syntax validation.
- Optional telephone format validation.
- Integer quantity validation from 1 to 1,000.
- Character limits for application descriptions and comments.
- Complete form validation before confirmation.

If validation fails, the application displays feedback and focuses the first invalid field.

When the configuration is valid, the application displays a demonstration confirmation.

No actual quotation request, email, or backend transaction is generated.

## 9. Challenges and Solutions

| Challenge | Solution |
|---|---|
| Large number of technical configuration options | Divided the interface into four related configuration steps. |
| Managing dependent fields | Centralized conditional rules in a dedicated utility. |
| Irrelevant values remaining after a selection changes | Reset fields when their visibility conditions are no longer satisfied. |
| Repeated input markup | Created reusable radio, checkbox, text, and textarea components. |
| Maintaining consistent validation | Centralized field and step validation. |
| Keeping the summary synchronized | Derived the summary directly from current form values. |
| Responsive presentation of long technical descriptions | Used responsive grids, flexible layouts, and text wrapping. |
| Maintaining brand consistency | Applied shared CSS variables and locally installed Inter fonts. |

## 10. Testing

Manual browser-based testing and visual review were used during development.

### Configuration Scenarios

| Test | Description | Observed Result |
|---|---|---|
| TC-01 | Standard configuration without EX certification | Completion screen reached. |
| TC-02 | cULus HazLoc with USA, Zones, and dust certification | Dependent fields displayed and reflected in the summary. |
| TC-03 | X5 long insertion probe | Insertion length and connection specification fields displayed. |
| TC-04 | Multiple industry selection | Selected industries displayed in the configuration summary. |
| TC-05 | Navigation back to previous steps | Previously entered values remained available in the displayed configuration. |
| TC-06 | Simulated submission | Confirmation screen displayed with a no-submission disclaimer. |
| TC-07 | Desktop, laptop, tablet, and mobile layouts | Responsive layouts visually reviewed. |

The standard configuration was completed during manual testing. Conditional selections were also exercised through the certification, sensor, application, and contact stages.

The available screenshots demonstrate these interface states. They do not independently establish exhaustive coverage of every conditional rule or browser.

### Additional Verification

The following commands are provided for local dependency, lint, and production build verification:

```bash
npm ci
npm run lint
npm run build
```

Comprehensive cross-browser compatibility, automated regression testing, and full keyboard accessibility testing are not claimed as completed without separately recorded results.

### Screenshots

Visual evidence is available in [screenshots/frontend](../screenshots/frontend/).

The screenshots include:

- Material and approvals.
- Sensor options.
- Applications and industries.
- Contact and review.
- Conditional certification.
- Conditional process connection.
- Configuration confirmation.
- Responsive desktop, laptop, tablet, and mobile views.

## 11. Assumptions

- Technical configuration options were adapted from previously collected Rheonics reference information and the extracted quotation form configuration.
- Some technical labels and descriptions were shortened to improve readability.
- The live reference form was not independently rechecked during every implementation stage.
- Required-field rules and initial selections were adapted for the prototype where the original behavior could not be fully confirmed.
- Installation location and document language are collected through free-text inputs.
- Custom temperature and connection specifications are collected as free text without engineering validation.
- Approximate temperature and pressure unit equivalents are retained from the available configuration reference.
- Quantity defaults to one unit and accepts whole numbers between 1 and 1,000.
- Application and comment fields have a 2,000-character limit.
- The contact form is a simplified implementation rather than a complete reproduction of the original contact section.
- Telephone validation accepts common formatting characters and between 7 and 15 digits.
- Country information is collected through a free-text input.
- The confirmation represents successful local form validation, not engineering approval or commercial acceptance.

## 12. Excluded Scope and Limitations

The prototype intentionally excludes:

- Additional sensor accessories and cable configurations.
- Advanced communication and fieldbus options.
- Additional electronics accessories.
- Custom viscosity and calibration setpoint fields whose triggering options could not be confirmed in the extracted configuration.
- Complete engineering compatibility validation.
- Backend services and database persistence.
- CRM integration.
- Actual quotation generation.
- Email delivery.
- Authentication and account management.
- Optional JSON export.

Other limitations include:

- Pressure options requiring SR-HP include explanatory notes, but the associated hardware compatibility is not automatically enforced.
- Technical compatibility between materials, certifications, temperatures, pressures, and connection variants requires review by Rheonics.
- Email validation does not verify address ownership or deliverability.
- Contact and configuration information exists only in application memory.
- Refreshing the page resets the configuration.
- The prototype is not intended for production or commercial quotation processing.

## 13. Tools and Resources

### Development Tools

- Visual Studio Code.
- Node.js and npm.
- Google Chrome DevTools.
- Git and GitHub Desktop.
- GitHub.

### Technical Documentation

- Rheonics: https://rheonics.com/
- Rheonics SRV: https://rheonics.com/products/srv/
- Original quotation form: https://rheonics.com/request-for-quotation/srv/
- Rheonics Media Library: https://rheonics.com/media-library/
- Rheonics Support: https://support.rheonics.com/
- React: https://react.dev/
- Vite: https://vite.dev/guide/
- ESLint: https://eslint.org/docs/latest/
- MDN Web Docs: https://developer.mozilla.org/
- Fontsource: https://fontsource.org/fonts/inter

### AI Assistance

- Claude: AI-assisted research, development, troubleshooting, code review, and technical documentation.

## Disclaimer

This project was developed exclusively for the Rheonics Junior Web Developer Technical Challenge.

Rheonics trademarks, logos, and product assets belong to their respective owners.

This application is an independent technical assessment prototype. It does not represent an official Rheonics quotation service.