import { SetupProvider } from "../context/SetupContext";
import SetupWizard from "../setup/SetupWizard";

export default function AccountSetup() {
  return (
    <SetupProvider>
      <SetupWizard />
    </SetupProvider>
  );
}
