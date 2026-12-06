
import { useState } from 'react'

import Header from './components/Header'
import Footer from './components/Footer'
import Stepper from './components/Stepper'
import MaterialApprovals from './components/MaterialApprovals'
import FormSummary from './components/FormSummary'

import { initialFormData } from './data/rfqOptions'

import './App.css'

const steps = [
  { id: 'material', label: 'Material & Approvals' },
  { id: 'options', label: 'Sensor Options' },
  { id: 'application', label: 'Application' },
  { id: 'contact', label: 'Contact & Review' },
]

function App() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState({})

  function handleChange(name, value) {
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }))
  }

  function validateStep() {
    const newErrors = {}

    if (currentStep === 0 && !formData.material) {
      newErrors.material = 'Please select a sensor material.'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  function nextStep() {
    if (!validateStep()) return

    setCurrentStep((step) =>
      Math.min(step + 1, steps.length - 1)
    )
  }

  function previousStep() {
    setErrors({})

    setCurrentStep((step) =>
      Math.max(step - 1, 0)
    )
  }

  function renderStep() {
    switch (currentStep) {
      case 0:
        return (
          <MaterialApprovals
            values={formData}
            errors={errors}
            onChange={handleChange}
          />
        )

      case 1:
        return <p>Sensor configuration options.</p>

      case 2:
        return <p>Application and industry information.</p>

      case 3:
        return <p>Contact information and final review.</p>

      default:
        return null
    }
  }

  return (
    <div className="app">
      <Header />

      <main className="container main-content">
        <section className="page-intro">
          <p className="eyebrow">
            PRODUCT CONFIGURATION
          </p>

          <h1>Configure your SRV sensor</h1>

          <p className="page-description">
            Select the configuration that best suits
            your process requirements.
          </p>
        </section>

        <Stepper
          steps={steps}
          currentStep={currentStep}
        />

        <div className="form-layout">
          <section className="panel form-panel">
            <p className="step-caption">
              Step {currentStep + 1} of {steps.length}
            </p>

            <h2>{steps[currentStep].label}</h2>

            <form
              noValidate
              onSubmit={(event) => {
                event.preventDefault()
                nextStep()
              }}
            >
              <div className="form-content">
                {renderStep()}
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={previousStep}
                  disabled={currentStep === 0}
                >
                  Back
                </button>

                <button
                  type="submit"
                  className="button button-primary"
                  disabled={currentStep === steps.length - 1}
                >
                  Continue
                </button>
              </div>
            </form>
          </section>

          <FormSummary values={formData} />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
