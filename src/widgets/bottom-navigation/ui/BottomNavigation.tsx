import type { ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { navConfig } from "../model/items";
import Brand from "@/shared/ui/brand/Brand";
import Portrait from "@/entities/user/ui/Portrait";
import { useAccount } from "@/entities/user/model/useUsername";

export default function BottomNavigation({
  count,
  theme,
}: {
  count: number;
  theme: ReactNode;
}) {
  const { pathname } = useLocation();
  const user = useAccount();

  return (
    <nav
      aria-label="Основная навигация"
      className={`shrink-0 items-center justify-around bg-[#191b34] px-2 py-2 text-white md:flex md:w-24 md:flex-col md:justify-start md:gap-3 md:py-6 ${pathname.startsWith("/chat/") ? "hidden" : "flex"}`}
    >
      <div className="mb-7 hidden md:block">
        <Brand compact />
      </div>
      {navConfig.map(({ label, href, Icon }) => {
        const active =
          pathname === href || (href === "/" && pathname.startsWith("/chat/"));

        return (
          <NavLink
            key={href}
            className={`relative flex w-[76px] flex-col items-center gap-1 rounded-2xl py-2 text-xs font-medium transition md:py-3 ${active ? "bg-[#655cf5] text-white" : "text-[#b4bad5] hover:bg-white/10"}`}
            to={href}
          >
            <Icon size={23} />
            {label}
            {href === "/friends" && count > 0 && (
              <span className="absolute right-2 top-0 rounded-full bg-rose-500 px-1.5 text-white">
                {count}
              </span>
            )}
          </NavLink>
        );
      })}
      <div className="mt-auto hidden flex-col items-center gap-6 md:flex">
        {theme}
        <NavLink aria-label="Мой аккаунт" to="/profile">
          <Portrait person={user} />
        </NavLink>
      </div>
    </nav>
  );
}
