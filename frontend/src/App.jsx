
import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Stepper from './components/Stepper'
import './App.css'

const steps = [
  { id: 'material', label: 'Material & Approvals' },
  { id: 'options', label: 'Sensor Options' },
  { id: 'application', label: 'Application' },
  { id: 'contact', label: 'Contact & Review' },
]

function App() {
  const [currentStep, setCurrentStep] = useState(0)

  function nextStep() {
    setCurrentStep((step) =>
      Math.min(step + 1, steps.length - 1)
    )
  }

  function previousStep() {
    setCurrentStep((step) =>
      Math.max(step - 1, 0)
    )
  }

  return (
    <div className="app">
      <Header />

      <main className="container main-content">
        <section className="page-intro">
          <p className="eyebrow">PRODUCT CONFIGURATION</p>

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

            <div className="form-content">
              <p>Configuration options will appear here.</p>
            </div>

            <div className="form-actions">
              <button
                className="button button-secondary"
                onClick={previousStep}
                disabled={currentStep === 0}
              >
                Back
              </button>

              <button
                className="button button-primary"
                onClick={nextStep}
                disabled={currentStep === steps.length - 1}
              >
                Continue
              </button>
            </div>
          </section>

          <aside className="panel summary-panel">
            <h2>Configuration Summary</h2>

            <p className="summary-description">
              Your selected sensor configuration
              will appear here.
            </p>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
