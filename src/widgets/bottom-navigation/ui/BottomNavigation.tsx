import { Link } from "@heroui/link";
import { navConfig } from "@/widgets/bottom-navigation/model/items.ts";

const BottomNavigation = () => {
  return (
    <footer className={"absolute bottom-0 flex items-center justify-between"}>
      {navConfig.map((item) => {
        const Icon = item.Icon;

        return (
          <Link key={item.href} href={item.href}>
            <Icon />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </footer>
  );
};

export default BottomNavigation;
