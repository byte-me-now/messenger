import { UsersRound, CircleUserRound, MessageCircleMore } from "lucide-react";
export const navConfig = [
  {
    label: "Друзья",
    href: "/friends",
    Icon: UsersRound,
  },
  {
    label: "Чаты",
    href: "/",
    Icon: MessageCircleMore,
  },
  {
    label: "Профиль",
    href: "/profile",
    Icon: CircleUserRound,
  },
] as const;
