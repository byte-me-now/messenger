import { useTheme } from "next-themes";
import { Switch } from "@heroui/switch";

export default function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Switch
      isSelected={resolvedTheme === "dark"}
      onValueChange={(dark) => setTheme(dark ? "dark" : "light")}
    >
      Тёмная тема
    </Switch>
  );
}
