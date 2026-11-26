import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import type { ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export type Preferences = {
  theme: "light" | "dark" | "system";
  accent: "forest" | "ocean" | "violet";
  density: "comfortable" | "compact";
  reducedMotion: boolean;
  studySummary: boolean;
  noticeboard: boolean;
  libraryShortcut: boolean;
};
export const defaultPreferences: Preferences = {
  theme: "light",
  accent: "forest",
  density: "comfortable",
  reducedMotion: false,
  studySummary: true,
  noticeboard: true,
  libraryShortcut: true,
};
type Personalization = {
  preferences: Preferences;
  resolvedTheme: "light" | "dark";
  setPreference: <K extends keyof Preferences>(
    key: K,
    value: Preferences[K],
  ) => void;
  toggleTheme: () => void;
  resetPreferences: () => void;
};
const PersonalizationContext = createContext<Personalization | null>(null);

export function PersonalizationProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useLocalStorage<Preferences>(
    "myfei.preferences.v1",
    defaultPreferences,
  );
  const preferences = { ...defaultPreferences, ...saved };
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemDark(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const resolvedTheme =
    preferences.theme === "system"
      ? systemDark
        ? "dark"
        : "light"
      : preferences.theme;
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = resolvedTheme;
    root.dataset.accent = preferences.accent;
    root.dataset.density = preferences.density;
    root.dataset.motion = preferences.reducedMotion ? "reduced" : "default";
    root.dataset.studySummary = preferences.studySummary ? "visible" : "hidden";
    root.dataset.noticeboard = preferences.noticeboard ? "visible" : "hidden";
    root.dataset.libraryShortcut = preferences.libraryShortcut
      ? "visible"
      : "hidden";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        "content",
        resolvedTheme === "dark" ? "#101b20" : "#f6f8f7",
      );
  }, [
    resolvedTheme,
    preferences.accent,
    preferences.density,
    preferences.reducedMotion,
    preferences.studySummary,
    preferences.noticeboard,
    preferences.libraryShortcut,
  ]);
  function setPreference<K extends keyof Preferences>(
    key: K,
    value: Preferences[K],
  ) {
    setSaved((previous) => ({
      ...defaultPreferences,
      ...previous,
      [key]: value,
    }));
  }
  return (
    <PersonalizationContext.Provider
      value={{
        preferences,
        resolvedTheme,
        setPreference,
        toggleTheme: () =>
          setPreference("theme", resolvedTheme === "dark" ? "light" : "dark"),
        resetPreferences: () => setSaved({ ...defaultPreferences }),
      }}
    >
      {children}
    </PersonalizationContext.Provider>
  );
}
export function usePersonalization() {
  const context = useContext(PersonalizationContext);
  if (!context) throw new Error("PersonalizationProvider is required");
  return context;
}
