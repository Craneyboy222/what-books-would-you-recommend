import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: { label: string; content: React.ReactNode }[];
}

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const goNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((step) => step + 1);
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep((step) => step - 1);
    }
  };

  return (
    <div>
      <Stepper steps={steps.map((s) => s.label)} currentStep={currentStep} />
      <div className="mt-8">
        {steps[currentStep].content}
      </div>
      <div className="flex justify-between mt-4">
        <button onClick={goBack} disabled={currentStep === 0} className="btn btn-secondary">
          Back
        </button>
        <button onClick={goNext} disabled={currentStep === steps.length - 1} className="btn btn-primary">
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;
