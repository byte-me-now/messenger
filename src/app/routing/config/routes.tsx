import { RouteObject } from "react-router-dom";
import { lazy } from "react";
import App from "@/app/App";
import Layout from "@/app/routing/ui/Layout";
import { register } from "@/features/auth/sign-up/api/register.ts";

const Register = lazy(() => import("@/pages/auth/sign-up/ui/SignUp.tsx"));
const Login = lazy(() => import("@/pages/auth/sign-in/ui/SingIn.tsx"));

const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <App />,
        children: [
          {
            path: "register",
            element: <Register />,
            action: register,
          },
          {
            path: "login",
            element: <Login />,
          },
        ],
      },
    ],
  },
];

export default routes;
