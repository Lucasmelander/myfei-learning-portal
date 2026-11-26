import { Sun, Moon } from "lucide-react";
import { usePersonalization } from "../context/PersonalizationContext";
export default function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = usePersonalization();
  const dark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      className="theme-toggle"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={`Switch to ${dark ? "light" : "dark"} mode`}
      onClick={toggleTheme}
    >
      <span className={!dark ? "selected" : ""}>
        <Sun size={16} />
      </span>
      <span className={dark ? "selected" : ""}>
        <Moon size={16} />
      </span>
    </button>
  );
}
