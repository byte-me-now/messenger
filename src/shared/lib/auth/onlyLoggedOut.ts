import { redirect } from "react-router-dom";
import { getAuthSession } from "@/shared/lib/auth/getSession.ts";

const onlyLoggedOut = async () => {
  const user = await getAuthSession();

  if (!user) return null;

  return redirect("/profile");
};

export default onlyLoggedOut;
