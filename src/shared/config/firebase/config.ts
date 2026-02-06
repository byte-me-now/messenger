import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN_DATABASE_URL,
  projectId: "messenger-83226",
  storageBucket: "messenger-83226.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_PUSH,
  appId: import.meta.env.VITE_APP_ID,
};

const firebaseApp = initializeApp(firebaseConfig);

export default firebaseApp;
