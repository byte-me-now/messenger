import { redirect } from "react-router-dom";
import { getAuthSession } from "@/shared/lib/auth";

const checkAuth = async () => {
  const user = await getAuthSession();

  if (user) return redirect("/profile");

  return redirect("/login");
};

export default checkAuth;
