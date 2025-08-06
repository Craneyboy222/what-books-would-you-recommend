import React from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={step} className="relative">
            {index !== 0 && (
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="h-0.5 w-full bg-gray-200"></div>
              </div>
            )}
            <div className={`relative flex items-center justify-center w-8 h-8 rounded-full ${index <= currentStep ? 'bg-blue-600' : 'bg-gray-200'}`} aria-current={index === currentStep ? 'step' : undefined}>
              <span className="text-white">{index + 1}</span>
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;
