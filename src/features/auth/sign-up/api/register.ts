import { ActionFunctionArgs, redirect } from "react-router-dom";
import { createUserWithEmailAndPassword, getAuth } from "firebase/auth";
import { FirebaseError } from "firebase/app";
import firebaseApp from "@/shared/config/firebase/config.ts";

const auth = getAuth(firebaseApp);

export const register = async ({ request }: ActionFunctionArgs) => {
  const fd = await request.formData();

  try {
    await createUserWithEmailAndPassword(
      auth,
      String(fd.get("email")),
      String(fd.get("password")),
    );
    // const user = userCredential.user;

    // if (user) {
    //   await sendEmailVerification(user);
    // }

    return redirect("/");
  } catch (error) {
    if (error instanceof FirebaseError) {
      return error.code;
    }
  }
};
