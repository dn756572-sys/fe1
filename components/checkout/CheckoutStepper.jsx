import React from 'react'
import { Check } from 'lucide-react'
import './CheckoutStepper.css'

const CheckoutStepper = ({ steps, currentStep }) => {
  return (
    <div className="checkout-stepper">
      {steps.map((step, index) => (
        <div
          key={step.number}
          className={`checkout-stepper__step ${
            step.number < currentStep
              ? 'checkout-stepper__step--completed'
              : step.number === currentStep
              ? 'checkout-stepper__step--active'
              : 'checkout-stepper__step--upcoming'
          }`}
        >
          <div className="checkout-stepper__step-circle">
            {step.number < currentStep ? (
              <Check size={16} />
            ) : (
              <span>{step.number}</span>
            )}
          </div>
          
          <div className="checkout-stepper__step-content">
            <div className="checkout-stepper__step-title">{step.title}</div>
            <div className="checkout-stepper__step-description">
              {step.description}
            </div>
          </div>

          {index < steps.length - 1 && (
            <div
              className={`checkout-stepper__connector ${
                step.number < currentStep
                  ? 'checkout-stepper__connector--completed'
                  : ''
              }`}
            />
          )}
        </div>
      ))}
    </div>
  )
}

export default CheckoutStepper