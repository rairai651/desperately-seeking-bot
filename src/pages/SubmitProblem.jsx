
import { useState } from 'react'
import ProblemForm from '../components/ProblemForm'

const steps = [
  {
    number: '01',
    title: 'Tell us what happened',
    description: 'Describe the issue clearly. A little context helps us understand the situation.',
    detail: 'Share the problem in your own words.',
  },
  {
    number: '02',
    title: 'Add supporting details',
    description: 'Choose a category and attach a screenshot if it helps explain the issue.',
    detail: 'Screenshots make the review process easier.',
  },
  {
    number: '03',
    title: 'Send it for review',
    description: 'Submit your report and let the team take a closer look.',
    detail: 'Your submission will be ready for review.',
  },
]

export default function SubmitProblem() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <main className="submission-page">
      <div className="submission-shell">
        <section className="intro-panel">
          <div className="intro-topline">
            <span className="intro-dot" />
            <span>THE PROBLEM & REVIEW PORTAL</span>
          </div>

          <div className="intro-heading">
            <p className="intro-kicker">A better experience starts here.</p>
            <h1>
              Something
              <br />
              <em>not quite right?</em>
            </h1>
            <p className="intro-description">
              Every detail matters. Tell us what happened and
              help us make things better, one thoughtful report
              at a time.
            </p>
          </div>

          <div className="steps-area">
            <div className="steps-heading">
              <span>YOUR SUBMISSION JOURNEY</span>
              <span className="steps-count">03 STEPS</span>
            </div>

            <div className="steps-list">
              {steps.map((step, index) => (
                <button
                  type="button"
                  key={step.number}
                  className={`step-item ${activeStep === index ? 'step-active' : ''}`}
                  onClick={() => setActiveStep(index)}
                  aria-pressed={activeStep === index}
                >
                  <span className="step-number">{step.number}</span>
                  <span className="step-copy">
                    <span className="step-title">{step.title}</span>
                    <span className="step-description">
                      {activeStep === index ? step.description : step.detail}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="privacy-note">
            <span className="privacy-icon">✳</span>
            <div className="privacy-copy">
              <strong>Your privacy matters.</strong>
              <p>
                Your submissions are linked to your profile and only visible to you and the review team.
              </p>
            </div>
          </div>
        </section>

        <section className="form-panel">
          <div className="form-panel-heading">
            <div>
              <h2>Tell us the details<span>.</span></h2>
              <p>Fill in the details below so we can look into it.</p>
            </div>
          </div>

          <ProblemForm />
        </section>
      </div>
    </main>
  )
}
