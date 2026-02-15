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

    console.log("Успешный вход!");

    return redirect("/profile");
  } catch (error) {
    if (error instanceof FirebaseError) {
      return error.code;
    }
  }
};
