import { ActionFunctionArgs, redirect } from "react-router-dom";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { FirebaseError } from "firebase/app";
import firebaseApp from "@/shared/config/firebase/config.ts";

const auth = getAuth(firebaseApp);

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
    if (error instanceof FirebaseError) {
      return error.code;
    }
  }
};
