import React from "react";
import { Outlet, useLocation } from "react-router-dom";

export const SetupLayout: React.FC = () => {
  const location = useLocation();

  const stepsMap: Record<string, number> = {
    "/account-setup/role": 1,
    "/account-setup/tools": 2,
    "/account-setup/project": 3,
    "/account-setup/task-types": 4,
    "/account-setup/statuses": 5,
    "/account-setup/view": 6,
    "/account-setup/invite": 7,
  };

  const step = stepsMap[location.pathname] ?? 1;

  return (
    <div className="setup-container">
      <aside className="setup-left">
        <div className="setup-left-inner">
          

          <div className="progress">
            <div
              className="progress-line"
              style={{ width: `${step * (100 / 7)}%` }}
            />
          </div>

          
        </div>
      </aside>

      <main className="setup-right">
        <div className="setup-card">
          <Outlet /> {/* Ici les steps seront affichés */}
        </div>
      </main>
    </div>
  );
};
