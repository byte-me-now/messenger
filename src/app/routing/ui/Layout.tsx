import { Outlet } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Provider } from "@/app/hero-ui/provider";

const Layout = () => (
  <ThemeProvider
    attribute="class"
    defaultTheme="light"
    storageKey="heroui-theme"
  >
    <Provider>
      <Outlet />
    </Provider>
  </ThemeProvider>
);

export default Layout;
