import { ActionFunctionArgs, redirect } from "react-router-dom";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import { FirebaseError } from "firebase/app";
import firebaseApp from "@/shared/config/firebase/config.ts";

const auth = getAuth(firebaseApp);

export const register = async ({ request }: ActionFunctionArgs) => {
  const fd = await request.formData();

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      String(fd.get("email")),
      String(fd.get("password")),
    );
    const user = userCredential.user;

    if (user) {
      await sendEmailVerification(user);
      console.log("Проверьте вашу почту");
    }

    return redirect("/");
  } catch (error) {
    if (error instanceof FirebaseError) {
      console.error(error.message, error.code);

      return error.code;
    }
  }
};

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
