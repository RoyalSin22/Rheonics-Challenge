
import { useState } from 'react'

import Header from './components/Header'
import Footer from './components/Footer'
import Stepper from './components/Stepper'
import MaterialApprovals from './components/MaterialApprovals'
import SensorOptions from './components/SensorOptions'
import ApplicationIndustries from './components/ApplicationIndustries'
import ContactReview from './components/ContactReview'
import FormSummary from './components/FormSummary'
import Confirmation from './components/Confirmation'
import successAudio from './assets/success.mp3'
import { initialFormData } from './data/rfqOptions'
import { clearHiddenValues } from './utils/conditions'
import {
  validateStep,
  validateForm,
} from './utils/validation'

import './App.css'

const steps = [
  { id: 'material', label: 'Material & Approvals' },
  { id: 'options', label: 'Sensor Options' },
  { id: 'application', label: 'Applications & Industries' },
  { id: 'contact', label: 'Contact & Review' },
]

function App() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  function scrollToTop() {
    window.scrollTo({ top: 0 })
  }

  function focusFirstError(nextErrors) {
    const firstField = Object.keys(nextErrors)[0]

    if (!firstField) return

    requestAnimationFrame(() => {
      document
        .getElementsByName(firstField)[0]
        ?.focus()
    })
  }

  function handleChange(name, value) {
    const nextValues = clearHiddenValues({
      ...formData,
      [name]: value,
    })

    setFormData(nextValues)

    if (Object.keys(errors).length > 0) {
      setErrors(validateStep(currentStep, nextValues))
    }
  }

  function nextStep() {
    const nextErrors = validateStep(currentStep, formData)

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors)
      return
    }

    setCurrentStep((step) =>
      Math.min(step + 1, steps.length - 1)
    )

    scrollToTop()
  }

  function previousStep() {
    setErrors({})

    setCurrentStep((step) =>
      Math.max(step - 1, 0)
    )

    scrollToTop()
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (currentStep < steps.length - 1) {
      nextStep()
      return
    }

    const cleanValues = clearHiddenValues(formData)

    const invalidStep = validateForm(cleanValues).find(
      ({ errors }) => Object.keys(errors).length > 0
    )

    if (invalidStep) {
      setCurrentStep(invalidStep.step)
      setErrors(invalidStep.errors)
      focusFirstError(invalidStep.errors)
      return
    }

    setFormData(cleanValues)
    setErrors({})
    setIsSubmitted(true)
    const audio = new Audio(successAudio)

      audio.volume = 0.25

      audio.play().catch(() => {
})

    scrollToTop()
  }

  function handleReset() {
    setFormData({
      ...initialFormData,
      industries: [],
    })

    setCurrentStep(0)
    setErrors({})
    setIsSubmitted(false)

    scrollToTop()
  }

  function handleEdit() {
    setIsSubmitted(false)
    setCurrentStep(0)
    setErrors({})

    scrollToTop()
  }

  function renderStep() {
    const props = {
      values: formData,
      errors,
      onChange: handleChange,
    }

    switch (currentStep) {
      case 0:
        return <MaterialApprovals {...props} />

      case 1:
        return <SensorOptions {...props} />

      case 2:
        return <ApplicationIndustries {...props} />

      case 3:
        return <ContactReview {...props} />

      default:
        return null
    }
  }

  const isLastStep = currentStep === steps.length - 1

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
          currentStep={
            isSubmitted ? steps.length : currentStep
          }
        />

        <div className="form-layout">
          {isSubmitted ? (
            <Confirmation
              values={formData}
              onReset={handleReset}
              onEdit={handleEdit}
            />
          ) : (
            <section className="panel form-panel">
              <p className="step-caption">
                Step {currentStep + 1} of {steps.length}
              </p>

              <h2>{steps[currentStep].label}</h2>

              <form
                noValidate
                onSubmit={handleSubmit}
              >
                <div className="form-content">
                  {renderStep()}
                </div>

                {Object.keys(errors).length > 0 && (
                  <div
                    className="validation-notice"
                    role="alert"
                  >
                    Please review the highlighted
                    fields before continuing.
                  </div>
                )}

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
                  >
                    {isLastStep
                      ? 'Complete Configuration'
                      : 'Continue'}
                  </button>
                </div>
              </form>
            </section>
          )}

          <FormSummary values={formData} />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
