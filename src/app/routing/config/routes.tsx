import { RouteObject } from "react-router-dom";
import { ComponentType, lazy } from "react";
import App from "@/app/App";
import Layout from "@/app/routing/ui/Layout";
import AuthLayout from "@/app/routing/ui/AuthLayout.tsx";
import { register } from "@/features/auth/sign-up/api/register.ts";
import { login } from "@/features/auth/sign-in/api/sign-in.ts";
import { getData } from "@/entities/user/api/getData.ts";
import { LazyWrapper, FooterLayout } from "@/shared/ui";
import { onlyLoggedOut, checkAuth } from "@/shared/lib/auth";
const Register = lazy(() => import("@/pages/auth/sign-up/ui/SignUp.tsx"));
const Login = lazy(() => import("@/pages/auth/sign-in/ui/SingIn.tsx"));
const Profile = lazy(() => import("@/pages/profile/Profile.tsx"));

const lazyFunc = (Component: ComponentType) => (
  <LazyWrapper>
    <Component />
  </LazyWrapper>
);

const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <App />,
        children: [
          {
            index: true,
            element: <AuthLayout />,
            loader: checkAuth,
          },
          {
            path: "register",
            element: lazyFunc(Register),
            action: register,
            loader: onlyLoggedOut,
          },
          {
            path: "login",
            element: lazyFunc(Login),
            action: login,
            loader: onlyLoggedOut,
          },

          // ГРУППА С ФУТЕРОМ
          {
            element: <FooterLayout />,
            children: [
              {
                path: "profile",
                element: lazyFunc(Profile),
                loader: getData,
              },
            ],
          },
        ],
      },
    ],
  },
];

export default routes;
