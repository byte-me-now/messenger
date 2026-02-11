import { RouteObject } from "react-router-dom";
import { lazy } from "react";
import App from "@/app/App";
import Layout from "@/app/routing/ui/Layout";
import { register } from "@/features/auth/sign-up/api/register.ts";
import { login } from "@/features/auth/sign-in/api/sign-in.ts";
import { LazyWrapper } from "@/shared/ui";

const Register = lazy(() => import("@/pages/auth/sign-up/ui/SignUp.tsx"));
const Login = lazy(() => import("@/pages/auth/sign-in/ui/SingIn.tsx"));
const Profile = lazy(() => import("@/pages/profile/Profile.tsx"));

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
            element: (
              <LazyWrapper>
                <Register />
              </LazyWrapper>
            ),
            action: register,
          },
          {
            path: "login",
            element: (
              <LazyWrapper>
                <Login />
              </LazyWrapper>
            ),
            action: login,
          },
          {
            path: "profile",
            element: (
              <LazyWrapper>
                <Profile />
              </LazyWrapper>
            ),
          },
        ],
      },
    ],
  },
];

export default routes;
