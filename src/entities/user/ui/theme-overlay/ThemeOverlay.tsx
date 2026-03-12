import { ChevronLeft } from "lucide-react";
import { Card } from "@heroui/card";
import ThemeSwitch from "./ThemeSwitch.tsx";
import { useThemeContext } from "@/pages/profile/model/user-context.ts";
import { OVERLAYS } from "@/pages/profile/model/consts.ts";

const ThemeOverlay = (props: { onClose: () => void }) => {
  const { activeOverlay } = useThemeContext();

  const isOpen = activeOverlay === OVERLAYS.THEME;

  return (
    <div
      className={`
        fixed top-0 right-0 w-full h-full bg-gray-600 z-50
        transition-transform duration-300 pt-5 px-2
        ${isOpen ? "translate-x-0" : "translate-x-full"}
      `}
    >
      <div>
        <button
          className={"h-max absolute left-0 text-white cursor-pointer "}
          onClick={props.onClose}
        >
          <ChevronLeft size={42} />
        </button>
        <h2 className={"font-display text-3xl text-center text-white"}>
          Внешний вид
        </h2>

        <Card className={"mt-10"}>
          <p className={"p-3 flex justify-between items-center"}>
            Ночной режим <ThemeSwitch />
          </p>
        </Card>
      </div>
    </div>
  );
};

export default ThemeOverlay;
