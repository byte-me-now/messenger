import { Outlet } from "react-router-dom";
import BottomNavigation from "@/widgets/bottom-navigation/ui/BottomNavigation.tsx";

const FooterLayout = () => {
  return (
    <>
      <Outlet />
      <BottomNavigation />
    </>
  );
};

export default FooterLayout;
