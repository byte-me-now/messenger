import { ActionFunctionArgs, redirect } from "react-router-dom";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { isCountry, validBirthday } from "@/entities/user/model/personalData";
import { auth } from "@/shared/config/firebase/config";
import { saveProfile } from "@/entities/user/api/profile";

export const register = async ({ request }: ActionFunctionArgs) => {
  const fd = await request.formData();
  const value = (field: string) => String(fd.get(field) || "").trim();

  const country = value("country");
  const dateOfBirth = value("dateOfBirth");

  if (!validBirthday(dateOfBirth) || !isCountry(country))
    return "invalid-profile";
  try {
    const { user } = await createUserWithEmailAndPassword(
      auth,
      value("email"),
      String(fd.get("password")),
    );

    await saveProfile(user.uid, {
      name: value("name"),
      surname: value("surname"),
      country,
      dateOfBirth,
      email: user.email || value("email"),
      created_at: new Date().toISOString(),
    });

    return redirect("/");
  } catch (error) {
    if (auth.currentUser) {
      await signOut(auth);

      return "profile-incomplete";
    }

    return error instanceof FirebaseError ? error.code : "unknown";
  }
};
