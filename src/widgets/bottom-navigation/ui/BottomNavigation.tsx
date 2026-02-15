import { Link } from "@heroui/link";
import { useLocation } from "react-router-dom";
import { navConfig } from "@/widgets/bottom-navigation/model/items.ts";

const BottomNavigation = () => {
  const { pathname } = useLocation();

  return (
    <footer className={"absolute bottom-0 w-full px-8 py-2 bg-gray-700"}>
      <div className={"flex items-center justify-between mt-2"}>
        {navConfig.map((item) => {
          const Icon = item.Icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              className={`flex flex-col justify-center ${
                isActive ? "text-primary" : "text-[#FFFFFF] opacity-70"
              }`}
              href={item.href}
            >
              <Icon color={"currentColor"} size={32} strokeWidth={1.5} />
              <span className={"text-lg font-semibold"}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </footer>
  );
};

export default BottomNavigation;
