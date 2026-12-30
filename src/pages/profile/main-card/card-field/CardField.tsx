import type { FieldItem } from "../model/types";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useThemeContext } from "../../model/user-context";
import { useAccount } from "@/entities/user/model/useUsername";

export default function CardField({ Icon, text, name }: FieldItem) {
  const { setActiveOverlay } = useThemeContext();
  const navigate = useNavigate();
  const { id } = useAccount();

  return (
    <button
      className={
        "flex w-full items-center gap-3 rounded-xl px-3 py-4 text-sm font-medium hover:bg-soft " +
        (name === "delete" ? "text-rose-500" : "")
      }
      onClick={() =>
        name === "saved" ? navigate("/chat/" + id) : setActiveOverlay(name)
      }
    >
      <Icon size={20} />
      {text}
      <ChevronRight className="ml-auto text-muted" size={17} />
    </button>
  );
}
