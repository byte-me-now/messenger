import { ActionFunctionArgs, redirect } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { auth } from "@/shared/config/firebase/config.ts";

export const login = async ({ request }: ActionFunctionArgs) => {
  const fd = await request.formData();

  try {
    await signInWithEmailAndPassword(
      auth,
      String(fd.get("email")),
      String(fd.get("password")),
    );

    return redirect("/");
  } catch (error) {
    return error instanceof FirebaseError ? error.code : "unknown";
  }
};
