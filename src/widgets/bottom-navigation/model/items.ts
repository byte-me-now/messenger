import { UsersRound, CircleUserRound, MessageCircleMore } from "lucide-react";
export const navConfig = [
  { label: "Чаты", href: "/", Icon: MessageCircleMore },
  { label: "Друзья", href: "/friends", Icon: UsersRound },
  { label: "Профиль", href: "/profile", Icon: CircleUserRound },
] as const;
