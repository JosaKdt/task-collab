import { useState } from "react";
import Step1Role from "./steps/Step1Role";
import Step2Tools from "./steps/Step2Tools";
import Step3Project from "./steps/Step3Project";
import Step4TaskTypes from "./steps/Step4TaskTypes";
import Step5Statuses from "./steps/Step5Statuses";
import Step6ViewChoice from "./steps/Step6ViewChoice";
import Step7Invite from "./steps/Step7Invite";

type StepProps = {
  nextStep: () => void;
  prevStep: () => void;
};

const steps = [
  { id: "role", component: Step1Role },
  { id: "tools", component: Step2Tools },
  { id: "project", component: Step3Project },
  { id: "task-types", component: Step4TaskTypes },
  { id: "statuses", component: Step5Statuses },
  { id: "view", component: Step6ViewChoice },
  { id: "invite", component: Step7Invite },
];

export default function SetupWizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const StepComponent = steps[currentStep].component as React.ComponentType<StepProps>;

  const nextStep = () => {
    if (currentStep < steps.length - 1) setCurrentStep((s) => s + 1);
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="w-full max-w-3xl bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
        <StepComponent nextStep={nextStep} prevStep={prevStep} />
      </div>
    </div>
  );
}
