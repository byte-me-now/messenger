import type { Account } from "../api/types";
import { Avatar } from "@heroui/avatar";
import { Bookmark } from "lucide-react";
import { useAvatar } from "../model/useAvatar";
import { fullName } from "../model/useUsername";

type Props = {
  person?: Pick<Account, "id" | "name" | "surname" | "avatarVersion">;
  large?: boolean;
};
const colors = [
  "#6771cc",
  "#397e92",
  "#be6681",
  "#9660c7",
  "#498676",
  "#b57442",
];

export default function Portrait({ person, large }: Props) {
  const src = useAvatar(person);
  const size = large ? "size-24 text-3xl" : "size-12 text-base";

  if (!person)
    return (
      <div
        className={
          size +
          " grid shrink-0 place-items-center rounded-full bg-brand text-white"
        }
      >
        <Bookmark />
      </div>
    );
  const name = fullName(person);
  const initials = (person.name[0] || "") + (person.surname?.[0] || "");

  return (
    <Avatar
      showFallback
      alt={name}
      className={size + " shrink-0 font-semibold text-white"}
      fallback={initials.toUpperCase()}
      src={src || undefined}
      style={{
        backgroundColor:
          colors[(name.charCodeAt(0) + name.length) % colors.length],
      }}
    />
  );
}
