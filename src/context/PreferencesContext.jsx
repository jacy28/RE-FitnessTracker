import { createContext, useContext, useState } from "react";

const PreferencesContext = createContext();

export const PreferencesProvider = ({ children }) => {
  const [theme, setTheme] = useState("light"); // light | dark
  const [unit, setUnit] = useState("metric"); // metric | imperial

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  const toggleUnit = () => setUnit((u) => (u === "metric" ? "imperial" : "metric"));

  return (
    <PreferencesContext.Provider value={{ theme, unit, toggleTheme, toggleUnit }}>
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = () => useContext(PreferencesContext);
