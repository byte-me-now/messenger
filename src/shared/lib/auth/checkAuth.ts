import { redirect } from "react-router-dom";
import getAuthSession from "./getAuthSession";

const checkAuth = async () =>
  (await getAuthSession()) ? null : redirect("/login");

export default checkAuth;
