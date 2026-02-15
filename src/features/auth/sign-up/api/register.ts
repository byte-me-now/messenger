import type { RegisterForm } from "@/features/auth/sign-up/model/types.ts";
import { ActionFunctionArgs, redirect } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { setDoc, doc } from "firebase/firestore";
import { auth, db } from "@/shared/config/firebase/config";

export const register = async ({
  request,
}: ActionFunctionArgs<RegisterForm>) => {
  const fd = await request.formData();

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      String(fd.get("email")),
      String(fd.get("password")),
    );
    const user = userCredential.user;

    await setDoc(doc(db, "users", user.uid), {
      name: fd.get("name"),
      surname: fd.get("surname") || "",
      country: fd.get("country") || "",
      dateOfBirth: fd.get("dateOfBirth"),
      email: fd.get("email"),
      created_at: new Date().toISOString(),
    });

    console.log("Успешная регистрация!");

    // if (user) {
    //   await sendEmailVerification(user);
    // }

    return redirect("/login");
  } catch (error) {
    if (error instanceof FirebaseError) {
      return error.code;
    }
  }
};
