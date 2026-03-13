import { createContext, useState, type ReactNode } from "react";

export type SetupState = {
  fullname?: string;
  role?: string;
  tools?: string[];
  projectName?: string;
  projectDescription?: string;
  projectId?: string; 
  taskTypes?: string[];
  statuses?: string[];
  view?: string;
  invites?: string[];
};

type SetupContextType = {
  data: SetupState;
  setData: (d: Partial<SetupState>) => void;
  reset: () => void;
};

// eslint-disable-next-line react-refresh/only-export-components
export const SetupContext = createContext<SetupContextType>({
  data: {},
  setData: () => {},
  reset: () => {},
});

export const SetupProvider = ({ children }: { children: ReactNode }) => {
  const [data, setDataState] = useState<SetupState>({});

  const setData = (d: Partial<SetupState>) => setDataState((prev) => ({ ...prev, ...d }));
  const reset = () => setDataState({});

  return (
    <SetupContext.Provider value={{ data, setData, reset }}>
      {children}
    </SetupContext.Provider>
  );
};
