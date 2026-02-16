import type { FieldItem } from "@/pages/profile/main-card/model/types.ts";
import { ChevronRight } from "lucide-react";
import { Divider } from "@heroui/divider";
import { useThemeContext } from "@/pages/profile/model/user-context.ts";

const CardField = ({ Icon, text, isLast, name }: FieldItem) => {
  const { setIsThemeOpen, isThemeOpen } = useThemeContext();

  return (
    <>
      <button
        className={"flex justify-between"}
        onClick={() => {
          console.log(name);
          if (name === "theme") {
            setIsThemeOpen(!isThemeOpen);
          }
        }}
      >
        <p className={"flex gap-2 items-center"}>
          <Icon />
          {text}
        </p>
        <ChevronRight />
      </button>
      <Divider hidden={isLast} />
    </>
  );
};

export default CardField;
