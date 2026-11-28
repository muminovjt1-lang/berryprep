import { Monitor, Moon, Sun } from "lucide-react";
import type { Theme } from "@/lib/theme";

const choices = [
  { id: "auto", icon: Monitor, label: "Match device" },
  { id: "light", icon: Sun, label: "Light" },
  { id: "dark", icon: Moon, label: "Dark" },
] as const;

export function ThemeChoices({ theme, change, compact }: { theme: Theme; change: (theme: Theme) => void; compact?: boolean }) {
  return <div className="theme-switch" role="group" aria-label="Theme">
    {choices.map(({ id, icon: Icon, label }) => <button type="button" key={id} aria-pressed={theme === id} onClick={() => change(id)}>
      <Icon size={14} />{compact && id === "auto" ? "Auto" : label}
    </button>)}
  </div>;
}
