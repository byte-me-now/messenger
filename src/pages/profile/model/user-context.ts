import { createContext, Dispatch, SetStateAction, useContext } from "react";

interface ThemeOverlayContextType {
  isThemeOpen: boolean;
  setIsThemeOpen: Dispatch<SetStateAction<boolean>>;
}

export const ThemeOverlayContext =
  createContext<ThemeOverlayContextType | null>(null);

export const useThemeContext = () => {
  const context = useContext(ThemeOverlayContext);

  if (!context) {
    throw new Error(
      "useThemeContext must be used within a ThemeOverlayContext.Provider",
    );
  }

  return context;
};
