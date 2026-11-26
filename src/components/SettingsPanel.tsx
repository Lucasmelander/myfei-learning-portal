import {
  Check,
  Monitor,
  Sun,
  Moon,
  Palette,
  LayoutDashboard,
  SlidersHorizontal,
  Accessibility,
  RotateCcw,
  CheckCheck,
} from "lucide-react";
import { Modal } from "./ui";
import { usePersonalization } from "../context/PersonalizationContext";
import type { Preferences } from "../context/PersonalizationContext";
const themes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;
export default function SettingsPanel({ onClose }: { onClose: () => void }) {
  const { preferences, setPreference, resetPreferences } = usePersonalization();
  return (
    <Modal title="Personalization" onClose={onClose} sidePanel>
      <div className="settings-intro">
        <span className="settings-kicker">YOUR SPACE, YOUR WAY</span>
        <h3>A little more you.</h3>
        <p>Make your learning space feel right for you.</p>
      </div>
      <section className="settings-section">
        <div className="settings-section-title">
          <Sun size={18} />
          <h3>Appearance</h3>
        </div>
        <p className="settings-section-copy">
          Choose the light that suits your day.
        </p>
        <div className="theme-options" role="group" aria-label="Color theme">
          {themes.map((t) => (
            <button
              key={t.value}
              type="button"
              className={`theme-option ${preferences.theme === t.value ? "chosen" : ""}`}
              aria-pressed={preferences.theme === t.value}
              onClick={() => setPreference("theme", t.value)}
            >
              <span className={`theme-preview ${t.value}`} aria-hidden="true">
                <i />
                <span>
                  <b />
                  <em />
                  <em />
                  <em />
                </span>
              </span>
              <span className="theme-option-label">
                <t.icon size={14} />
                {t.label}
                {preferences.theme === t.value && <Check size={14} />}
              </span>
            </button>
          ))}
        </div>
        <p className="settings-hint">
          System follows your device’s appearance.
        </p>
      </section>
      <section className="settings-section">
        <div className="settings-section-title">
          <Palette size={18} />
          <h3>Accent color</h3>
        </div>
        <p className="settings-section-copy">
          A familiar palette, with a personal touch.
        </p>
        <div className="accent-options" role="group" aria-label="Accent color">
          {[
            { value: "forest", label: "Forest", color: "#62895d" },
            { value: "ocean", label: "Ocean", color: "#5789b5" },
            { value: "violet", label: "Violet", color: "#9380ba" },
          ].map((a) => (
            <button
              key={a.value}
              className={`accent-option ${preferences.accent === a.value ? "chosen" : ""}`}
              aria-pressed={preferences.accent === a.value}
              onClick={() =>
                setPreference("accent", a.value as Preferences["accent"])
              }
            >
              <span style={{ background: a.color }}>
                {preferences.accent === a.value && <Check size={14} />}
              </span>
              {a.label}
            </button>
          ))}
        </div>
      </section>
      <section className="settings-section">
        <div className="settings-section-title">
          <SlidersHorizontal size={18} />
          <h3>Display density</h3>
        </div>
        <p className="settings-section-copy">
          More breathing room, or more at a glance.
        </p>
        <div
          className="density-options"
          role="group"
          aria-label="Display density"
        >
          {(["comfortable", "compact"] as const).map((value) => (
            <button
              key={value}
              className={preferences.density === value ? "chosen" : ""}
              aria-pressed={preferences.density === value}
              onClick={() => setPreference("density", value)}
            >
              <span className={`density-preview ${value}`} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <strong>
                {value === "comfortable" ? "Comfortable" : "Compact"}
              </strong>
              <span>
                {value === "comfortable"
                  ? "A little room to focus"
                  : "Fit more into your view"}
              </span>
              {preferences.density === value && <Check size={14} />}
            </button>
          ))}
        </div>
      </section>
      <section className="settings-section">
        <div className="settings-section-title">
          <LayoutDashboard size={18} />
          <h3>Your dashboard</h3>
        </div>
        <p className="settings-section-copy">
          Keep the things that matter close.
        </p>
        <SettingSwitch
          label="Study overview"
          description="Your cross-course summary on the student dashboard."
          checked={preferences.studySummary}
          onChange={() =>
            setPreference("studySummary", !preferences.studySummary)
          }
        />
        <SettingSwitch
          label="Noticeboard"
          description="Campus and course updates on your dashboard."
          checked={preferences.noticeboard}
          onChange={() =>
            setPreference("noticeboard", !preferences.noticeboard)
          }
        />
        <SettingSwitch
          label="Library shortcut"
          description="Quick access to the library from student home."
          checked={preferences.libraryShortcut}
          onChange={() =>
            setPreference("libraryShortcut", !preferences.libraryShortcut)
          }
        />
      </section>
      <section className="settings-section">
        <div className="settings-section-title">
          <Accessibility size={18} />
          <h3>Comfort & accessibility</h3>
        </div>
        <SettingSwitch
          label="Reduce motion"
          description="Keep transitions and interface animations still."
          checked={preferences.reducedMotion}
          onChange={() =>
            setPreference("reducedMotion", !preferences.reducedMotion)
          }
        />
      </section>
      <div className="settings-saved">
        <CheckCheck size={15} />
        Preferences save automatically on this device.
      </div>
      <div className="settings-footer">
        <button className="secondary-button" onClick={resetPreferences}>
          <RotateCcw size={15} />
          Reset preferences
        </button>
        <button className="primary-button" onClick={onClose}>
          <Check size={16} />
          Done
        </button>
      </div>
    </Modal>
  );
}
function SettingSwitch({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className="setting-row">
      <span>
        <strong>{label}</strong>
        <small>{description}</small>
      </span>
      <button
        type="button"
        className="setting-switch"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={onChange}
      >
        <span />
      </button>
    </div>
  );
}
