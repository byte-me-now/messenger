import { useTheme } from "@heroui/use-theme";
import { useEffect, useState } from "react";
import { Switch } from "@heroui/switch";

const ThemeSwitch = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return;

  const isDark = theme === "dark";

  return (
    <Switch
      isSelected={isDark}
      onValueChange={(value) => {
        setTheme(value ? "dark" : "light");
      }}
    />
  );
};

export default ThemeSwitch;
