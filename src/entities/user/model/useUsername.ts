import type { Account } from "../api/types";
import { useRouteLoaderData } from "react-router-dom";

export const useAccount = () => useRouteLoaderData("account") as Account;

export const fullName = ({
  name,
  surname,
}: Pick<Account, "name" | "surname">) =>
  [name, surname].filter(Boolean).join(" ");
