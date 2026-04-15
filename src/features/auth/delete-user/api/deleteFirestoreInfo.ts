import { deleteDoc, doc } from "firebase/firestore";
import { db } from "@/shared/config/firebase/config.ts";

const deleteFirestoreInfo = async (uid: string) => {
  try {
    await deleteDoc(doc(db, "users", uid));

    return { status: true };
  } catch (err: any) {
    console.error("Delete Firestore Data Error", err);

    return { status: false, error: err.code || err.message };
  }
};

export default deleteFirestoreInfo;
