
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB0Z0jnEly-oJB2gT40gmDVJ66kxui6c_g",
  authDomain: "assignment-009-87e9a.firebaseapp.com",
  projectId: "assignment-009-87e9a",
  storageBucket: "assignment-009-87e9a.firebasestorage.app",
  messagingSenderId: "40467640705",
  appId: "1:40467640705:web:88d1b60fed363771e4b880"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)