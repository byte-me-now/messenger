import { RouteObject, Navigate } from "react-router-dom";
import { ComponentType, lazy } from "react";
import Layout from "../ui/Layout";
import AuthLayout from "../ui/AuthLayout";
import LoadError from "../ui/LoadError";
import MessengerLayout from "../ui/MessengerLayout";
import App from "@/app/App";
import { register } from "@/features/auth/sign-up/api/register";
import { login } from "@/features/auth/sign-in/api/sign-in";
import { getData } from "@/entities/user/api/getData";
import { LazyWrapper } from "@/shared/ui";
import { onlyLoggedOut } from "@/shared/lib/auth";

const Register = lazy(() => import("@/pages/auth/sign-up/ui/SignUp"));
const Login = lazy(() => import("@/pages/auth/sign-in/ui/SingIn"));
const Profile = lazy(() => import("@/pages/profile/Profile"));
const Chats = lazy(() => import("@/pages/chats/Chats"));
const Friends = lazy(() => import("@/pages/friends/Friends"));

const page = (Component: ComponentType) => (
  <LazyWrapper>
    <Component />
  </LazyWrapper>
);

const routes: RouteObject[] = [
  {
    element: <Layout />,
    errorElement: <LoadError />,
    children: [
      {
        path: "/",
        element: <App />,
        children: [
          {
            element: <AuthLayout />,
            loader: onlyLoggedOut,
            children: [
              { path: "register", element: page(Register), action: register },
              { path: "login", element: page(Login), action: login },
            ],
          },
          {
            id: "account",
            element: <MessengerLayout />,
            loader: getData,
            shouldRevalidate: ({
              currentUrl,
              nextUrl,
              formMethod,
              defaultShouldRevalidate,
            }) => {
              // Вкладка друзей не меняет аккаунт. Явное обновление профиля сохраняем.
              if (!formMethod && currentUrl.search !== nextUrl.search)
                return false;

              return defaultShouldRevalidate;
            },
            children: [
              { index: true, element: page(Chats) },
              { path: "chat/:id", element: page(Chats) },
              { path: "friends", element: page(Friends) },
              { path: "profile", element: page(Profile) },
            ],
          },
          { path: "*", element: <Navigate replace to="/" /> },
        ],
      },
    ],
  },
];

export default routes;
