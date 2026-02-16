import type { FieldItem } from "@/pages/profile/main-card/model/types.ts";
import { ChevronRight } from "lucide-react";
import { Divider } from "@heroui/divider";

const CardField = ({ Icon, text, isLast }: FieldItem) => {
  return (
    <>
      <div className={"flex justify-between"}>
        <p className={"flex gap-2 items-center"}>
          <Icon />
          {text}
        </p>
        <ChevronRight />
      </div>
      <Divider hidden={isLast} />
    </>
  );
};

export default CardField;
