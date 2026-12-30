import { initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";

const emulate =
  import.meta.env.DEV && import.meta.env.VITE_EMULATORS === "true";

export const firebaseConfig = {
  apiKey: emulate ? "demo-key" : import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN_DATABASE_URL,
  projectId: emulate ? "demo-messenger" : "messenger-83226",
  storageBucket: "messenger-83226.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_PUSH,
  appId: import.meta.env.VITE_APP_ID,
};

const firebaseApp = initializeApp(firebaseConfig);

export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);

if (emulate) {
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8085);
}
