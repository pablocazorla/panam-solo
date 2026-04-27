import { createContext, useContext, useState } from "react";
import type { ViewId } from "./models/view";

interface AppContextType {
  currentView: ViewId;
  setCurrentView: (view: ViewId) => void;
}

const AppContext = createContext<AppContextType | null>(null);

interface AppProviderProps {
  children: React.ReactNode;
}

export const AppProvider = ({ children }: AppProviderProps) => {
  const [currentView, setCurrentView] = useState<ViewId>("home");

  return (
    <AppContext.Provider value={{ currentView, setCurrentView }}>
      {children}
    </AppContext.Provider>
  );
};

const useAppContext = () => {
  return useContext(AppContext);
};

export default useAppContext;
