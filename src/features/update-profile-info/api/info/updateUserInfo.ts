import { doc, setDoc } from "firebase/firestore";
import { db } from "@/shared/config/firebase/config.ts";

interface UpdateInfoProps {
  name: string;
  surname: string;
  bio: string;
  userId: string;
}

const updateUserInfo = async ({
  name,
  surname,
  bio,
  userId,
}: UpdateInfoProps) => {
  try {
    console.log("Updating user:", userId, { name, surname, bio });
    await setDoc(
      doc(db, "users", userId),
      {
        name: name,
        surname: surname,
        bio: bio,
      },
      { merge: true },
    );

    return true;
  } catch (e) {
    console.error(e);

    return null;
  }
};

export default updateUserInfo;
