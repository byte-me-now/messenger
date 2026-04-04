import { redirect } from "react-router-dom";
import { getAuthSession } from "@/shared/lib/auth";

const onlyLogged = async () => {
  const user = await getAuthSession();

  if (user) return redirect("/profile");

  return redirect("/login");
};

export default onlyLogged;
