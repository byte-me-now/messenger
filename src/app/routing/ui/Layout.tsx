import { Outlet } from "react-router-dom";
import { Provider } from "@/app/hero-ui/provider.tsx";

const Layout = () => (
  <Provider>
    <Outlet />
  </Provider>
);

export default Layout;
