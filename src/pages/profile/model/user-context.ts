import { createContext, Dispatch, SetStateAction, useContext } from "react";

interface OverlayContextType {
  activeOverlay: string | null;
  setActiveOverlay: Dispatch<SetStateAction<string | null>>;
}

export const OverlayContext = createContext<OverlayContextType | null>(null);

export const useThemeContext = () => {
  const context = useContext(OverlayContext);

  if (!context) {
    throw new Error(
      "useThemeContext must be used within a OverlayContext.Provider",
    );
  }

  return context;
};
