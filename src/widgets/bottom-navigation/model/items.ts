import { UsersRound, MessagesSquare, CircleUserRound } from "lucide-react";

export const navConfig = [
  {
    label: "Друзья",
    href: "/friends",
    Icon: UsersRound,
  },
  {
    label: "Чаты",
    href: "/",
    Icon: MessagesSquare,
  },
  {
    label: "Профиль",
    href: "/friends",
    Icon: CircleUserRound,
  },
] as const;
