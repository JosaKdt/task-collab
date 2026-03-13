import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Questionnaire from "../pages/Questionnaire";
import OutilsEquipe from "../pages/OutilsEquipe";
import CreateTaskForm from "../pages/CreateTaskForm";
import CreateProject from "../pages/CreateProject";

import { SetupProvider } from "../context/SetupContext";
import { SetupLayout } from "../setup/SetupLayout";
import Step1Role from "../setup/steps/Step1Role";
import Step2Tools from "../setup/steps/Step2Tools";
import Step3Project from "../setup/steps/Step3Project";
import Step4TaskTypes from "../setup/steps/Step4TaskTypes";
import Step5Statuses from "../setup/steps/Step5Statuses";
import Step6ViewChoice from "../setup/steps/Step6ViewChoice";
import Step7Invite from "../setup/steps/Step7Invite";

import DashboardLayout from "@/pages/dashboard/layouts/DashboardLayout";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/questionnaire" element={<Questionnaire />} />
      <Route path="/outils-equipe" element={<OutilsEquipe />} />
      <Route path="/createproject" element={<CreateProject />} />
      <Route path="/create-task-form" element={<CreateTaskForm />} />

      {/* Setup complet avec layout et steps */}
      <Route
        path="/account-setup/*"
        element={
          <SetupProvider>
            <SetupLayout />
          </SetupProvider>
        }
      >
        <Route index element={<Navigate to="role" replace />} />
        <Route path="role" element={<Step1Role />} />
        <Route path="tools" element={<Step2Tools />} />
        <Route path="project" element={<Step3Project />} />
        <Route path="task-types" element={<Step4TaskTypes />} />
        <Route path="statuses" element={<Step5Statuses />} />
        <Route path="view" element={<Step6ViewChoice />} />
        <Route path="invite" element={<Step7Invite />} />
      </Route>
      <Route
          path="/dashboard"
          element={
            <DashboardLayout children={undefined}>
              
            </DashboardLayout>
          }
        />
    </Routes>
  );
}
