
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyA4pS9tGezkOEiofZYz7R8u33F-2Gse3qc",
  authDomain: "chime-connect.firebaseapp.com",
  projectId: "chime-connect",
  storageBucket: "chime-connect.firebasestorage.app",
  messagingSenderId: "66772299857",
  appId: "1:66772299857:web:2b34340bbacad01fe00870",
  measurementId: "G-7M4ELZZG48"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
