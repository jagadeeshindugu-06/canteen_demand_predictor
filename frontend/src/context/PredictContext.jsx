import { createContext, useContext, useState } from "react";

const PredictContext = createContext();

export function PredictProvider({ children }) {
  const [openDrawer, setOpenDrawer] = useState(false);
  return (
    <PredictContext.Provider value={{ openDrawer, setOpenDrawer }}>
      {children}
    </PredictContext.Provider>
  );
}

export function usePredict() {
  const ctx = useContext(PredictContext);
  if (!ctx) return { openDrawer: false, setOpenDrawer: () => {} };
  return ctx;
}
