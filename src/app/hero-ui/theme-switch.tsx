import { Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeSwitch({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";

  return (
    <button
      aria-label={dark ? "Светлая тема" : "Тёмная тема"}
      className={"icon-button " + className}
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      {dark ? <Sun size={21} /> : <Moon size={21} />}
    </button>
  );
}
